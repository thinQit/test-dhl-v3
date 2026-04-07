import { z } from "zod";

const avgMonthlyShipmentsOptions = [
  "1–10",
  "11–50",
  "51–200",
  "201–1000",
  "1000+",
] as const;

const shipmentTypeOptions = [
  "Documents",
  "Parcels",
  "Mixed",
  "Air freight (larger shipments)",
] as const;

const typicalWeightOptions = [
  "Up to 0.5 kg",
  "0.5–2 kg",
  "2–5 kg",
  "5–20 kg",
  "20+ kg",
] as const;

export const contactSchema = z.object({
  fullName: z.string().min(2).max(100),
  company: z.string().min(2).max(120),
  email: z.string().email().max(255),
  phone: z.string().max(40).optional(),
  shipFrom: z.string().max(120).optional(),
  shipTo: z.string().max(240).optional(),
  shipmentType: z.enum(shipmentTypeOptions).optional(),
  typicalWeight: z.enum(typicalWeightOptions).optional(),
  avgMonthlyShipments: z.enum(avgMonthlyShipmentsOptions),
  message: z.string().min(10).max(4000),
});

export const trackSchema = z.object({
  trackingNumbers: z.string().min(1).max(500),
  emailUpdates: z.string().email().max(255).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type TrackInput = z.infer<typeof trackSchema>;
