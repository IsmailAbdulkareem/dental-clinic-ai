# SmileCare Dental Clinic — Setup Guide

## Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works)
- A [Resend](https://resend.com) account (free tier — 100 emails/day)
- A [Groq](https://groq.com) API key (for the AI chatbot)

---

## 1. Environment Variables

Copy `env.example` to `.env.local` and fill in your keys:

```env
# Required: Groq API (AI chatbot)
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b

# Required: Supabase (database)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App info (used in UI + emails)
NEXT_PUBLIC_CLINIC_NAME="SmileCare Dental Clinic"
NEXT_PUBLIC_CLINIC_PHONE="+1-800-DENTAL"
NEXT_PUBLIC_CLINIC_EMAIL="info@smilecare.com"

# Optional: Resend API (email notifications)
RESEND_API_KEY=re_your_resend_key
```

---

## 2. Supabase Setup

1. Go to [Supabase Dashboard](https://supabase.com/dashboard) → your project
2. Open **SQL Editor**
3. Copy and paste the entire file from `supabase/migrations/001_create_tables.sql`
4. Click **Run**

This creates two tables:

| Table | Purpose |
|---|---|
| `contact_messages` | Stores form submissions from the Contact page |
| `appointments` | Stores appointment bookings |

### Environment Variables Explained

| Variable | Where used | What it does |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `lib/supabase.ts` | Connects the app to your Supabase project |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `lib/supabase.ts` | Public key for client-side DB access (safe to expose) |

The anon key is safe to be public because Row Level Security (RLS) is enabled on both tables. The insert-only policy allows visitors to submit forms but prevents reading, updating, or deleting data.

---

## 3. Resend (Email Notifications)

### How it works

When a visitor submits the contact form or books an appointment, the app sends emails:

| Trigger | Email sent to | What it contains |
|---|---|---|
| Contact form submitted | Clinic email | Sender name, email, and message |
| Appointment booked | **Patient's** email | Booking confirmation with date/time/service |
| Appointment booked | Clinic email | New booking notification with all details |

### Setup

1. Create an account at [resend.com](https://resend.com)
2. Go to **API Keys** → create a new key → copy it
3. Add it to `.env.local` as `RESEND_API_KEY`
4. (Optional) Add a custom domain in Resend dashboard and update the `from` address in `lib/email.ts`

> **Note:** On the free plan, emails are sent from `onboarding@resend.dev` and only go to your own verified email. To send to real patients, add a custom domain.

---

## 4. Run the Project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 5. Build for Production

```bash
npm run build
npm start
```

---

## Project Structure (Key Files)

```
├── app/api/contact/route.ts       # Contact form API (Supabase + Resend)
├── app/api/appointments/route.ts  # Appointment API (Supabase + Resend)
├── app/api/chat/route.ts          # Groq AI chatbot API
├── lib/supabase.ts                # Supabase client
├── lib/email.ts                   # Resend email helper
├── lib/constants.ts               # Services, team, clinic info
├── lib/validations.ts             # Zod form schemas
├── supabase/migrations/           # SQL migration files
│   └── 001_create_tables.sql
├── public/team/                   # Doctor images
├── public/services/               # Service illustrations
└── .env.local                     # Environment variables (git-ignored)
```
