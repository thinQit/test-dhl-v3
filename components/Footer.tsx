"use client";

import Link from 'next/link'

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

interface FooterProps {
  brand: string
  description: string
  columns: FooterColumn[]
  copyright: string
  className?: string
}

export default function Footer({
  brand = 'DHL Express Logistics',
  description = 'Express shipping, tracking, and business support—built for global delivery.',
  columns = [],
  copyright = '',
  className = '',
}: FooterProps) {
  return (
    <footer className={`bg-foreground text-background ${className}`}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-5 md:px-6">
        <div>
          <h3 className="text-lg font-bold">{brand}</h3>
          <p className="mt-2 text-sm text-background/80">{description}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-background/80">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-background/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-background/70 md:flex-row md:items-center md:justify-between md:px-6">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
