"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TESTIMONIALS } from "@/lib/constants"
import { Star } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/AnimatedSection"

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-neutral-900">What Our Patients Say</h2>
            <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
              Real stories from real patients who trust us with their smiles.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <Card className="border-border h-full">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-neutral-900">{testimonial.name}</p>
                    <p className="text-xs text-neutral-500">{testimonial.treatment}</p>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
