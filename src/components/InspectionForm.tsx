"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/app/schedule-inspection/actions";
import { MARKETS } from "@/content/markets";
import { HUBS, servicesIn } from "@/content/categories";

const initial: InquiryState = { ok: false, message: "" };

const field =
  "mt-1 w-full rounded-lg border border-brand-100 bg-white px-3.5 py-2.5 text-brand-900 outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100";

export function InspectionForm() {
  const [state, action, pending] = useActionState(submitInquiry, initial);

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl border border-brand-100 bg-brand-50 p-8 text-center">
        <p className="text-xl font-bold text-brand-900">Request received</p>
        <p className="mt-2 text-brand-800">{state.message}</p>
      </div>
    );
  }

  const towns = Array.from(new Set(MARKETS.flatMap((m) => m.towns)));

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm md:p-8" noValidate>
      {state.message && !state.ok && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-brand-900">
          Name *
          <input name="name" autoComplete="name" required defaultValue={state.values?.name} className={field} aria-invalid={!!state.errors?.name} />
          {state.errors?.name && <span className="mt-1 block text-xs text-red-700">{state.errors.name}</span>}
        </label>
        <label className="block text-sm font-medium text-brand-900">
          Phone *
          <input name="phone" type="tel" autoComplete="tel" required defaultValue={state.values?.phone} className={field} aria-invalid={!!state.errors?.phone} />
          {state.errors?.phone && <span className="mt-1 block text-xs text-red-700">{state.errors.phone}</span>}
        </label>
        <label className="block text-sm font-medium text-brand-900">
          Email
          <input name="email" type="email" autoComplete="email" defaultValue={state.values?.email} className={field} aria-invalid={!!state.errors?.email} />
          {state.errors?.email && <span className="mt-1 block text-xs text-red-700">{state.errors.email}</span>}
        </label>
        <label className="block text-sm font-medium text-brand-900">
          Town
          <input name="town" list="towns" defaultValue={state.values?.town} placeholder="e.g. Florence" className={field} />
          <datalist id="towns">
            {towns.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </label>
      </div>

      <label className="block text-sm font-medium text-brand-900">
        What do you need help with?
        <select name="service" defaultValue={state.values?.service ?? ""} className={field}>
          <option value="">Not sure / general inspection</option>
          {HUBS.map((hub) => (
            <optgroup key={hub.id} label={hub.label}>
              {servicesIn(hub).map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-brand-900">
        Tell us what you&apos;re seeing
        <textarea name="message" rows={4} defaultValue={state.values?.message} className={field} placeholder="Musty smell, sagging floor, water after rain..." />
      </label>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-signal px-6 py-3.5 font-semibold text-white transition hover:bg-signal-dark disabled:opacity-60"
      >
        {pending ? "Sending..." : "Request an Inspection"}
      </button>
    </form>
  );
}
