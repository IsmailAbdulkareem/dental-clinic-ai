"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Calendar } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-primary overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-white">Ready for a Healthier Smile?</h2>
          <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
            Chat with our AI assistant anytime, or book an appointment directly with our team.
          </p>
        </motion.div>
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Button variant="secondary" size="lg" className="gap-2">
            <a href="#chat" onClick={() => {
              const chatBtn = document.querySelector('[aria-label="Open chat"]') as HTMLButtonElement
              chatBtn?.click()
            }}>
              <MessageCircle className="h-5 w-5" />
              Chat with AI
            </a>
          </Button>
          <Link href="/appointments">
            <Button size="lg" className="gap-2 bg-white text-primary hover:bg-white/90">
              <Calendar className="h-5 w-5" />
              Book Now
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
