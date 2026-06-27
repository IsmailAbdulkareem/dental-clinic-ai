"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SERVICES } from "@/lib/constants"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/AnimatedSection"

export function ServicesPreview() {
  const previewServices = SERVICES.slice(0, 6)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-neutral-900">Our Services</h2>
            <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
              Comprehensive dental care for the whole family — from routine cleanings to advanced procedures.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewServices.map((service) => (
            <StaggerItem key={service.id}>
              <Card className="group border-border hover:border-primary/30 transition-colors h-full overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-neutral-900">{service.name}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{service.description}</p>
                  <p className="mt-3 text-sm font-semibold text-primary">{service.priceRange}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.3}>
          <div className="mt-10 text-center">
            <Link href="/services">
              <Button variant="outline" className="gap-2">
                View All Services <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}