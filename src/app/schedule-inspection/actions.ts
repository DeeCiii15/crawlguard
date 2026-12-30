"use server";

import { SERVICES } from "@/content/services";

export type InquiryState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "phone" | "email", string>>;
  /** Echoed back so the form can restore what the visitor typed after a failed submit. */
  values?: Record<"name" | "phone" | "email" | "town" | "service" | "message", string>;
};

const clean = (v: FormDataEntryValue | null, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/**
 * Receives inspection requests.
 *
 * DELIVERY: set INQUIRY_WEBHOOK_URL (Formspree, Make, Zapier, a CRM webhook, etc.) so requests
 * reach the client. Without it, submissions are NOT delivered and the form tells the user so
 * instead of pretending it worked.
 */
export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  // Honeypot: real users never fill this in.
  if (clean(formData.get("company"))) {
    return { ok: true, message: "Thanks! We'll be in touch shortly." };
  }

  const name = clean(formData.get("name"), 120);
  const phone = clean(formData.get("phone"), 40);
  const email = clean(formData.get("email"), 200);
  const town = clean(formData.get("town"), 120);
  const serviceSlug = clean(formData.get("service"), 80);
  const message = clean(formData.get("message"));

  const values = { name, phone, email, town, service: serviceSlug, message };

  const errors: NonNullable<InquiryState["errors"]> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a valid phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  if (Object.keys(errors).length) {
    return { ok: false, message: "Please fix the highlighted fields.", errors, values };
  }

  const service = SERVICES.find((s) => s.slug === serviceSlug)?.name ?? "Not sure / general inspection";
  const payload = { name, phone, email, town, service, message, submittedAt: new Date().toISOString() };

  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) {
    console.warn("[inquiry] INQUIRY_WEBHOOK_URL is not set; submission was NOT delivered:", payload);
    return {
      ok: false,
      message:
        "Online requests aren't connected yet. Please call us directly and we'll get you scheduled.",
      values,
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { ok: true, message: "Thanks! We'll be in touch shortly to schedule your inspection." };
  } catch (err) {
    console.error("[inquiry] delivery failed", err);
    return {
      ok: false,
      message: "Something went wrong sending your request. Please call us and we'll take care of you.",
      values,
    };
  }
}
