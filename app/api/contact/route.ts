import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { sendContactNotification } from "@/lib/email"

export async function POST(req: NextRequest) {
  try {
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