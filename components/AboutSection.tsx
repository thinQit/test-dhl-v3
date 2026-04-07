"use client";

import Image from 'next/image'

interface AboutSectionProps {
  imageSrc?: string
  className?: string
}

export default function AboutSection({
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576907/site-images/corporate/10142683.jpg',
  className = '',
}: Partial<AboutSectionProps>) {
  return (
    <section id="about" className={'bg-[#F5F5F5] py-20 md:py-24 ' + className}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="text-3xl font-semibold text-[#333333] md:text-4xl">Our mission</h2>
          <p className="mt-4 text-[#333333]/80">
            We connect businesses to global markets through fast, secure, and transparent logistics.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-xl border bg-white p-4">
              <p className="text-2xl font-semibold text-[#D40511]">220+</p>
              <p className="text-sm text-[#333333]/80">Countries served</p>
            </div>
            <div className="rounded-xl border bg-white p-4">
              <p className="text-2xl font-semibold text-[#D40511]">99.2%</p>
              <p className="text-sm text-[#333333]/80">On-time delivery</p>
            </div>
            <div className="rounded-xl border bg-white p-4">
              <p className="text-2xl font-semibold text-[#D40511]">24/7</p>
              <p className="text-sm text-[#333333]/80">Support coverage</p>
            </div>
            <div className="rounded-xl border bg-white p-4">
              <p className="text-2xl font-semibold text-[#D40511]">500k+</p>
              <p className="text-sm text-[#333333]/80">Daily shipments</p>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border">
          <Image src={imageSrc} alt="DHL logistics operations" width={1200} height={800} unoptimized className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  )
}
