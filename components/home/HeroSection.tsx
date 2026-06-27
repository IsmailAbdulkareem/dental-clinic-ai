"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Calendar } from "lucide-react"
import { CLINIC_NAME, CLINIC_TAGLINE } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[600px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Dental Clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
      </div>
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.h1
            className="font-heading text-4xl leading-tight md:text-5xl lg:text-6xl text-neutral-900"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {CLINIC_TAGLINE}
          </motion.h1>
          <motion.p
            className="mt-6 text-lg text-neutral-600 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Experience modern, compassionate dental care at {CLINIC_NAME}. From routine checkups to complete smile
            transformations — we are here for you.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/appointments">
              <Button size="lg" className="gap-2">
                <Calendar className="h-5 w-5" />
                Book Appointment
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="gap-2 bg-white/80 backdrop-blur-sm">
              <a href="#chat" onClick={() => {
                const chatBtn = document.querySelector('[aria-label="Open chat"]') as HTMLButtonElement
                chatBtn?.click()
              }}>
                <MessageCircle className="h-5 w-5" />
                Chat with AI
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
