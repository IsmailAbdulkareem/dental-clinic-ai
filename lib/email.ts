import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY

let resend: Resend | null = null
if (resendApiKey) {
  resend = new Resend(resendApiKey)
}

export async function sendContactNotification(name: string, email: string, message: string) {
  if (!resend) return

  await resend.emails.send({
    from: "SmileCare Dental <onboarding@resend.dev>",
    to: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "info@smilecare.com",
    subject: `New Contact Message from ${name}`,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  })
}

export async function sendAppointmentConfirmation(
  fullName: string,
  email: string,
  phone: string,
  service: string,
  date: string,
  timeSlot: string
) {
  if (!resend) return

  await resend.emails.send({
    from: "SmileCare Dental <onboarding@resend.dev>",
    to: email,
    subject: "Appointment Confirmation - SmileCare Dental Clinic",
    html: `
      <h2>Appointment Confirmed!</h2>
      <p>Dear ${fullName},</p>
      <p>Your appointment has been booked successfully at SmileCare Dental Clinic.</p>
      <table style="border-collapse:collapse;width:100%;max-width:400px;">
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Service</td><td style="padding:8px;border:1px solid #ddd;">${service}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Date</td><td style="padding:8px;border:1px solid #ddd;">${date}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Time</td><td style="padding:8px;border:1px solid #ddd;">${timeSlot}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #ddd;">${phone}</td></tr>
      </table>
      <p style="margin-top:16px;">If you need to reschedule, please call us at ${process.env.NEXT_PUBLIC_CLINIC_PHONE || "+1-800-DENTAL"}.</p>
      <p>Thank you for choosing SmileCare!</p>
    `,
  })
}

export async function sendNewAppointmentNotification(
  fullName: string,
  email: string,
  phone: string,
  service: string,
  date: string,
  timeSlot: string
) {
  if (!resend) return

  await resend.emails.send({
    from: "SmileCare Dental <onboarding@resend.dev>",
    to: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "info@smilecare.com",
    subject: `New Appointment: ${fullName} - ${service}`,
    html: `
      <h2>New Appointment Booking</h2>
      <table style="border-collapse:collapse;width:100%;max-width:400px;">
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">${fullName}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;">${email}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #ddd;">${phone}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Service</td><td style="padding:8px;border:1px solid #ddd;">${service}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Date</td><td style="padding:8px;border:1px solid #ddd;">${date}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Time</td><td style="padding:8px;border:1px solid #ddd;">${timeSlot}</td></tr>
      </table>
    `,
  })
}