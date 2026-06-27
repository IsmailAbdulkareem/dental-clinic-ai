import { Metadata } from "next"
import { TEAM, CLINIC_STATS, CLINIC_NAME } from "@/lib/constants"

export const metadata: Metadata = {
  title: "About Us | SmileCare Dental Clinic",
  description: "Learn about our clinic's mission, our experienced team of dentists, and our commitment to exceptional dental care.",
}

export default function AboutPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-heading text-4xl text-neutral-900">About {CLINIC_NAME}</h1>
          <p className="mt-6 text-neutral-600 leading-relaxed">
            Founded in 2010, {CLINIC_NAME} has been serving the community with exceptional dental care.
            Our mission is to provide comprehensive, compassionate dentistry in a comfortable environment.
            We combine decades of experience with cutting-edge technology to deliver the best outcomes
            for every patient who walks through our doors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl text-neutral-900">Meet Our Team</h2>
          <p className="mt-4 text-neutral-600">Expert professionals dedicated to your smile.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          {TEAM.map((member) => (
            <div key={member.name} className="text-center">
              <div className="mx-auto mb-4 h-48 w-48 rounded-full overflow-hidden bg-secondary">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold text-neutral-900">{member.name}</h3>
              <p className="text-primary font-medium">{member.specialization}</p>
              <p className="text-sm text-neutral-500 mt-1">{member.experience} experience</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
