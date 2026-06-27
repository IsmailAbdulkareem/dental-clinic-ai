# 🦷 SmileCare Dental Clinic

A modern, AI-powered dental clinic website built with **Next.js 16**, **Supabase**, and **Groq AI**. Features a smart chatbot, online appointment booking, contact management, and email notifications via Resend.

## ✨ Features

- **AI Chatbot** — Smart dental assistant powered by Groq LLM to answer visitor questions
- **Online Booking** — Appointment scheduling form with Supabase storage
- **Contact Management** — Contact form with database persistence + email notifications
- **Service Showcase** — Visual gallery of dental services with custom illustrations
- **Responsive Design** — Full mobile-responsive UI with Tailwind CSS v4
- **Animations** — Smooth Framer Motion page transitions and scroll animations

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Database | Supabase (PostgreSQL) |
| AI Chat | Groq SDK (GPT-oss-20b) |
| Email | Resend |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) account (free)
- A [Resend](https://resend.com) account (free — 100 emails/day)
- A [Groq](https://groq.com) API key

### Environment Setup

Copy `env.example` to `.env.local` and fill in your keys:

```bash
cp env.example .env.local
```

| Variable | Required | Purpose |
|---|---|---|
| `GROQ_API_KEY` | ✅ | AI chatbot |
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Database connection |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Public DB access |
| `RESEND_API_KEY` | ❌ | Email notifications |

### Database Setup

1. Go to your [Supabase project](https://supabase.com/dashboard) → SQL Editor
2. Run the migration file:

```sql
-- Copy contents from supabase/migrations/001_create_tables.sql and run it
```

This creates `contact_messages` and `appointments` tables with Row Level Security enabled.

### Run the Project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```
├── app/
│   ├── (public)/          # Public pages (home, about, services, etc.)
│   └── api/               # API routes (contact, appointments, chat)
├── components/
│   ├── home/              # Homepage sections
│   ├── services/          # Service card components
│   ├── layout/            # Navbar, Footer
│   ├── chatbot/           # AI chat widget
│   └── ui/                # shadcn/ui primitives
├── lib/
│   ├── constants.ts       # Clinic info, services, team data
│   ├── supabase.ts        # Supabase client
│   ├── email.ts           # Resend email helper
│   ├── groq.ts            # Groq AI client
│   └── validations.ts     # Zod form schemas
├── public/
│   ├── team/              # Doctor portraits
│   └── services/          # Service illustrations
└── supabase/migrations/   # SQL migration files
```

## 🧪 Build

```bash
npm run build
npm start
```

## 📄 License

MIT
