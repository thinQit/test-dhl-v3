export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import TrackingForm from '@/components/TrackingForm'
import FAQAccordion from '@/components/FAQAccordion'
import ScrollReveal from '@/components/ScrollReveal'

export default function TrackingPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Real-time tracking for every milestone"
          subtitle="Enter your tracking number to see pickup, transit, customs, and delivery updates in one place."
          primaryCta={{ label: 'Track now', href: '#tracking-form' }}
          secondaryCta={{ label: 'Need help?', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576911/site-images/corporate/1181610.jpg"
        />
      </div>

      <section id="tracking-form" className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <TrackingForm />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <FAQAccordion
            items={[
              {
                question: 'What does “Clearance event” mean?',
                answer:
                  'It indicates the shipment is being processed by customs. If additional documentation is required, the status may show an exception with next steps.',
              },
              {
                question: 'Why is my tracking not updating?',
                answer:
                  'Updates can pause between scan points, especially during air transit. If there’s no update for 24–48 hours on an express lane, contact support with your tracking number.',
              },
              {
                question: 'Can I track multiple shipments at once?',
                answer: 'Yes—enter up to 10 tracking numbers separated by commas.',
              },
            ]}
          />
        </ScrollReveal>
      </section>
    </main>
  )
}
