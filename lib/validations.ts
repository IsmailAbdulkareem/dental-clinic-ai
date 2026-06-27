import { z } from "zod"

export const appointmentSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a date"),
  time_slot: z.enum(["morning", "afternoon", "evening"] as const, {
    message: "Please select a time slot",
  }),
  notes: z.string().optional(),
})

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>
export type ContactFormValues = z.infer<typeof contactSchema>
