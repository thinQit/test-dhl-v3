'use client'

import Link from 'next/link'
import { Menu, Package } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo: string
  navItems: NavItem[]
  ctaLabel: string
  ctaHref: string
  className?: string
}

export default function Navbar({
  logo = 'DHL Express Logistics',
  navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Tracking', href: '/tracking' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaLabel = 'Get a Quote',
  ctaHref = '/contact',
  className = '',
}: NavbarProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className={cn('sticky top-0 z-50 border-b bg-primary text-primary-foreground transition-colors', className)}>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-primary-foreground hover:opacity-90 transition">
          <Package className="h-5 w-5" />
          <span className="text-base md:text-lg font-bold">{logo}</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-primary-foreground hover:text-secondary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            className="rounded-lg border-border bg-background text-foreground hover:bg-muted transition"
            asChild
          >
            <Link href="/tracking">Track</Link>
          </Button>
          <Button
            variant="default"
            className="rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 transition"
            asChild
          >
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 text-primary-foreground md:hidden"
          aria-label="Toggle menu"
          type="button"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-primary text-primary-foreground px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-primary-foreground hover:text-secondary transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              variant="outline"
              className="mt-2 rounded-lg border-border bg-background text-foreground hover:bg-muted"
              asChild
              onClick={() => setOpen(false)}
            >
              <Link href="/tracking">Track</Link>
            </Button>
            <Button
              variant="default"
              className="rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90"
              asChild
              onClick={() => setOpen(false)}
            >
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
