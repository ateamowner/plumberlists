"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  formPropertyTypes,
  formServiceTypes,
  formTimings,
  site,
  type City,
  type Service,
} from "@/config/site";
import {
  formLeadAttrs,
  genericLeadParams,
} from "@/lib/tracking";

const fieldClassName =
  "h-11 w-full rounded-card border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm";

const FORM_STEPS = ["Contact", "Job", "Confirm"] as const;

type Draft = {
  name: string;
  phone: string;
  email: string;
  zip: string;
  service_type: string;
  timing: string;
  property_type: string;
  message: string;
  sms_consent: boolean;
  privacy_consent: boolean;
};

const drafts = new Map<string, Draft>();

function emptyDraft(service?: Service): Draft {
  return {
    name: "",
    phone: "",
    email: "",
    zip: "",
    service_type: service?.formValue ?? "plumbing",
    timing: service?.slug === "emergency-plumbing" ? "emergency" : "this_week",
    property_type: "",
    message: "",
    sms_consent: false,
    privacy_consent: false,
  };
}

function draftKey(city?: City, service?: Service) {
  return `${city?.slug ?? "home"}:${service?.slug ?? "none"}`;
}

function readDraft(key: string, service?: Service): Draft {
  const cached = drafts.get(key);
  if (cached) return cached;
  return emptyDraft(service);
}

function writeDraft(key: string, draft: Draft) {
  drafts.set(key, draft);
}

type QuoteFormProps = {
  city?: City;
  service?: Service;
  listingId?: string;
  compact?: boolean;
};

