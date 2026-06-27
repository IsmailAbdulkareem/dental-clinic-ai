# 🦷 DentalAI Clinic — Complete Development Plan
> **Stack:** Next.js 15 (App Router) · Groq API · Tailwind CSS · ShadCN UI · Supabase · Vercel  
> **Goal:** Production-ready dental clinic website with an AI-powered chatbot for patient queries and appointment booking.

---

## 📌 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Why](#2-tech-stack--why)
3. [Folder Structure](#3-folder-structure)
4. [Pages & Features Breakdown](#4-pages--features-breakdown)
5. [Database Schema (Supabase)](#5-database-schema-supabase)
6. [Groq Chatbot — Implementation Plan](#6-groq-chatbot--implementation-plan)
7. [API Routes Plan](#7-api-routes-plan)
8. [Step-by-Step Build Order](#8-step-by-step-build-order)
9. [UI/UX Design System](#9-uiux-design-system)
10. [Environment Variables](#10-environment-variables)
11. [Deployment (Vercel)](#11-deployment-vercel)
12. [Optional Add-ons / Phase 2](#12-optional-add-ons--phase-2)

---

## 1. Project Overview

### What We're Building
A modern, AI-powered dental clinic website where:
- Patients can browse services, read about the clinic, and book appointments.
- A Groq-powered AI chatbot assistant answers patient questions 24/7 (symptoms, services, pricing FAQ, hours, appointment help).
- Admins can (optionally) view submitted appointments via a simple dashboard.

### Core User Journey
```
Landing Page → Browse Services → Ask Chatbot a Question
     ↓
Book Appointment Form → Confirmation Email (optional)
     ↓
Chatbot guides hesitant users → Book Appointment CTA
```

---

## 2. Tech Stack & Why

| Layer | Technology | Reason |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | SSR/SSG, API routes, best SEO |
| **Styling** | Tailwind CSS + ShadCN UI | Fast, accessible, clean UI components |
| **AI/Chatbot** | Groq API (`llama3-8b-8192`) | Fastest inference, free tier available |
| **Database** | Supabase (PostgreSQL) | Easy setup, realtime, free tier |
| **Form Handling** | React Hook Form + Zod | Validation + type safety |
| **Icons** | Lucide React | Consistent icon set |
| **Fonts** | Google Fonts (Inter + Playfair Display) | Clean modern + medical trust feel |
| **Deployment** | Vercel | Native Next.js support, edge functions |
| **Email (Optional)** | Resend or Nodemailer | Appointment confirmation emails |

---

## 3. Folder Structure

```
dental-clinic-ai/
├── app/
│   ├── (public)/                    # Public-facing pages group
│   │   ├── page.tsx                 # Home / Landing
│   │   ├── services/
│   │   │   └── page.tsx             # Services page
│   │   ├── about/
│   │   │   └── page.tsx             # About & Team
│   │   ├── appointments/
│   │   │   └── page.tsx             # Booking form
│   │   └── contact/
│   │       └── page.tsx             # Contact page
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts             # Groq chatbot API route (POST)
│   │   ├── appointments/
│   │   │   └── route.ts             # Appointment submission (POST)
│   │   └── contact/
│   │       └── route.ts             # Contact form handler (POST)
│   ├── layout.tsx                   # Root layout (Navbar + Footer)
│   ├── globals.css                  # Global styles + Tailwind
│   └── not-found.tsx                # 404 page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesPreview.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTASection.tsx
│   ├── services/
│   │   └── ServiceCard.tsx
│   ├── appointments/
│   │   └── BookingForm.tsx
│   ├── chatbot/
│   │   ├── ChatWidget.tsx           # Floating chat button + panel
│   │   ├── ChatWindow.tsx           # Chat UI (messages + input)
│   │   ├── ChatMessage.tsx          # Single message bubble
│   │   └── TypingIndicator.tsx      # Animated dots
│   └── ui/                          # ShadCN UI components (auto-generated)
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── ...
│
├── lib/
│   ├── groq.ts                      # Groq client setup
│   ├── supabase.ts                  # Supabase client setup
│   ├── validations.ts               # Zod schemas
│   └── constants.ts                 # Clinic info, services list, FAQ data
│
├── hooks/
│   ├── useChat.ts                   # Chat state + API call logic
│   └── useAppointment.ts            # Appointment form state
│
├── types/
│   └── index.ts                     # TypeScript types
│
├── public/
│   ├── logo.svg
│   ├── hero-bg.jpg
│   └── team/                        # Doctor photos
│
├── .env.local                       # Environment variables
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 4. Pages & Features Breakdown

### 🏠 Home Page (`/`)
- **Hero Section** — Headline + CTA button "Book Appointment" + background dental image
- **Services Preview** — 6 service cards (Cleaning, Whitening, Braces, etc.) with icons
- **Why Choose Us** — 3-4 trust points (Experienced Doctors, Modern Equipment, Affordable)
- **Testimonials** — Patient reviews carousel
- **CTA Banner** — "Ready for a healthier smile? Chat with our AI or Book Now"

### 🦷 Services Page (`/services`)
- Full list of dental services
- Each service card: icon, name, short description, price range, "Book This Service" button
- Services: General Checkup, Teeth Cleaning, Whitening, Root Canal, Braces, Implants, Pediatric Dentistry

### 👨‍⚕️ About Page (`/about`)
- Clinic story + mission
- Meet the Team (doctor cards with photo, name, specialization, experience)
- Clinic stats (Years of Service, Patients Treated, Awards)

### 📅 Appointments Page (`/appointments`)
**Form Fields:**
```
- Full Name (required)
- Email (required)
- Phone Number (required)
- Preferred Date (date picker)
- Preferred Time Slot (dropdown: Morning / Afternoon / Evening)
- Service Type (dropdown list)
- Message / Notes (optional textarea)
```
- On submit → save to Supabase → show success message → optional: send confirmation email

### 📞 Contact Page (`/contact`)
- Clinic address, phone, email, hours
- Google Maps embed (iframe)
- Simple contact form (Name, Email, Message)

---

## 5. Database Schema (Supabase)

### `appointments` table
```sql
CREATE TABLE appointments (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name   TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT NOT NULL,
  service     TEXT NOT NULL,
  date        DATE NOT NULL,
  time_slot   TEXT NOT NULL,   -- 'morning' | 'afternoon' | 'evening'
  notes       TEXT,
  status      TEXT DEFAULT 'pending',  -- 'pending' | 'confirmed' | 'cancelled'
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

### `contact_messages` table
```sql
CREATE TABLE contact_messages (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  message     TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 6. Groq Chatbot — Implementation Plan

### 6.1 System Prompt (Clinic Context)
```
You are DentalBot, the friendly AI assistant for SmileCare Dental Clinic.
You help patients with:
- Questions about dental services (cleanings, whitening, braces, root canals, implants)
- Clinic hours: Mon–Sat 9am–6pm
- Appointment scheduling guidance
- Pricing FAQs (general estimates)
- Basic dental health tips

Always be warm, professional, and concise.
If a patient has severe pain or an emergency, advise them to call +1-800-DENTAL immediately.
Never diagnose medical conditions. Always recommend consulting a dentist for specific issues.
End responses under 3 sentences when possible. If they want to book, direct them to /appointments.
```

### 6.2 Groq API Route (`app/api/chat/route.ts`)
```typescript
import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `...` // clinic context above

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const completion = await groq.chat.completions.create({
    model: "llama3-8b-8192",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ],
    max_tokens: 512,
    temperature: 0.7,
  });

  const reply = completion.choices[0]?.message?.content;
  return NextResponse.json({ reply });
}
```

### 6.3 Chat State Hook (`hooks/useChat.ts`)
```typescript
- messages: { role: 'user' | 'assistant', content: string }[]
- isLoading: boolean
- sendMessage(text: string): Promise<void>
  → append user message
  → call POST /api/chat with full message history
  → append assistant reply
- clearChat(): void
```

### 6.4 Chat Widget Behavior
```
- Floating button (bottom-right) with tooth/chat icon
- Click → slide-up panel with chat window
- Auto-greeting: "Hi! I'm DentalBot 🦷 How can I help you today?"
- Suggested quick prompts shown on open:
    ["What services do you offer?", "Book an appointment", "What are your hours?", "Teeth whitening cost?"]
- Typing indicator (3 animated dots) while waiting for Groq response
- Messages persist in component state (cleared on page reload)
- Responsive: full-screen on mobile, floating panel on desktop
```

---

## 7. API Routes Plan

| Route | Method | Purpose | Auth |
|---|---|---|---|
| `/api/chat` | POST | Send message → Groq → return AI reply | None |
| `/api/appointments` | POST | Save booking to Supabase | None |
| `/api/contact` | POST | Save contact message to Supabase | None |

### Request/Response shapes

**POST `/api/chat`**
```json
// Request
{ "messages": [{ "role": "user", "content": "What services do you offer?" }] }

// Response
{ "reply": "We offer general checkups, teeth cleaning, whitening, braces, root canals, and implants. Which service interests you?" }
```

**POST `/api/appointments`**
```json
// Request
{
  "full_name": "Ahmed Ali",
  "email": "ahmed@email.com",
  "phone": "0300-1234567",
  "service": "Teeth Whitening",
  "date": "2026-07-15",
  "time_slot": "morning",
  "notes": "First time visit"
}

// Response
{ "success": true, "message": "Appointment booked successfully!" }
```

---

## 8. Step-by-Step Build Order

### ✅ Phase 1 — Project Setup (Day 1)
```bash
# 1. Create Next.js project
npx create-next-app@latest dental-clinic-ai --typescript --tailwind --app --eslint

# 2. Install dependencies
npm install groq-sdk @supabase/supabase-js
npm install react-hook-form @hookform/resolvers zod
npm install lucide-react clsx tailwind-merge

# 3. Initialize ShadCN UI
npx shadcn@latest init
npx shadcn@latest add button input card textarea select badge

# 4. Setup .env.local
# GROQ_API_KEY=gsk_...
# NEXT_PUBLIC_SUPABASE_URL=https://...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

### ✅ Phase 2 — Layout & Design System (Day 1-2)
```
- [ ] Create Navbar with links: Home, Services, About, Appointments, Contact
- [ ] Mobile hamburger menu (ShadCN Sheet component)
- [ ] Footer with clinic info, social links, quick links
- [ ] Setup globals.css with design tokens (colors, fonts)
- [ ] Create constants.ts with clinic data, services list
```

### ✅ Phase 3 — Home Page (Day 2-3)
```
- [ ] HeroSection — full-screen hero, headline, two CTAs
- [ ] ServicesPreview — 6 cards grid
- [ ] WhyChooseUs — icon + text columns
- [ ] Testimonials — static cards (can add carousel later)
- [ ] CTASection — book appointment CTA banner
```

### ✅ Phase 4 — Services & About Pages (Day 3-4)
```
- [ ] Services page — full services grid with pricing
- [ ] About page — clinic story, team cards, stats
```

### ✅ Phase 5 — Supabase Setup (Day 4)
```
- [ ] Create Supabase project
- [ ] Run SQL for appointments and contact_messages tables
- [ ] Setup RLS (Row Level Security) policies — allow insert only
- [ ] Test Supabase connection from lib/supabase.ts
```

### ✅ Phase 6 — Appointments & Contact Pages (Day 4-5)
```
- [ ] Build BookingForm with react-hook-form + Zod validation
- [ ] API route POST /api/appointments → insert to Supabase
- [ ] Success/error toast feedback
- [ ] Build Contact page with map embed + contact form
- [ ] API route POST /api/contact → insert to Supabase
```

### ✅ Phase 7 — Groq Chatbot (Day 5-6)
```
- [ ] Setup lib/groq.ts with Groq client
- [ ] Build POST /api/chat route with system prompt
- [ ] Build useChat hook for state management
- [ ] Build ChatMessage component (user bubble + AI bubble)
- [ ] Build TypingIndicator component
- [ ] Build ChatWindow (scrollable messages + input)
- [ ] Build ChatWidget floating button + panel with animations
- [ ] Add quick-prompt chips
- [ ] Mount ChatWidget in root layout.tsx
- [ ] Test full conversation flow
```

### ✅ Phase 8 — Polish & Responsive (Day 6-7)
```
- [ ] Mobile responsiveness audit on all pages
- [ ] Add loading states and error boundaries
- [ ] Add page transitions (optional: Framer Motion)
- [ ] SEO metadata in each page (title, description, og:image)
- [ ] Favicon + logo setup
- [ ] Test chatbot edge cases (empty input, API errors)
- [ ] Test appointment form validation
```

### ✅ Phase 9 — Deployment (Day 7)
```
- [ ] Push code to GitHub
- [ ] Connect repo to Vercel
- [ ] Add environment variables in Vercel dashboard
- [ ] Deploy and test production build
- [ ] Add custom domain (optional)
```

---

## 9. UI/UX Design System

### Color Palette
```css
:root {
  --primary: #1A6B8A;       /* Deep teal blue — medical trust */
  --primary-light: #E8F4F8; /* Light teal — hover states, backgrounds */
  --accent: #2CBFAE;        /* Bright teal — CTAs, highlights */
  --neutral-900: #1A1A2E;   /* Near black — headings */
  --neutral-600: #4A5568;   /* Dark gray — body text */
  --neutral-100: #F8FAFC;   /* Off-white — page background */
  --white: #FFFFFF;
  --danger: #E53E3E;         /* Error states */
  --success: #38A169;        /* Success states */
}
```

### Typography
```css
/* Display / Headings */
font-family: 'Playfair Display', serif;
/* Body / UI */
font-family: 'Inter', sans-serif;

/* Type Scale */
h1: 3.5rem / 700 weight
h2: 2.25rem / 600 weight
h3: 1.5rem / 600 weight
body: 1rem / 400 weight
small: 0.875rem
```

### Chatbot Widget Design
```
Position: fixed bottom-6 right-6
Button: 56px circle, --primary background, white tooth icon
Panel: 380px wide × 520px tall, white background, subtle shadow
      rounded-2xl, slide-up animation on open
Header: DentalBot name + "Online" green dot + close button
Messages: User bubbles right-aligned (--accent bg)
          AI bubbles left-aligned (--neutral-100 bg)
Input: Full width, send button, disabled while loading
```

---

## 10. Environment Variables

```bash
# .env.local

# Groq API
GROQ_API_KEY=gsk_your_groq_api_key_here

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App
NEXT_PUBLIC_CLINIC_NAME="SmileCare Dental Clinic"
NEXT_PUBLIC_CLINIC_PHONE="+1-800-DENTAL"
NEXT_PUBLIC_CLINIC_EMAIL="info@smilecare.com"

# Optional: Email notifications
RESEND_API_KEY=re_your_resend_key
```

> ⚠️ **Never commit `.env.local` to Git.** Add it to `.gitignore`.

---

## 11. Deployment (Vercel)

```bash
# Step 1: Initialize Git
git init
git add .
git commit -m "feat: initial dental clinic AI website"

# Step 2: Push to GitHub
git remote add origin https://github.com/yourusername/dental-clinic-ai.git
git push -u origin main
```

**Vercel Setup:**
1. Go to [vercel.com](https://vercel.com) → "Add New Project"
2. Import your GitHub repo
3. Framework: Next.js (auto-detected)
4. **Add all env variables** from `.env.local` in Vercel dashboard
5. Click **Deploy**

**Post-deploy checks:**
- [ ] Chatbot responds correctly in production
- [ ] Appointments are being saved to Supabase
- [ ] Forms show proper validation errors
- [ ] Mobile layout looks correct
- [ ] All pages load without 404

---

## 12. Optional Add-ons / Phase 2

| Feature | Tool | Effort |
|---|---|---|
| Appointment confirmation email | Resend API | Low |
| Admin dashboard (view bookings) | Supabase + protected route | Medium |
| AI chatbot memory (multi-session) | Upstash Redis | Medium |
| Voice input in chatbot | Web Speech API | Low |
| Online payment for consultations | Stripe | High |
| Blog / Dental Tips section | MDX or Contentful | Medium |
| Multi-language support (Urdu) | next-intl | Medium |
| Real-time appointment availability | Supabase Realtime | High |
| Patient login portal | Supabase Auth | High |

---

## 🗓️ Estimated Timeline

| Phase | Days | Deliverable |
|---|---|---|
| Setup + Layout | Day 1-2 | Running project, nav, footer |
| Home + Content Pages | Day 2-4 | All public pages live |
| Supabase + Forms | Day 4-5 | Appointments working |
| Groq Chatbot | Day 5-6 | Chatbot fully functional |
| Polish + Deploy | Day 6-7 | Live on Vercel |

**Total: 7 Days to a production-ready MVP** 🚀

---

## 🔗 Key Resources

- Groq API Docs: https://console.groq.com/docs
- Next.js App Router: https://nextjs.org/docs/app
- Supabase Docs: https://supabase.com/docs
- ShadCN UI: https://ui.shadcn.com
- Vercel Deployment: https://vercel.com/docs

---

> Built with ❤️ by [buildwithismail.xyz](https://buildwithismail.xyz)