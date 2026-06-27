import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { sendContactNotification } from "@/lib/email"
import { checkRateLimit } from "@/lib/rate-limiter"

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    const { allowed, remaining, resetIn } = checkRateLimit(ip, "contact")

    if (!allowed) {
      return NextResponse.json(
        { error: `Too many messages. Try again in ${Math.ceil(resetIn / 1000)} seconds.` },
        { status: 429, headers: { "Retry-After": String(Math.ceil(resetIn / 1000)) } }
      )
    }

    const body = await req.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (supabase) {
      const { error } = await supabase.from("contact_messages").insert({
        name,
        email,
        message,
      })
      if (error) throw error
    }

    await sendContactNotification(name, email, message)

    return NextResponse.json({
      success: true,
      message: "Message sent successfully! We'll respond within 24 hours.",
    })
  } catch (error) {
    console.error("Contact API error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}