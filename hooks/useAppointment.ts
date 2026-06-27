"use client"

import { useState } from "react"

export function useAppointment() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitAppointment = async (data: Record<string, unknown>) => {
    setIsSubmitting(true)
    setError(null)
    setIsSuccess(false)

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) throw new Error(result.error || "Something went wrong")

      setIsSuccess(true)
      return result
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong"
      setError(message)
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }

  return { isSubmitting, isSuccess, error, submitAppointment }
}
