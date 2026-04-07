"use client";

import Image from 'next/image'
import { Card } from '@/components/ui/card'

interface TeamMember {
  name: string
  role: string
  bio: string
  photo: string
  expertise: string[]
}

interface TeamGridProps {
  members?: TeamMember[]
  className?: string
}

export default function TeamGrid({
  members = [
    { name: 'Nina Hoffmann', role: 'Regional Operations Director', bio: 'Leads cross-border delivery operations for enterprise clients.', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577335/site-images/team-people/1181734.jpg', expertise: ['Global Shipping', 'SLA Delivery'] },
    { name: 'Omar Saleh', role: 'Head of Customer Solutions', bio: 'Designs logistics strategies for fast-growing brands.', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg', expertise: ['B2B Logistics', 'Process Design'] },
    { name: 'Laura Chen', role: 'Customs Compliance Manager', bio: 'Ensures smooth customs clearance and regulatory compliance.', photo: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577370/site-images/team-people/10375912.jpg', expertise: ['Customs', 'Trade Rules'] },
  ],
  className = '',
}: Partial<TeamGridProps>) {
  return (
    <section id="team" className={'bg-white py-20 md:py-24 ' + className}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Meet our logistics experts</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {members.map((member) => (
            <Card key={member.name} className="rounded-xl border bg-white p-5 shadow-sm">
              <Image src={member.photo} alt={member.name} width={1200} height={800} unoptimized className="h-56 w-full rounded-lg object-cover" />
              <h3 className="mt-4 text-xl font-semibold text-[#333333]">{member.name}</h3>
              <p className="text-sm font-medium text-[#D40511]">{member.role}</p>
              <p className="mt-2 text-sm text-[#333333]/80">{member.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.expertise.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs text-[#333333]">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
