"use client";

import { Button } from '@/components/ui/button'

interface CTABannerProps {
  title?: string
  className?: string
}

export default function CTABanner({
  title = 'Need urgent international delivery support?',
  className = '',
}: Partial<CTABannerProps>) {
  return (
    <section className={'bg-[#D40511] py-16 text-white ' + className}>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
          <ul className="mt-3 space-y-1 text-sm text-white/90">
            <li>• Dedicated account onboarding</li>
            <li>• Transparent pricing and transit times</li>
            <li>• 24/7 shipment support</li>
          </ul>
        </div>
        <Button className="rounded-lg bg-[#FFCC00] text-[#333333] hover:bg-[#f2c200]">Talk to DHL specialists</Button>
      </div>
    </section>
  )
}
