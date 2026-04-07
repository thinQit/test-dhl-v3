export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import PricingTable from '@/components/PricingTable'
import FAQAccordion from '@/components/FAQAccordion'
import ScrollReveal from '@/components/ScrollReveal'

export default function PricingPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Transparent pricing for express shipping"
          subtitle="Estimate costs by shipment type, weight, and zone. Request a tailored business quote for your lanes and volume."
          primaryCta={{ label: 'Request a quote', href: '/contact' }}
          secondaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576876/site-images/corporate/1181252.jpg"
        />
      </div>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <PricingTable
            headline="Business pricing tiers"
            subheadline="Simple tiers for planning. Final pricing depends on lane, dimensions, and service level."
            tiers={[
              {
                name: 'Starter',
                price: '$29',
                period: 'from / shipment',
                description: 'Occasional international documents and small parcels',
                features: ['Tracking + delivery confirmation', 'Documentation checklist', 'Pickup options where available'],
                ctaLabel: 'Start shipping',
                ctaHref: '/contact',
              },
              {
                name: 'Business',
                price: '$49',
                period: 'from / shipment',
                description: 'Weekly shipping with predictable lanes',
                features: ['Priority notifications', 'Customs guidance', 'Pickup scheduling support'],
                ctaLabel: 'Get business quote',
                ctaHref: '/contact',
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contract',
                description: 'High-volume and multi-lane operations',
                features: ['Lane optimization', 'Escalation support', 'Custom reporting cadence'],
                ctaLabel: 'Talk to sales',
                ctaHref: '/contact',
              },
            ]}
          />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <FAQAccordion
            items={[
              {
                question: 'What impacts the final price most?',
                answer:
                  'Destination zone, chargeable weight, service level, and applicable surcharges. Duties and taxes may be billed separately.',
              },
              {
                question: 'Do you offer volume discounts?',
                answer: 'Yes. If you ship regularly, request a business quote to review lanes and volume-based pricing.',
              },
              {
                question: 'How do I avoid customs delays and extra costs?',
                answer:
                  'Use accurate item descriptions, declared values, and complete documentation. Our team can provide a tailored checklist.',
              },
            ]}
          />
        </ScrollReveal>
      </section>
    </main>
  )
}
