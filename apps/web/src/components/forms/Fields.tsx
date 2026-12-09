"use client";

import Script from "next/script";
import { useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { SITE } from "@/config/site";
import type { FormState } from "@/lib/formSpecs";

/**
 * Accessible form parts shared by every site form. Each field has a visible label, marks optional fields
 * in words, links its hint and error with aria-describedby, and sets aria-invalid. After a failed submit
 * the error summary takes focus and links to each field (GOV.UK pattern). Values come back from the
 * server action, so nothing typed is lost on an error.
 */

type FieldProps = {
  form: string;
  name: string;
  label: string;
  state: FormState;
  required?: boolean;
  type?: "text" | "email" | "url" | "date" | "number";
  as?: "input" | "select" | "textarea";
  options?: readonly string[];
  hint?: string;
  autoComplete?: string;
  rows?: number;
  wide?: boolean;
  min?: number;
  max?: number;
  defaultValue?: string;
};

export function Field(p: FieldProps) {
  const id = `${p.form}-${p.name}`;
  const error = p.state.errors?.[p.name];
  const value = p.state.values?.[p.name] ?? p.defaultValue ?? "";
  const describedBy = [p.hint ? id + "-hint" : "", error ? id + "-err" : ""].filter(Boolean).join(" ");
  const common = {
    id,
    name: p.name,
    required: p.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    defaultValue: value,
  };
  return (
    <div className={"field" + (p.wide ? " field-wide" : "")} data-invalid={error ? "" : undefined}>
      <label htmlFor={id}>
        {p.label}
        {!p.required && <span className="field-opt"> (optional)</span>}
      </label>
      {p.hint && (
        <p id={id + "-hint"} className="field-hint">
          {p.hint}
        </p>
      )}
      {error && (
        <p id={id + "-err"} className="field-err">
          <span className="sr-only">Error: </span>
          {error}
        </p>
      )}
      {/* Keyed on the returned value so a server round-trip restores what was typed. */}
      {p.as === "select" ? (
        <select key={value} {...common}>
          <option value="" disabled>
            Select
          </option>
          {p.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : p.as === "textarea" ? (
        <textarea key={value} rows={p.rows ?? 5} {...common} />
      ) : (
        <input
          key={value}
          type={p.type ?? "text"}
          autoComplete={p.autoComplete}
          min={p.min}
          max={p.max}
          {...common}
        />
      )}
    </div>
  );
}

/** Hidden from people (off-screen, skipped by keyboard and screen readers); bots fill it. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Cloudflare Turnstile, rendered only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set (with the server secret). */
export function Turnstile() {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!key) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      <div className="cf-turnstile field-wide" data-sitekey={key} data-theme="light" />
    </>
  );
}

export function Submit({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary btn-glow" disabled={pending}>
      {pending ? "Sending…" : children}
      {!pending && (
        <span className="arr" aria-hidden="true">
          →
        </span>
      )}
    </button>
  );
}

/** Error summary and delivery messages. Takes focus after each submit so the result is announced. */
export function FormStatus({
  form,
  state,
  labels,
}: {
  form: string;
  state: FormState;
  labels: Record<string, string>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status !== "idle") ref.current?.focus();
  }, [state]);
  if (state.status === "idle" || state.status === "sent") return null;
  const errs = Object.entries(state.errors ?? {});
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role={state.status === "not-connected" ? "status" : "alert"}
      className={"form-status form-status--" + state.status}
    >
      <p className="form-status-title">
        {state.status === "invalid"
          ? "There is a problem with the form"
          : state.status === "not-connected"
            ? "Not yet connected: nothing was sent"
            : "The message was not sent"}
      </p>
      {state.message && <p>{state.message}</p>}
      {errs.length > 0 && (
        <ul>
          {errs.map(([k, msg]) => (
            <li key={k}>
              <a href={`#${form}-${k}`}>
                {labels[k] ? labels[k] + ": " : ""}
                {msg}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Shown in place of the form once the submission is delivered or saved. */
export function Sent({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="form-sent">
      <span className="commit-tick" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path
            d="M3 8.5l3 3 7-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div>{children}</div>
    </div>
  );
}

/** Contact and hire result: says only what happened (saved, reached the team, or both) and the reference. */
export function EnquirySent({ state, what }: { state: FormState; what: string }) {
  const title =
    state.outcome === "delivered"
      ? `Thank you. Your ${what} has reached our team.`
      : state.outcome === "saved"
        ? `Thank you. Your ${what} has been saved.`
        : `Thank you. Your ${what} has been received.`;
  return (
    <Sent>
      <p className="form-sent-title">{title}</p>
      <p>
        Your reference is <strong>{state.enquiryId}</strong>. We aim to reply within one business
        day.
        {state.outcome !== "complete" && (
          <>
            {" "}
            If you have not heard from us by then, email{" "}
            <a className="link" href={`mailto:${SITE.emails.general}`}>
              {SITE.emails.general}
            </a>{" "}
            and quote your reference.
          </>
        )}
      </p>
    </Sent>
  );
}

/** One key per form visit, sent with every submit, so a double submit or a retry is stored only once. */
export function useIdempotent(action: (data: FormData) => void) {
  const key = useRef<string | null>(null);
  return (data: FormData) => {
    key.current ??= crypto.randomUUID();
    data.set("idem", key.current);
    action(data);
  };
}

export const labelsOf = (spec: Record<string, { label: string }>) =>
  Object.fromEntries(Object.entries(spec).map(([k, v]) => [k, v.label]));
