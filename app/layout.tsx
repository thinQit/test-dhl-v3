import './globals.css'
import type { Metadata } from 'next'
import { Inter, IBM_Plex_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-heading',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'DHL Express Logistics — Shipping, Tracking, Pricing & Business Support',
  description:
    'A DHL Express-style business website blueprint featuring an animated spotlight hero, services, real-time tracking UI, pricing tiers, case studies, and a validated contact form.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexSans.variable} font-sans bg-background text-foreground`}>
        <Navbar
          logo="DHL Express Logistics"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Tracking', href: '/tracking' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Get a Quote"
          ctaHref="/contact"
        />
        {children}
        <Footer
          brand="DHL Express Logistics"
          description="Express shipping, tracking, and business support—built for global delivery."
          columns={[
            {
              title: 'Services',
              links: [
                { label: 'International Express', href: '/services#international-express' },
                { label: 'Customs Support', href: '/services#customs' },
                { label: 'E-commerce Shipping', href: '/services#ecommerce' },
              ],
            },
            {
              title: 'Tools',
              links: [
                { label: 'Tracking', href: '/tracking' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Contact', href: '/contact' },
              ],
            },
            {
              title: 'Company',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Privacy', href: '/privacy' },
              ],
            },
          ]}
          copyright="© 2026 DHL Express Logistics. This is a demo website blueprint for a DHL Express-style business site."
        />
      </body>
    </html>
  )
}
