'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="bg-[#F5F5F5] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-[#333333]">Contact DHL business team</h2>
          <Card className="rounded-xl border bg-white p-4">Sales: +1 (800) 225-5345</Card>
          <Card className="rounded-xl border bg-white p-4">Support: support@dhl-business.com</Card>
          <Card className="rounded-xl border bg-white p-4">Hours: 24/7 enterprise support</Card>
        </div>
        <Card className="rounded-xl border bg-white p-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              setLoading(true)
              setTimeout(() => {
                setLoading(false)
                setSent(true)
              }, 1200)
            }}
          >
            <input required className="w-full rounded-lg border p-3 text-sm" placeholder="Full name" />
            <input required type="email" className="w-full rounded-lg border p-3 text-sm" placeholder="Work email" />
            <textarea required className="h-28 w-full rounded-lg border p-3 text-sm" placeholder="Tell us your shipping needs" />
            <Button disabled={loading} className="w-full rounded-lg bg-[#D40511] text-white hover:bg-[#b8040e]">
              {loading ? 'Sending...' : 'Submit inquiry'}
            </Button>
            {sent && <p className="text-sm text-green-600">Thanks! Our team will reach out shortly.</p>}
          </form>
        </Card>
      </div>
    </section>
  )
}
