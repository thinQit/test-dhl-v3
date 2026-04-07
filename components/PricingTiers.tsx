"use client";

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function PricingTiers() {
  const tiers = [
    { name: 'Starter', price: '$29', note: 'For small weekly shipments', features: ['Up to 25 shipments/mo', 'Standard support', 'Basic tracking'] },
    { name: 'Business', price: '$99', note: 'For growing cross-border teams', features: ['Up to 200 shipments/mo', 'Priority support', 'Advanced tracking'] },
    { name: 'Enterprise', price: 'Custom', note: 'For high-volume operations', features: ['Unlimited volume', 'Dedicated manager', 'Custom SLA'] },
  ]

  return (
    <section id="pricing" className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Flexible pricing for every shipping scale</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className="rounded-xl border bg-white p-6">
              <h3 className="text-xl font-semibold text-[#333333]">{tier.name}</h3>
              <p className="mt-2 text-3xl font-bold text-[#D40511]">{tier.price}</p>
              <p className="mt-1 text-sm text-[#333333]/70">{tier.note}</p>
              <ul className="mt-4 space-y-2 text-sm text-[#333333]">
                {tier.features.map((f) => <li key={f}>• {f}</li>)}
              </ul>
              <Button className="mt-6 w-full rounded-lg bg-[#FFCC00] text-[#333333] hover:bg-[#f2c200]">Get estimate</Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
