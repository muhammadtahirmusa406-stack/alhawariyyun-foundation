import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { donationSchema } from "@/lib/validation";

const PAYSTACK_API_BASE = "https://api.paystack.co";
const PAYSTACK_TIMEOUT_MS = 15_000;
const REFERENCE_PATTERN = /^[A-Za-z0-9._-]{1,100}$/;

interface PaystackInitializeResponse {
  authorization_url: string;
  access_code: string;
  reference: string;
}

export interface PaystackVerificationResult {
  status: string;
  reference: string;
  amount: number;
  currency: string;
  paidAt: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getSecretKey(): string {
  const secretKey = process.env.PAYSTACK_SECRET_KEY?.trim();
  if (!secretKey) {
    throw new Error("Missing PAYSTACK_SECRET_KEY in environment variables.");
  }
  return secretKey;
}

function validateCallbackUrl(callbackUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(callbackUrl);
  } catch {
    throw new Error("Invalid Paystack callback URL.");
  }

  const isLocalDev =
    process.env.NODE_ENV !== "production" &&
    (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

  if (parsed.protocol !== "https:" && !(isLocalDev && parsed.protocol === "http:")) {
    throw new Error("Paystack callback URL must use HTTPS.");
  }

  return parsed.toString();
}

function validateReference(reference: string): string {
  const trimmed = reference.trim();
  if (!REFERENCE_PATTERN.test(trimmed)) {
    throw new Error("Invalid Paystack transaction reference.");
  }
  return trimmed;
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
  const reference = validateReference(input.reference);
  const callbackUrl = validateCallbackUrl(input.callbackUrl);
  const secretKey = getSecretKey();

  const response = await fetch(`${PAYSTACK_API_BASE}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: donation.email,
      amount: Math.round(donation.amount * 100),
      currency: donation.currency,
      reference,
      callback_url: callbackUrl,
      metadata: { purpose: "foundation_donation" },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(PAYSTACK_TIMEOUT_MS),
  });

  const result: unknown = await response.json().catch(() => null);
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
    const message =
      isRecord(result) && typeof result.message === "string"
        ? result.message
        : `Paystack API error (${response.status})`;
    throw new Error(message);
  }

  return {
    authorization_url: data.authorization_url,
    access_code: data.access_code,
    reference: data.reference,
  };
}

export async function verifyFoundationDonation(
  reference: string,
): Promise<PaystackVerificationResult> {
  const validReference = validateReference(reference);
  const secretKey = getSecretKey();

  const response = await fetch(
    `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(validReference)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(PAYSTACK_TIMEOUT_MS),
    },
  );

  const result: unknown = await response.json().catch(() => null);
  const data = isRecord(result) ? result.data : undefined;
  if (
    !response.ok ||
    !isRecord(result) ||
    result.status !== true ||
    !isRecord(data) ||
    typeof data.status !== "string" ||
    typeof data.reference !== "string" ||
    typeof data.amount !== "number" ||
    typeof data.currency !== "string"
  ) {
    const message =
      isRecord(result) && typeof result.message === "string"
        ? result.message
        : `Paystack verification error (${response.status})`;
    throw new Error(message);
  }

  return {
    status: data.status,
    reference: data.reference,
    amount: data.amount / 100,
    currency: data.currency,
    paidAt: typeof data.paid_at === "string" ? data.paid_at : null,
  };
}

export function verifyPaystackWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
): boolean {
  if (!signatureHeader) return false;
  const secretKey = getSecretKey();
  const expected = createHmac("sha512", secretKey).update(rawBody).digest("hex");

  const expectedBuffer = Buffer.from(expected, "utf8");
  const receivedBuffer = Buffer.from(signatureHeader.trim().toLowerCase(), "utf8");

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, receivedBuffer);
}
