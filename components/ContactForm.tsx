"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface ContactFormProps {
  headline: string;
  subheadline?: string;
  contactInfo?: ContactInfo[];
}

const iconMap: Record<string, React.ElementType> = {
  Mail,
  Phone,
  MapPin,
  Building2,
};

export default function ContactForm({
  headline = "Let’s Talk About Your Next Project",
  subheadline = "Share your requirements, timeline, or questions. Our team will get back to you promptly.",
  contactInfo = [],
}: Partial<ContactFormProps>) {
  return (
    <section className="py-20 md:py-24 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="card-hover border-border bg-card">
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground" placeholder="Full name" />
                  <input className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground" type="email" placeholder="Business email" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground" placeholder="Company name" />
                  <input className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground" placeholder="Phone number" />
                </div>
                <input className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground" placeholder="Service needed" />
                <textarea className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground" rows={5} placeholder="Tell us about your order or inquiry..." />
                <Button type="submit" className="w-full transition-all duration-200 hover:scale-105">
                  Submit Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
          {contactInfo && contactInfo.length > 0 && (
            <div className="flex flex-col justify-center space-y-8">
              {contactInfo.map(function (info, i) {
                const Icon = iconMap[info.icon] || Building2;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
