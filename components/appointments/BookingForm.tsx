"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { appointmentSchema, AppointmentFormValues } from "@/lib/validations"
import { SERVICES } from "@/lib/constants"
import { Calendar, Clock, User, Phone, Mail, Stethoscope } from "lucide-react"

interface BookingFormProps {
  onSubmit: (data: AppointmentFormValues) => Promise<void>
  isSubmitting: boolean
  isSuccess: boolean
}

export function BookingForm({ onSubmit, isSubmitting, isSuccess }: BookingFormProps) {
  const searchParams = useSearchParams()
  const preselectedService = searchParams?.get("service") ?? ""

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      service: preselectedService,
    },
  })

  if (isSuccess) {
    return (
      <Card className="max-w-xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <Calendar className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-neutral-900">Appointment Booked!</h2>
          <p className="mt-2 text-neutral-600">
            Thank you! We have received your appointment request. We will contact you shortly to confirm your visit.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="font-heading text-2xl">Book an Appointment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Full Name
            </label>
            <Input {...register("full_name")} placeholder="John Doe" />
            {errors.full_name && <p className="text-xs text-destructive">{errors.full_name.message}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                Email
              </label>
              <Input {...register("email")} type="email" placeholder="john@email.com" />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                Phone
              </label>
              <Input {...register("phone")} placeholder="+1 234 567 890" />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-primary" />
              Service
            </label>
            <Select
              defaultValue={preselectedService}
              onValueChange={(value) => value && setValue("service", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {SERVICES.map((s) => (
                  <SelectItem key={s.id} value={s.name}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service && <p className="text-xs text-destructive">{errors.service.message}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Preferred Date
              </label>
              <Input {...register("date")} type="date" />
              {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Time Slot
              </label>
              <Select onValueChange={(value) => value && setValue("time_slot", value as "morning" | "afternoon" | "evening")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (9am – 12pm)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12pm – 3pm)</SelectItem>
                  <SelectItem value="evening">Evening (3pm – 6pm)</SelectItem>
                </SelectContent>
              </Select>
              {errors.time_slot && <p className="text-xs text-destructive">{errors.time_slot.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Notes (Optional)</label>
            <Textarea {...register("notes")} placeholder="Any special requests or concerns..." />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Book Appointment"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
