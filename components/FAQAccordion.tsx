'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function FAQAccordion() {
  const [open, setOpen] = useState<string>('q1')
  const faqs = [
    { id: 'q1', q: 'How fast is international delivery?', a: 'Most express shipments are delivered within 1-3 business days depending on destination.' },
    { id: 'q2', q: 'Do you handle customs paperwork?', a: 'Yes, DHL provides customs documentation support and brokerage expertise.' },
    { id: 'q3', q: 'Can I track multiple shipments?', a: 'Yes, you can track multiple tracking numbers at once in the tracking tool.' },
  ]

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333]">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <div key={item.id} className="rounded-xl border bg-white">
              <button className="w-full p-4 text-left font-medium text-[#333333]" onClick={() => setOpen(open === item.id ? '' : item.id)}>
                {item.q}
              </button>
              <div className={cn('grid transition-all', open === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <div className="overflow-hidden px-4 pb-4 text-sm text-[#333333]/80">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
        <Button className="mt-6 rounded-lg bg-[#D40511] text-white hover:bg-[#b8040e]">Need more help? Contact support</Button>
      </div>
    </section>
  )
}
