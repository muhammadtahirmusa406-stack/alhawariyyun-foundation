import { z } from "zod";

const websiteHoneypot = z.string().trim().max(0, "Invalid submission.").optional();

const phoneField = z
  .string()
  .trim()
  .max(40, "Phone number is too long.")
  .refine(
    (value) => value === "" || /^[+\d\s().-]+$/.test(value),
    "Please enter a valid phone number.",
  )
  .optional();

export const volunteerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: phoneField,
  interests: z
    .string()
    .trim()
    .max(2000, "Message must be 2,000 characters or fewer.")
    .optional(),
  website: websiteHoneypot,
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: phoneField,
  topic: z
    .string()
    .trim()
    .min(2, "Please enter a topic.")
    .max(120, "Topic must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: websiteHoneypot,
});

export const donationSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(254, "Email address is too long.")
      .pipe(z.email("Please enter a valid email address.")),
    amount: z.coerce
      .number()
      .finite("Amount must be a valid number.")
      .positive("Amount must be greater than zero.")
      .max(100_000_000, "Amount exceeds the maximum allowed limit."),
    currency: z.enum(["NGN", "USD"]),
    website: websiteHoneypot,
  })
  .superRefine((data, ctx) => {
    const minAmount = data.currency === "NGN" ? 100 : 1;
    if (data.amount < minAmount) {
      ctx.addIssue({
        code: "custom",
        path: ["amount"],
        message: `Minimum donation is ${data.currency} ${minAmount.toLocaleString()}.`,
      });
    }
    const scaled = data.amount * 100;
    if (Math.abs(scaled - Math.round(scaled)) > 1e-6) {
      ctx.addIssue({
        code: "custom",
        path: ["amount"],
        message: "Amount can have at most 2 decimal places.",
      });
    }
  });

export type VolunteerFormValues = z.infer<typeof volunteerSchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;
export type DonationFormValues = z.infer<typeof donationSchema>;
