import Link from "next/link"
import { SmilePlus, Phone, Mail, MapPin, Clock } from "lucide-react"
import { CLINIC_NAME, CLINIC_ADDRESS, CLINIC_PHONE, CLINIC_EMAIL, CLINIC_HOURS, NAV_LINKS } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <SmilePlus className="h-6 w-6 text-accent" />
              <span className="font-heading text-lg font-bold">{CLINIC_NAME}</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Your trusted partner for a healthy, beautiful smile. Modern dentistry with a personal touch.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-400 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-neutral-400">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                {CLINIC_ADDRESS}
              </li>
              <li className="flex items-center gap-2 text-sm text-neutral-400">
                <Phone className="h-4 w-4 shrink-0" />
                {CLINIC_PHONE}
              </li>
              <li className="flex items-center gap-2 text-sm text-neutral-400">
                <Mail className="h-4 w-4 shrink-0" />
                {CLINIC_EMAIL}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider mb-4">Hours</h3>
            <div className="flex items-start gap-2 text-sm text-neutral-400">
              <Clock className="h-4 w-4 mt-0.5 shrink-0" />
              {CLINIC_HOURS}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-800 text-center text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
