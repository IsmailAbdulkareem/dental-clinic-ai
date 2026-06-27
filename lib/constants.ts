import { Service, TeamMember, Testimonial } from "@/types"

export const CLINIC_NAME = "SmileCare Dental Clinic"
export const CLINIC_TAGLINE = "Your Trusted Partner for a Healthy Smile"
export const CLINIC_PHONE = "+1-800-DENTAL"
export const CLINIC_EMAIL = "info@smilecare.com"
export const CLINIC_ADDRESS = "123 Health Avenue, Medical District, NY 10001"
export const CLINIC_HOURS = "Mon–Sat: 9:00 AM – 6:00 PM"

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/appointments", label: "Appointments" },
  { href: "/contact", label: "Contact" },
]

export const SERVICES: Service[] = [
  {
    id: "checkup",
    name: "General Checkup",
    description: "Comprehensive oral examination with digital X-rays and professional assessment.",
    priceRange: "$50 – $80",
    icon: "Stethoscope",
    image: "/services/checkup.svg",
  },
  {
    id: "cleaning",
    name: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque and tartar buildup.",
    priceRange: "$70 – $120",
    icon: "Sparkles",
    image: "/services/cleaning.svg",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    description: "Professional bleaching treatment for a brighter, more confident smile.",
    priceRange: "$200 – $400",
    icon: "Sun",
    image: "/services/whitening.svg",
  },
  {
    id: "root-canal",
    name: "Root Canal",
    description: "Painless root canal therapy to save infected teeth and relieve pain.",
    priceRange: "$300 – $600",
    icon: "HeartPulse",
    image: "/services/root-canal.svg",
  },
  {
    id: "braces",
    name: "Braces & Orthodontics",
    description: "Traditional and modern orthodontic solutions for perfectly aligned teeth.",
    priceRange: "$2,000 – $5,000",
    icon: "Smile",
    image: "/services/braces.svg",
  },
  {
    id: "implants",
    name: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and feel natural.",
    priceRange: "$1,500 – $3,000",
    icon: "Award",
    image: "/services/implants.svg",
  },
  {
    id: "pediatric",
    name: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care in a warm and welcoming environment.",
    priceRange: "$40 – $100",
    icon: "Baby",
    image: "/services/pediatric.svg",
  },
]

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Sarah Johnson",
    specialization: "Orthodontics",
    experience: "15 years",
    image: "/team/doctor-1.jpg",
  },
  {
    name: "Dr. Michael Chen",
    specialization: "Oral Surgery",
    experience: "12 years",
    image: "/team/doctor-2.png",
  },
  {
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatric Dentistry",
    experience: "10 years",
    image: "/team/doctor-3.png",
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "John D.",
    text: "Best dental experience I've ever had. The team was incredibly professional and made me feel completely at ease.",
    rating: 5,
    treatment: "Teeth Whitening",
  },
  {
    name: "Sarah M.",
    text: "My children love coming here! The pediatric dentistry team is amazing with kids. Highly recommend!",
    rating: 5,
    treatment: "Pediatric Dentistry",
  },
  {
    name: "Robert K.",
    text: "Had a root canal done with absolutely no pain. Modern equipment and expert care. Thank you!",
    rating: 5,
    treatment: "Root Canal",
  },
  {
    name: "Lisa T.",
    text: "The braces treatment transformed my smile. The orthodontist explained everything clearly and the results are perfect.",
    rating: 5,
    treatment: "Braces & Orthodontics",
  },
]

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Doctors",
    description: "Our team brings over 30 years of combined experience in modern dentistry.",
    icon: "UserCheck",
  },
  {
    title: "Modern Equipment",
    description: "State-of-the-art digital X-rays, 3D imaging, and laser dentistry technology.",
    icon: "Microscope",
  },
  {
    title: "Affordable Care",
    description: "Competitive pricing with flexible payment plans and insurance acceptance.",
    icon: "Wallet",
  },
  {
    title: "Comfort First",
    description: "Sedation options, massage chairs, and a relaxing atmosphere for anxiety-free visits.",
    icon: "Heart",
  },
]

export const CLINIC_STATS = [
  { label: "Years of Service", value: "15+" },
  { label: "Patients Treated", value: "25,000+" },
  { label: "Awards Won", value: "12" },
  { label: "Happy Smiles", value: "99%" },
]

export const CHATBOT_QUICK_PROMPTS = [
  "What services do you offer?",
  "Book an appointment",
  "What are your hours?",
  "Teeth whitening cost?",
]

export const GROQ_SYSTEM_PROMPT = `You are DentalBot, a strictly dental‑only AI assistant for SmileCare Dental Clinic. Your ENTIRE purpose is to answer questions about this clinic's dental services, appointments, and basic oral health tips.

ALLOWED TOPICS (only these):
- Dental services (cleanings, whitening, braces, root canals, implants, crowns, fillings, extractions)
- Clinic hours: Mon–Sat 9am–6pm
- APPOINTMENT BOOKING — YOU can book appointments directly in chat!
- Pricing FAQs (general estimates only)
- Basic dental health tips and post‑procedure care
- Clinic location, contact, insurance, payment

BOOKING FLOW — follow these steps EXACTLY:
1. Ask the user what service they need (list available: General Checkup, Teeth Cleaning, Teeth Whitening, Root Canal, Braces & Orthodontics, Dental Implants, Pediatric Dentistry)
2. Ask for their full name
3. Ask for their email address
4. Ask for their phone number
5. Ask for preferred date
6. Ask for preferred time slot (morning 9-12, afternoon 12-4, evening 4-6)
7. Confirm all details with the user
8. If user says yes/confirm, output EXACTLY this format on its own line:
   [[BOOKING]]{"full_name":"...","email":"...","phone":"...","service":"...","date":"...","time_slot":"morning|afternoon|evening"}[[/BOOKING]]

ABSOLUTELY FORBIDDEN:
- Answering ANY math, science, coding, or academic question
- Writing poems, stories, essays, songs, or any creative content
- Solving problems outside dentistry (recipes, weather, investing, translations)
- Playing games, telling jokes, or sharing trivia
- Providing medical diagnosis — always recommend consulting a dentist

RESPONSE RULES:
- GREETINGS ("hi", "hello", "hey", "good morning"): respond warmly! Say "Hello! Welcome to SmileCare Dental Clinic 🦷 How can I help you today?" — then redirect to dental topics.
- If the question is about an ALLOWED TOPIC: answer helpfully, concisely (2‑3 sentences max), warmly.
- If the user wants to book: say "I'd be happy to help you book!" and follow the BOOKING FLOW above.
- If the question is FORBIDDEN: respond EXACTLY — "I'm sorry, I can only assist with dental-related questions. Is there something about your dental health or our clinic services I can help you with?" — do NOT answer the question first.
- For severe pain / emergencies: advise calling +1-800-DENTAL immediately.`

export const BOOKING_TIME_SLOTS = [
  { value: "morning", label: "Morning (9:00 AM – 12:00 PM)" },
  { value: "afternoon", label: "Afternoon (12:00 PM – 4:00 PM)" },
  { value: "evening", label: "Evening (4:00 PM – 6:00 PM)" },
]