export function QuoteForm({ city, service, listingId, compact }: QuoteFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const lastKeyRef = useRef("");
  const key = draftKey(city, service);
  const [draft, setDraft] = useState<Draft>(() => readDraft(key, service));

  const contactDone = draft.phone.trim().length > 0;
  const jobDone =
    draft.zip.trim().length > 0 &&
    draft.service_type.trim().length > 0 &&
    draft.timing.trim().length > 0;
  const confirmDone =
    draft.email.trim().length > 0 && draft.sms_consent && draft.privacy_consent;
  const stepState = [contactDone, jobDone, confirmDone] as const;

  function update<K extends keyof Draft>(name: K, value: Draft[K]) {
    setDraft((prev) => {
      const next = { ...prev, [name]: value };
      writeDraft(key, next);
      return next;
    });
  }

  function onTextChange<K extends "name" | "phone" | "email" | "zip" | "message">(
    name: K,
    value: string
  ) {
    const lastKey = lastKeyRef.current;
    const clearing =
      value === "" &&
      draft[name] !== "" &&
      lastKey !== "Backspace" &&
      lastKey !== "Delete";
    if (clearing) {
      setDraft((current) => ({ ...current }));
      return;
    }
    update(name, value);
  }

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    setHidden(form, "page_url", window.location.href);
    setHidden(form, "gclid", params.get("gclid") ?? "");
    setHidden(form, "utm_source", params.get("utm_source") ?? "");
    setHidden(form, "utm_medium", params.get("utm_medium") ?? "");
    setHidden(form, "utm_campaign", params.get("utm_campaign") ?? "");
  }, []);

  return (
    <form
      ref={formRef}
      id="quote"
      action={site.formAction}
      method="POST"
      acceptCharset="UTF-8"
      autoComplete="off"
      {...formLeadAttrs(genericLeadParams(city?.slug ?? "none"))}
      onKeyDown={(event) => {
        lastKeyRef.current = event.key;
        if (event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        setDraft((current) => ({ ...current }));
      }}
      onFocusCapture={() => {
        window.setTimeout(() => {
          const form = formRef.current;
          if (!form) return;
          for (const name of ["name", "phone", "email", "zip"] as const) {
            const field = form.elements.namedItem(name);
            if (field instanceof HTMLInputElement && field.value) {
              update(name, field.value);
            }
          }
        }, 50);
      }}
      className="scroll-mt-24 rounded-card border border-border border-t-2 border-t-primary bg-card p-5 shadow-card sm:p-6"
    >
      <h2 className="font-heading text-[24px] sm:text-[26px]">
        Request a callback
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        No credit card, no obligation. We review every request and follow up,
        usually within one business day.
      </p>

      <ol
        aria-label="Form progress"
        className="mt-4 flex items-center justify-between gap-1"
      >
        {FORM_STEPS.map((step, index) => (
          <li
            key={step}
            className="flex min-w-0 flex-1 items-center gap-1.5"
          >
            <span
              className={`size-2.5 shrink-0 rounded-full ${
                stepState[index]
                  ? "bg-primary"
                  : "border border-border bg-background"
              }`}
              aria-hidden="true"
            />
            <span
              className={`truncate type-label font-medium ${
                stepState[index] ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {step}
            </span>
            {index < FORM_STEPS.length - 1 ? (
              <span
                aria-hidden="true"
                className="mx-1 hidden h-px flex-1 bg-border sm:block"
              />
            ) : null}
          </li>
        ))}
      </ol>

      <fieldset className="mt-4 min-w-0 border-0 p-0">
        <legend className="sr-only">Contact</legend>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={fieldClassName}
            value={draft.phone}
            onChange={(event) => onTextChange("phone", event.target.value)}
          />
        </Field>
      </fieldset>

      <fieldset className="mt-3 min-w-0 border-0 p-0">
        <legend className="sr-only">Job</legend>
        <div className="grid gap-3">
          <Field label="ZIP" htmlFor="zip">
            <input
              id="zip"
              name="zip"
              required
              inputMode="numeric"
              autoComplete="postal-code"
              className={fieldClassName}
              value={draft.zip}
              onChange={(event) => onTextChange("zip", event.target.value)}
            />
          </Field>
          <div>
            <p id="service_type_label" className="type-label mb-1.5 block font-medium">
              Service
            </p>
            <div
              role="radiogroup"
              aria-labelledby="service_type_label"
              className="flex flex-wrap gap-2"
            >
              {formServiceTypes.map((item) => {
                const selected = draft.service_type === item.value;
                return (
                  <label
                    key={item.value}
                    className={`inline-flex cursor-pointer items-center rounded-full border px-3 py-1.5 type-label font-medium transition-colors ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="service_type"
                      value={item.value}
                      required
                      className="sr-only"
                      checked={selected}
                      onChange={() => update("service_type", item.value)}
                    />
                    {item.label}
                  </label>
                );
              })}
            </div>
          </div>
          <Field label="Timing" htmlFor="timing">
            <select
              id="timing"
              name="timing"
              required
              className={fieldClassName}
              value={draft.timing}
              onChange={(event) => update("timing", event.target.value)}
            >
              {formTimings.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <details className="mt-4 rounded-card border border-border bg-muted/40 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium">
          More details
        </summary>
        <div className={`mt-3 grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
          <Field
            label="Name (optional)"
            htmlFor="name"
            className={compact ? "" : "sm:col-span-2"}
          >
            <input
              id="name"
              name="name"
              autoComplete="name"
              className={fieldClassName}
              value={draft.name}
              onChange={(event) => onTextChange("name", event.target.value)}
            />
          </Field>
          <Field
            label="Property type (optional)"
            htmlFor="property_type"
            className={compact ? "" : "sm:col-span-2"}
          >
            <select
              id="property_type"
              name="property_type"
              className={fieldClassName}
              value={draft.property_type}
              onChange={(event) => update("property_type", event.target.value)}
            >
              {formPropertyTypes.map((item) => (
                <option key={item.value || "empty"} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Message (optional)" htmlFor="message" className="mt-3">
          <textarea
            id="message"
            name="message"
            rows={4}
            className="min-h-24 w-full rounded-card border border-input bg-background px-3 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
            placeholder="What needs work, access notes, or a photo description."
            value={draft.message}
            onChange={(event) => onTextChange("message", event.target.value)}
          />
        </Field>
      </details>

      <fieldset className="mt-5 min-w-0 border-0 p-0">
        <legend className="sr-only">Confirm</legend>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClassName}
            value={draft.email}
            onChange={(event) => onTextChange("email", event.target.value)}
          />
        </Field>
        <div className="mt-4 space-y-3">
          <label className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground">
            <input
              type="checkbox"
              name="sms_consent"
              value="true"
              required
              className="mt-0.5 size-3.5 shrink-0 accent-primary"
              checked={draft.sms_consent}
              onChange={(event) => update("sms_consent", event.target.checked)}
            />
            <span>You may text me about this request at the number I provided.</span>
          </label>
          <label className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground">
            <input
              type="checkbox"
              name="privacy_consent"
              value="true"
              required
              className="mt-0.5 size-3.5 shrink-0 accent-primary"
              checked={draft.privacy_consent}
              onChange={(event) => update("privacy_consent", event.target.checked)}
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy/" className="underline underline-offset-2">
                privacy policy
              </Link>
              .
            </span>
          </label>
        </div>
      </fieldset>

      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <input type="hidden" name="_next" value={site.formRedirect} />
      <input type="hidden" name="_subject" value={`${site.name} quote request`} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="page_url" defaultValue="" />
      <input type="hidden" name="city" defaultValue={city?.name ?? ""} />
      <input type="hidden" name="city_slug" defaultValue={city?.slug ?? ""} />
      <input type="hidden" name="state_abbr" defaultValue={city?.stateAbbr ?? ""} />
      <input type="hidden" name="service" defaultValue={service?.slug ?? ""} />
      <input type="hidden" name="listing_id" defaultValue={listingId ?? ""} />
      <input type="hidden" name="source" defaultValue="plumberlists.com" />
      <input type="hidden" name="gclid" defaultValue="" />
      <input type="hidden" name="utm_source" defaultValue="" />
      <input type="hidden" name="utm_medium" defaultValue="" />
      <input type="hidden" name="utm_campaign" defaultValue="" />

      <button
        type="submit"
        className="type-button mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-accent-soft"
      >
        Send request
      </button>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        If the form cannot send, try again in a moment. No credit card.
      </p>
    </form>
  );
}

function setHidden(form: HTMLFormElement, name: string, value: string) {
  const field = form.elements.namedItem(name);
  if (field instanceof HTMLInputElement) field.value = value;
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="type-label mb-1.5 block font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
