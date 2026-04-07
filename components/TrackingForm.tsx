'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import TrackingTimeline from '@/components/TrackingTimeline'

export default function TrackingForm() {
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [show, setShow] = useState(false)

  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-[#333333]">Track your shipment</h2>
        <p className="mt-2 text-sm text-[#333333]/80">Enter one or multiple tracking numbers separated by commas.</p>
        <Card className="mt-6 rounded-xl border bg-white p-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full rounded-lg border p-3 text-sm"
              placeholder="e.g. DHL123456789, DHL987654321"
            />
            <Button
              className="rounded-lg bg-[#D40511] text-white hover:bg-[#b8040e]"
              onClick={() => {
                setLoading(true)
                setShow(false)
                setTimeout(() => {
                  setLoading(false)
                  setShow(true)
                }, 1000)
              }}
            >
              {loading ? 'Checking...' : 'Track now'}
            </Button>
          </div>
        </Card>

        {show && (
          <Card className="mt-6 rounded-xl border bg-[#F5F5F5] p-5">
            <TrackingTimeline
              events={[
                { time: '08:10', event: 'Shipment picked up', location: 'Berlin, DE' },
                { time: '12:45', event: 'Arrived at sorting facility', location: 'Leipzig Hub, DE' },
                { time: '18:20', event: 'In transit to destination country', location: 'Frankfurt, DE' },
              ]}
            />
          </Card>
        )}
      </div>
    </section>
  )
}
