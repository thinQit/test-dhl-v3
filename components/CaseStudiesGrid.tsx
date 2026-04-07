"use client";

import { Card } from '@/components/ui/card'

interface CaseStudy {
  title: string
  industry: string
  challenge: string
  solution: string
  results: string
}

interface CaseStudiesGridProps {
  items?: CaseStudy[]
  className?: string
}

export default function CaseStudiesGrid({
  items = [
    { title: 'Medical Device Expansion', industry: 'Healthcare', challenge: 'Strict cold-chain requirements for Europe delivery.', solution: 'Priority routing with controlled handling and customs pre-clearance.', results: '28% lower spoilage incidents and 2-day average delivery.' },
    { title: 'Cross-border eCommerce Growth', industry: 'Retail', challenge: 'High failed-delivery rates across three countries.', solution: 'Address validation + proactive shipment notifications.', results: '42% fewer failed deliveries within 60 days.' },
  ],
  className = '',
}: Partial<CaseStudiesGridProps>) {
  return (
    <section className={'bg-white py-20 md:py-24 ' + className}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Case studies</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.title} className="rounded-xl border bg-white p-6 shadow-sm">
              <span className="rounded-full bg-[#FFCC00] px-3 py-1 text-xs font-medium text-[#333333]">{item.industry}</span>
              <h3 className="mt-4 text-xl font-semibold text-[#333333]">{item.title}</h3>
              <p className="mt-3 text-sm text-[#333333]/80"><strong>Challenge:</strong> {item.challenge}</p>
              <p className="mt-2 text-sm text-[#333333]/80"><strong>Solution:</strong> {item.solution}</p>
              <p className="mt-2 text-sm font-medium text-[#D40511]"><strong>Results:</strong> {item.results}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
