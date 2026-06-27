"use client"

import { Suspense } from "react"
import { BookingForm } from "@/components/appointments/BookingForm"
import { useAppointment } from "@/hooks/useAppointment"
import { AppointmentFormValues } from "@/lib/validations"

function AppointmentFormWrapper() {
  const { isSubmitting, isSuccess, submitAppointment } = useAppointment()

  const handleSubmit = async (data: AppointmentFormValues) => {
    await submitAppointment(data as unknown as Record<string, unknown>)
  }

  return <BookingForm onSubmit={handleSubmit} isSubmitting={isSubmitting} isSuccess={isSuccess} />
}

export default function AppointmentsPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl text-neutral-900">Book an Appointment</h1>
          <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
            Schedule your visit with us. Fill out the form and we will confirm your appointment shortly.
          </p>
        </div>

        <Suspense fallback={<div className="text-center py-8">Loading form...</div>}>
          <AppointmentFormWrapper />
        </Suspense>
      </div>
    </div>
  )
}
