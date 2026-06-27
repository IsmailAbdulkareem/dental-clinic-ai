import { NextRequest, NextResponse } from "next/server"
import { getGroqChatCompletion } from "@/lib/groq"
import { GROQ_SYSTEM_PROMPT } from "@/lib/constants"
import { isOutOfScope, getOutOfScopeResponse } from "@/lib/guardrails"
import { supabase } from "@/lib/supabase"
import { sendAppointmentConfirmation, sendNewAppointmentNotification } from "@/lib/email"
import { checkRateLimit } from "@/lib/rate-limiter"

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    const { allowed, remaining, resetIn } = checkRateLimit(ip, "chat")

    if (!allowed) {
      return NextResponse.json(
        {
          reply: `You've reached the message limit. Please try again in ${Math.ceil(resetIn / 1000)} seconds.`,
        },
        { status: 429, headers: { "Retry-After": String(Math.ceil(resetIn / 1000)) } }
      )
    }

    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 })
    }

    const lastUserMessage = messages.filter((m: { role: string }) => m.role === "user").at(-1)

    if (lastUserMessage) {
      const userText = (lastUserMessage as { content: string }).content

      if (isOutOfScope(userText)) {
        return NextResponse.json({ reply: getOutOfScopeResponse() })
      }
    }

    const reply = await getGroqChatCompletion([
      { role: "system", content: GROQ_SYSTEM_PROMPT },
      ...messages,
    ])

    const bookingMatch = reply.match(/\[\[BOOKING\]\](\{[\s\S]*?\})\[\[\/BOOKING\]\]/)
    if (bookingMatch) {
      try {
        const bookingData = JSON.parse(bookingMatch[1])
        const { full_name, email, phone, service, date, time_slot } = bookingData

        if (full_name && email && service && date && time_slot) {
          if (supabase) {
            await supabase.from("appointments").insert({
              full_name,
              email,
              phone: phone || "",
              service,
              date,
              time_slot,
              notes: "Booked via chatbot",
            })
          }

          await Promise.allSettled([
            sendAppointmentConfirmation(full_name, email, phone || "", service, date, time_slot),
            sendNewAppointmentNotification(full_name, email, phone || "", service, date, time_slot),
          ])

          const cleanReply = reply.replace(/\[\[BOOKING\]\][\s\S]*?\[\/\/BOOKING\]/, "").trim()
          return NextResponse.json({
            reply: cleanReply || `Perfect! Your appointment for ${service} on ${date} (${time_slot}) is confirmed! A confirmation email has been sent to ${email}. Is there anything else I can help you with? 🦷`,
            booking: { success: true, ...bookingData },
          })
        }
      } catch {
        // JSON parse failed — return normal reply
      }
    }

    return NextResponse.json({ reply })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to get response from AI" }, { status: 500 })
  }
}