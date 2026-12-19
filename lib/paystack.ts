import "server-only";

import { donationSchema } from "@/lib/validation";

interface PaystackInitializeResponse {
  authorization_url: string;
  access_code: string;
  reference: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function initializeFoundationDonation(input: {
  email: string;
  amount: number;
  currency: "NGN" | "USD";
  reference: string;
  callbackUrl: string;
}): Promise<PaystackInitializeResponse> {
  const donation = donationSchema.parse({
    email: input.email,
    amount: input.amount,
    currency: input.currency,
  });
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Missing PAYSTACK_SECRET_KEY in environment variables.");
  }

  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: donation.email,
      amount: Math.round(donation.amount * 100),
      currency: donation.currency,
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: { purpose: "foundation_donation" },
    }),
    cache: "no-store",
  });

  const result: unknown = await response.json();
  const data = isRecord(result) ? result.data : undefined;
  if (
    !response.ok ||
    !isRecord(result) ||
    result.status !== true ||
    !isRecord(data) ||
    typeof data.authorization_url !== "string" ||
    typeof data.access_code !== "string" ||
    typeof data.reference !== "string"
  ) {
    const message = isRecord(result) && "message" in result
      ? String(result.message)
      : `Paystack API error (${response.status})`;
    throw new Error(message);
  }

  return {
    authorization_url: data.authorization_url,
    access_code: data.access_code,
    reference: data.reference,
  };
}
