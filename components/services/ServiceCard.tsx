import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Service } from "@/types"

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group border-border hover:shadow-lg transition-shadow overflow-hidden">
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
        <Link href={`/appointments?service=${service.name}`}>
          <Button className="mt-4 w-full" size="sm">Book This Service</Button>
        </Link>
      </CardContent>
    </Card>
  )
}