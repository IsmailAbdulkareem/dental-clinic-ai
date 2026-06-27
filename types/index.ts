export interface Service {
  id: string
  name: string
  description: string
  priceRange: string
  icon: string
  image: string
}

export interface TeamMember {
  name: string
  specialization: string
  experience: string
  image: string
}

export interface Testimonial {
  name: string
  text: string
  rating: number
  treatment: string
}

export interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export interface AppointmentFormData {
  full_name: string
  email: string
  phone: string
  service: string
  date: string
  time_slot: "morning" | "afternoon" | "evening"
  notes?: string
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}
