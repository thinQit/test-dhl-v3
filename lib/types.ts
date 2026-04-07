export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  type: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
}

export interface ServiceItem {
  title: string;
  description: string;
  highlights?: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  expertise: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface CaseStudy {
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
}

export interface ContactPayload {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  shipFrom?: string;
  shipTo?: string;
  shipmentType?: string;
  typicalWeight?: string;
  avgMonthlyShipments: string;
  message: string;
}

export interface TrackingTimelineEvent {
  time: string;
  location: string;
  event: string;
}

export interface TrackingResult {
  trackingNumber: string;
  status: string;
  estimatedDelivery: string;
  timeline: TrackingTimelineEvent[];
}
