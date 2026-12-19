import { z } from "zod";

const websiteHoneypot = z.string().trim().max(0).optional();

export const volunteerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  phone: z.string().trim().max(40).optional(),
  interests: z.string().trim().max(2000).optional(),
  website: websiteHoneypot,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  phone: z.string().trim().max(40).optional(),
  topic: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(5000),
  website: websiteHoneypot,
});

export const donationSchema = z.object({
  email: z.email(),
  amount: z.coerce.number().finite().positive().max(100_000_000),
  currency: z.enum(["NGN", "USD"]),
  website: websiteHoneypot,
});

export type VolunteerFormValues = z.infer<typeof volunteerSchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;
export type DonationFormValues = z.infer<typeof donationSchema>;
