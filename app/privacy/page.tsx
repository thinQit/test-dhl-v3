export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import FeaturesGrid from '@/components/FeaturesGrid'
import ScrollReveal from '@/components/ScrollReveal'

export default function PrivacyPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Privacy policy"
          subtitle="How we handle information submitted through tracking and contact forms on this website."
          primaryCta={{ label: 'Contact', href: '/contact' }}
          secondaryCta={{ label: 'Home', href: '/' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576896/site-images/corporate/12911251.jpg"
        />
      </div>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <FeaturesGrid
            badge="Privacy Summary"
            headline="How we process your data"
            subheadline="This is a demo policy for the blueprint; replace with your legal text before launch."
            features={[
              {
                icon: 'Database',
                title: 'What we collect',
                description: 'Contact form details and optional email address for tracking updates.',
              },
              {
                icon: 'Shield',
                title: 'How we use it',
                description: 'To respond to quote requests, provide recommendations, and share shipment updates.',
              },
              {
                icon: 'Clock',
                title: 'Retention',
                description: 'Submitted data is retained up to 12 months for service follow-up, then deleted.',
              },
            ]}
          />
        </ScrollReveal>
      </section>
    </main>
  )
}
