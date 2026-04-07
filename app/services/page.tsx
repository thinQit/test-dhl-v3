export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import FeaturesGrid from '@/components/FeaturesGrid'
import CTAVortex from '@/components/CTAVortex'
import ScrollReveal from '@/components/ScrollReveal'

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Choose the right service level for every shipment"
          subtitle="From urgent international parcels to domestic express—get speed, tracking, and support designed for business shipping."
          primaryCta={{ label: 'Get a quote', href: '/pricing' }}
          secondaryCta={{ label: 'Contact sales', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576911/site-images/corporate/11408874.jpg"
        />
      </div>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <FeaturesGrid
            badge="Core Services"
            headline="Shipping services that match your operational needs"
            subheadline="Clear options with practical guidance on when to use each."
            features={[
              {
                icon: 'Plane',
                title: 'International Express',
                description: 'Best for urgent cross-border shipments with typical 1–3 business day delivery windows.',
              },
              {
                icon: 'FileCheck',
                title: 'Customs & Documentation Support',
                description: 'Reduce clearance delays with invoice checks, HS guidance, and duties/taxes visibility.',
              },
              {
                icon: 'ShoppingCart',
                title: 'E-commerce Shipping',
                description: 'Improve customer experience with consistent tracking, notifications, and returns guidance.',
              },
            ]}
          />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <CTAVortex
            title="Not sure which service fits your lane?"
            subtitle="Tell us your origin, destinations, weights, and urgency—we’ll recommend the best option."
            ctaLabel="Request a recommendation"
            ctaHref="/contact"
            secondaryCtaLabel="See pricing"
            secondaryCtaHref="/pricing"
          />
        </ScrollReveal>
      </section>
    </main>
  )
}
