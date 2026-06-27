import { Metadata } from "next"
import { ServiceCard } from "@/components/services/ServiceCard"
import { SERVICES } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Our Services | SmileCare Dental Clinic",
  description: "Explore our comprehensive dental services including checkups, cleaning, whitening, root canals, braces, implants, and pediatric dentistry.",
}

export default function ServicesPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl text-neutral-900">Our Services</h1>
          <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
            We offer a full range of dental services tailored to your needs. All procedures are performed by our experienced team using the latest technology.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  )
}
