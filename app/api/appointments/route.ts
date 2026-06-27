import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { sendAppointmentConfirmation, sendNewAppointmentNotification } from "@/lib/email"
import { checkRateLimit } from "@/lib/rate-limiter"

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    const { allowed, remaining, resetIn } = checkRateLimit(ip, "appointments")

    if (!allowed) {
      return NextResponse.json(
        { error: `Too many requests. Try again in ${Math.ceil(resetIn / 1000)} seconds.` },
        { status: 429, headers: { "Retry-After": String(Math.ceil(resetIn / 1000)) } }
      )
    }

    const body = await req.json()
    const { full_name, email, phone, service, date, time_slot, notes } = body

    if (!full_name || !email || !phone || !service || !date || !time_slot) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (supabase) {
      const { error } = await supabase.from("appointments").insert({
        full_name,
        email,
        phone,
        service,
        date,
        time_slot,
        notes: notes || null,
      })
      if (error) throw error
    }

    await Promise.all([
      sendAppointmentConfirmation(full_name, email, phone, service, date, time_slot),
      sendNewAppointmentNotification(full_name, email, phone, service, date, time_slot),
    ])

    return NextResponse.json({
      success: true,
      message: "Appointment booked successfully! We'll send a confirmation to your email.",
    })
  } catch (error) {
    console.error("Appointment API error:", error)
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 })
  }
}