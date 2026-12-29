"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  emptyBookingForm,
  hasErrors,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from "@/lib/validation";
import { serviceOptions, timeSlots } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const fieldBase =
  "w-full border-b border-line bg-transparent px-0 py-3 font-sans text-base font-light text-espresso placeholder:text-muted/70 focus:border-champagne-deep focus:outline-none transition-colors";
const labelBase = "block font-sans text-xs uppercase tracking-[0.24em] text-muted";

export function BookingForm() {
  const params = useSearchParams();
  const presetService = params.get("service") ?? "";

  // Pre-select a service group if the URL carried one (e.g. ?service=Hair).
  const matchedPreset =
    serviceOptions.find((o) => o.startsWith(`${presetService} ·`)) ?? "";

  const [values, setValues] = useState<BookingFormValues>({
    ...emptyBookingForm,
    service: matchedPreset,
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [touched, setTouched] = useState(false);

  // Don't allow dates in the past.
  const today = new Date().toISOString().split("T")[0];

  function update<K extends keyof BookingFormValues>(
    key: K,
    value: BookingFormValues[K],
  ) {
    setValues((v) => {
      const next = { ...v, [key]: value };
      if (touched) setErrors(validateBookingForm(next));
      return next;
    });
  }

  function buildMessage(v: BookingFormValues): string {
    return [
      `Hello ${site.name} — I'd like to request an appointment.`,
      "",
      `• Service: ${v.service}`,
      `• Name: ${v.name}`,
      `• Phone: ${v.phone}`,
      `• Preferred date: ${v.date}`,
      `• Preferred time: ${v.time}`,
      v.notes.trim() ? `• Notes: ${v.notes.trim()}` : null,
      "",
      "I understand this is a request, not a confirmed booking.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const found = validateBookingForm(values);
    setErrors(found);
    if (hasErrors(found)) {
      // Focus the first invalid field for keyboard users.
      const firstKey = Object.keys(found)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    const url = whatsappLink(buildMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-9">
      {/* Service */}
      <div>
        <label htmlFor="field-service" className={labelBase}>
          Service
        </label>
        <select
          id="field-service"
          value={values.service}
          onChange={(e) => update("service", e.target.value)}
          className={`${fieldBase} cursor-pointer appearance-none`}
          aria-invalid={!!errors.service}
        >
          <option value="" disabled>
            Select a service…
          </option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-2 font-sans text-xs text-champagne-deep">
            {errors.service}
          </p>
        )}
      </div>

      {/* Name */}
      <div>
        <label htmlFor="field-name" className={labelBase}>
          Your name
        </label>
        <input
          id="field-name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          placeholder="e.g. Alex Marin"
          className={fieldBase}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="mt-2 font-sans text-xs text-champagne-deep">
            {errors.name}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="field-phone" className={labelBase}>
          Phone number
        </label>
        <input
          id="field-phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="e.g. +44 7700 900000"
          className={fieldBase}
          aria-invalid={!!errors.phone}
        />
        {errors.phone && (
          <p className="mt-2 font-sans text-xs text-champagne-deep">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Date + time */}
      <div className="grid gap-9 sm:grid-cols-2">
        <div>
          <label htmlFor="field-date" className={labelBase}>
            Preferred date
          </label>
          <input
            id="field-date"
            type="date"
            min={today}
            value={values.date}
            onChange={(e) => update("date", e.target.value)}
            className={`${fieldBase} cursor-pointer`}
            aria-invalid={!!errors.date}
          />
          {errors.date && (
            <p className="mt-2 font-sans text-xs text-champagne-deep">
              {errors.date}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="field-time" className={labelBase}>
            Preferred time
          </label>
          <select
            id="field-time"
            value={values.time}
            onChange={(e) => update("time", e.target.value)}
            className={`${fieldBase} cursor-pointer appearance-none`}
            aria-invalid={!!errors.time}
          >
            <option value="" disabled>
              Select a time…
            </option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="mt-2 font-sans text-xs text-champagne-deep">
              {errors.time}
            </p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="field-notes" className={labelBase}>
          Anything else? <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id="field-notes"
          rows={3}
          value={values.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="A stylist preference, the look you're after, accessibility needs…"
          className={`${fieldBase} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group/btn relative inline-flex items-center justify-center overflow-hidden bg-espresso px-9 py-4 font-sans text-xs uppercase tracking-[0.28em] text-ivory transition-colors duration-500 hover:text-espresso"
      >
        <span className="absolute inset-0 translate-y-full bg-champagne transition-transform duration-500 group-hover/btn:translate-y-0" />
        <span className="relative z-10">Send request via WhatsApp</span>
      </button>

      <p className="font-sans text-xs font-light leading-relaxed text-muted">
        This opens WhatsApp with your details pre-filled so you can send them to
        us. It is a <strong className="font-medium text-espresso-soft">request</strong>,
        not a confirmed booking — we&apos;ll reply personally to confirm your
        time. Demo number only.
      </p>
    </form>
  );
}
