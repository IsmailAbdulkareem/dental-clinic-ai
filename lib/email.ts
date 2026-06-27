import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY

let resend: Resend | null = null
if (resendApiKey) {
  resend = new Resend(resendApiKey)
}

const CLINIC_NAME = process.env.NEXT_PUBLIC_CLINIC_NAME || "SmileCare Dental Clinic"
const CLINIC_PHONE = process.env.NEXT_PUBLIC_CLINIC_PHONE || "+1-800-DENTAL"
const CLINIC_EMAIL = process.env.NEXT_PUBLIC_CLINIC_EMAIL || "info@smilecare.com"

const BRAND_PRIMARY = "#0F766E"
const BRAND_LIGHT = "#F0FDFA"
const BRAND_ACCENT = "#14B8A6"

function emailWrapper(content: string) {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background-color:#F5F5F5;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F5F5;padding:30px 10px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
          <tr>
            <td style="padding:0 0 20px;text-align:center;">
              <p style="font-size:22px;font-weight:700;color:${BRAND_PRIMARY};margin:0;">🦷 ${CLINIC_NAME}</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border-radius:12px;padding:0;box-shadow:0 2px 12px rgba(0,0,0,0.06);">
              ${content}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 0 0;text-align:center;">
              <p style="font-size:12px;color:#9CA3AF;margin:0 0 4px;">${CLINIC_NAME} &bull; ${CLINIC_PHONE} &bull; ${CLINIC_EMAIL}</p>
              <p style="font-size:11px;color:#D1D5DB;margin:0;">This is an automated message from ${CLINIC_NAME}.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function sendContactNotification(name: string, email: string, message: string) {
  if (!resend) return

  await resend.emails.send({
    from: `${CLINIC_NAME} <onboarding@resend.dev>`,
    to: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "info@smilecare.com",
    subject: `New Contact Message from ${name}`,
    html: emailWrapper(`
      <div style="padding:32px 36px 28px;border-bottom:3px solid ${BRAND_ACCENT};">
        <p style="font-size:13px;color:#6B7280;margin:0 0 4px;text-transform:uppercase;letter-spacing:1px;">New Inquiry</p>
        <h2 style="font-size:22px;color:#111827;margin:0;font-weight:700;">You received a message</h2>
      </div>
      <div style="padding:28px 36px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F3F4F6;">
              <p style="font-size:12px;color:#6B7280;margin:0 0 2px;text-transform:uppercase;">Name</p>
              <p style="font-size:15px;color:#111827;margin:0;font-weight:600;">${name}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #F3F4F6;">
              <p style="font-size:12px;color:#6B7280;margin:0 0 2px;text-transform:uppercase;">Email</p>
              <p style="font-size:15px;color:#${BRAND_PRIMARY.replace("#", "")};margin:0;"><a href="mailto:${email}" style="color:${BRAND_PRIMARY};text-decoration:none;">${email}</a></p>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 0;">
              <p style="font-size:12px;color:#6B7280;margin:0 0 6px;text-transform:uppercase;">Message</p>
              <p style="font-size:14px;color:#374151;margin:0;line-height:1.6;">${message}</p>
            </td>
          </tr>
        </table>
      </div>
    `),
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

  const timeLabels: Record<string, string> = {
    morning: "Morning (9:00 AM – 12:00 PM)",
    afternoon: "Afternoon (12:00 PM – 4:00 PM)",
    evening: "Evening (4:00 PM – 6:00 PM)",
  }

  await resend.emails.send({
    from: `${CLINIC_NAME} <onboarding@resend.dev>`,
    to: email,
    subject: `✅ Appointment Confirmed — ${service} on ${date}`,
    html: emailWrapper(`
      <div style="padding:32px 36px 28px;border-bottom:3px solid ${BRAND_ACCENT};text-align:center;">
        <p style="font-size:40px;margin:0 0 8px;">✅</p>
        <h2 style="font-size:22px;color:#111827;margin:0 0 4px;font-weight:700;">Appointment Confirmed!</h2>
        <p style="font-size:14px;color:#6B7280;margin:0;">Thank you for choosing ${CLINIC_NAME}</p>
      </div>
      <div style="padding:28px 36px;">
        <p style="font-size:15px;color:#111827;margin:0 0 16px;">Dear <strong>${fullName}</strong>,</p>
        <p style="font-size:14px;color:#374151;margin:0 0 20px;line-height:1.5;">Your appointment has been booked successfully. Here are your details:</p>
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color:${BRAND_LIGHT};border-radius:10px;padding:20px;">
          <tr>
            <td style="padding:6px 0;width:100px;">
              <p style="font-size:12px;color:#6B7280;margin:0;">Service</p>
            </td>
            <td style="padding:6px 0;">
              <p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${service}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:6px 0;">
              <p style="font-size:12px;color:#6B7280;margin:0;">Date</p>
            </td>
            <td style="padding:6px 0;">
              <p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${date}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:6px 0;">
              <p style="font-size:12px;color:#6B7280;margin:0;">Time</p>
            </td>
            <td style="padding:6px 0;">
              <p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${timeLabels[timeSlot] || timeSlot}</p>
            </td>
          </tr>
        </table>
        <div style="margin-top:24px;padding:16px;background-color:#FEF3C7;border-radius:8px;border-left:4px solid #F59E0B;">
          <p style="font-size:13px;color:#92400E;margin:0;line-height:1.5;">
            <strong>📌 Need to reschedule?</strong><br>
            Call us at <strong>${CLINIC_PHONE}</strong> or email <strong>${CLINIC_EMAIL}</strong> at least 24 hours in advance.
          </p>
        </div>
      </div>
      <div style="padding:0 36px 28px;text-align:center;">
        <p style="font-size:13px;color:#6B7280;margin:0;">We look forward to seeing you! 🦷</p>
      </div>
    `),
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

  const timeLabels: Record<string, string> = {
    morning: "Morning (9-12)",
    afternoon: "Afternoon (12-4)",
    evening: "Evening (4-6)",
  }

  await resend.emails.send({
    from: `${CLINIC_NAME} <onboarding@resend.dev>`,
    to: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "info@smilecare.com",
    subject: `New Booking: ${fullName} — ${service}`,
    html: emailWrapper(`
      <div style="padding:32px 36px 28px;border-bottom:3px solid ${BRAND_ACCENT};">
        <p style="font-size:13px;color:#6B7280;margin:0 0 4px;text-transform:uppercase;letter-spacing:1px;">New Appointment</p>
        <h2 style="font-size:22px;color:#111827;margin:0;font-weight:700;">${fullName}</h2>
      </div>
      <div style="padding:28px 36px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:12px;color:#6B7280;margin:0;">Service</p></td>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${service}</p></td>
          </tr>
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:12px;color:#6B7280;margin:0;">Date</p></td>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${date}</p></td>
          </tr>
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:12px;color:#6B7280;margin:0;">Time</p></td>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:14px;color:#111827;margin:0;font-weight:600;">${timeLabels[timeSlot] || timeSlot}</p></td>
          </tr>
          <tr>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:12px;color:#6B7280;margin:0;">Email</p></td>
            <td style="padding:8px 0;border-bottom:1px solid #F3F4F6;"><p style="font-size:14px;color:#111827;margin:0;">${email}</p></td>
          </tr>
          <tr>
            <td style="padding:8px 0;"><p style="font-size:12px;color:#6B7280;margin:0;">Phone</p></td>
            <td style="padding:8px 0;"><p style="font-size:14px;color:#111827;margin:0;">${phone}</p></td>
          </tr>
        </table>
      </div>
    `),
  })
}