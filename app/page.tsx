export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ServicesGrid from '@/components/ServicesGrid'
import AboutSection from '@/components/AboutSection'
import TeamGrid from '@/components/TeamGrid'
import TestimonialsGrid from '@/components/TestimonialsGrid'
import CaseStudiesGrid from '@/components/CaseStudiesGrid'
import CTABanner from '@/components/CTABanner'
import ContactSection from '@/components/ContactSection'
import ScrollReveal from '@/components/ScrollReveal'

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Express shipping built for modern businesses—fast, tracked, and customs-ready."
          subtitle="Send documents and parcels worldwide with predictable delivery windows, transparent pricing, and real-time tracking—backed by DHL Express expertise."
          primaryCta={{ label: 'Track a shipment', href: '/tracking' }}
          secondaryCta={{ label: 'Get a quote', href: '/pricing' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576907/site-images/corporate/10142683.jpg"
        />
      </div>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <ServicesGrid />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <TeamGrid />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <TestimonialsGrid />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <CaseStudiesGrid />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-background animate-fade-in-up">
        <ScrollReveal>
          <CTABanner />
        </ScrollReveal>
      </section>

      <section className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </section>
    </main>
  )
}
