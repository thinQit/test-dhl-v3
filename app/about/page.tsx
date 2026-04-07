export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import AboutSection from '@/components/AboutSection'
import CTABanner from '@/components/CTABanner'
import ScrollReveal from '@/components/ScrollReveal'

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="A business-first approach to express logistics"
          subtitle="We help teams ship internationally with speed, visibility, and documentation readiness—so deliveries arrive on time and customers stay informed."
          primaryCta={{ label: 'See services', href: '/services' }}
          secondaryCta={{ label: 'Contact', href: '/contact' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576903/site-images/corporate/1313534.jpg"
        />
      </div>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <CTABanner />
        </ScrollReveal>
      </section>
    </main>
  )
}
