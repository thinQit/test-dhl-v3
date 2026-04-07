"use client";

import { Card } from '@/components/ui/card'

interface Testimonial {
  quote: string
  name: string
  title: string
  company: string
  metrics?: string
}

interface TestimonialsGridProps {
  items?: Testimonial[]
  className?: string
}

export default function TestimonialsGrid({
  items = [
    { quote: 'DHL helped us reduce international delivery delays by 35%.', name: 'Marta Klein', title: 'Supply Chain Lead', company: 'Nova Medical', metrics: '35% faster transit' },
    { quote: 'Reliable pickup and customs support made expansion easy.', name: 'Jason Wu', title: 'COO', company: 'Orbit Commerce', metrics: '12 new markets' },
    { quote: 'Customer support is responsive and proactive every step.', name: 'Sofia Rahman', title: 'Logistics Manager', company: 'Velox Parts' },
  ],
  className = '',
}: Partial<TestimonialsGridProps>) {
  return (
    <section className={'bg-[#F5F5F5] py-20 md:py-24 ' + className}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Trusted by growing businesses</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <Card key={item.name} className="rounded-xl border bg-white p-6">
              <p className="text-[#333333]">“{item.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-[#333333]">{item.name}</p>
              <p className="text-sm text-[#333333]/70">{item.title}, {item.company}</p>
              {item.metrics && <p className="mt-3 text-xs font-medium text-[#D40511]">{item.metrics}</p>}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
