import { z } from "zod";

import { LOCALES, TOUR_IDS } from "@/content/types";

// Client-safe schemas shared by the forms and the server functions.
export const bookingSchema = z.object({
  kind: z.enum(["booking", "enquiry"]),
  tourId: z.enum(TOUR_IDS),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  adults: z.number().int().min(1).max(40),
  children: z.number().int().min(0).max(40),
  childrenAges: z.string().trim().max(120),
  pickup: z.string().trim().max(200),
  guideLanguage: z.enum(LOCALES),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(6).max(40),
  comments: z.string().trim().max(2000),
  consent: z.literal(true),
  locale: z.enum(LOCALES),
  source: z.string().trim().max(200),
  // Honeypot: people leave it empty.
  website: z.string().max(200),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40),
  tourId: z.union([z.enum(TOUR_IDS), z.literal("")]),
  message: z.string().trim().min(5).max(3000),
  consent: z.literal(true),
  locale: z.enum(LOCALES),
  website: z.string().max(200),
});
export type ContactInput = z.infer<typeof contactSchema>;

export function todayInArequipa(now: Date = new Date()): string {
  // Arequipa is GMT-5 all year.
  return new Date(now.getTime() - 5 * 3600 * 1000).toISOString().slice(0, 10);
}
