'use client'

import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Globe, PackageCheck, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'

interface ServiceItem {
  title: string
  description: string
  icon: string
  highlights: string[]
}

interface ServicesGridProps {
  items?: ServiceItem[]
  className?: string
}

const iconMap: Record<string, LucideIcon> = {
  Truck,
  Globe,
  PackageCheck,
  ShieldCheck,
}

export default function ServicesGrid({
  items = [
    { title: 'Express Delivery', description: 'Time-definite shipping across 220+ countries.', icon: 'Truck', highlights: ['Next-day options', 'Door-to-door', 'Live tracking'] },
    { title: 'International Shipping', description: 'Global logistics built for scale and reliability.', icon: 'Globe', highlights: ['Customs expertise', 'Worldwide network', 'Trade compliance'] },
    { title: 'Secure Handling', description: 'High-value and sensitive package protection.', icon: 'ShieldCheck', highlights: ['Insurance options', 'Tamper checks', 'Priority handling'] },
    { title: 'eCommerce Fulfillment', description: 'Fast order-to-delivery support for online stores.', icon: 'PackageCheck', highlights: ['Returns management', 'Warehouse sync', 'Delivery updates'] },
  ],
  className = '',
}: Partial<ServicesGridProps>) {
  return (
    <section id="services" className={cn('bg-white py-20 md:py-24', className)}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Logistics services built for speed</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = iconMap[item.icon] || Truck
            return (
              <Card key={item.title} className="rounded-xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <Icon className="h-8 w-8 text-[#D40511]" />
                <h3 className="mt-4 text-xl font-semibold text-[#333333]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#333333]/80">{item.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#333333]">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFCC00]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
