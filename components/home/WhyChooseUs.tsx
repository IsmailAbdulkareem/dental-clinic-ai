"use client"

import { UserCheck, Microscope, Wallet, Heart } from "lucide-react"
import { WHY_CHOOSE_US } from "@/lib/constants"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/AnimatedSection"

const iconMap: Record<string, React.ElementType> = {
  UserCheck, Microscope, Wallet, Heart,
}

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-neutral-900">Why Choose Us</h2>
            <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
              We combine expertise with compassion to deliver the best dental care experience.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon] || Heart
            return (
              <StaggerItem key={item.title}>
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{item.description}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
