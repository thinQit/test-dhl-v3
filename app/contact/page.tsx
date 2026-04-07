export const dynamic = 'force-dynamic';

import HeroSpotlight from '@/components/HeroSpotlight'
import ContactSection from '@/components/ContactSection'
import ScrollReveal from '@/components/ScrollReveal'

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up overflow-hidden">
        <HeroSpotlight
          title="Get a DHL Express business quote"
          subtitle="Tell us your lanes, weights, and monthly volume. We’ll respond with recommended services and pricing guidance."
          primaryCta={{ label: 'Fill the form', href: '#contact-form' }}
          secondaryCta={{ label: 'Call', href: 'tel:+18002255345' }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/1181617.jpg"
        />
      </div>

      <section id="contact-form" className="py-20 md:py-24 bg-muted animate-fade-in-up">
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </section>
    </main>
  )
}
