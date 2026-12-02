"use client";

import { useActionState, useId } from "react";
import { useFormStatus } from "react-dom";
import { subscribeNewsletter } from "@/lib/actions";
import { IDLE } from "@/lib/formSpecs";

function Go({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary nl-go" disabled={pending} aria-disabled={pending}>
      {pending ? "Sending…" : label} <span className="arr" aria-hidden="true">→</span>
    </button>
  );
}

/**
 * Email sign-up (docs/reference-notes.md sections 3.1 and 6). Posts to a server action that validates,
 * rate-limits and, only when Zoho Campaigns keys are set, subscribes the address. Otherwise it says
 * plainly that sign-up is not yet connected.
 */
export function NewsletterForm({ variant = "band" }: { variant?: "band" | "compact" }) {
  const [state, action] = useActionState(subscribeNewsletter, IDLE);
  const id = useId();
  const err = state.errors?.email;
  if (state.status === "sent")
    return (
      <p className="nl-done" role="status">
        Thank you. Please check your inbox to confirm your subscription.
      </p>
    );
  return (
    <form action={action} className={"nl nl--" + variant} noValidate>
      <label htmlFor={id} className={variant === "compact" ? "nl-label" : "sr-only"}>
        Work email
      </label>
      <div className="nl-row">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          placeholder="name@company.com"
          defaultValue={state.values?.email}
          aria-invalid={err ? true : undefined}
          aria-describedby={id + "-msg"}
          className="nl-input"
        />
        <div className="hp" aria-hidden="true">
          <label htmlFor={id + "-w"}>Leave this field empty</label>
          <input id={id + "-w"} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <Go label="Subscribe" />
      </div>
      <p id={id + "-msg"} className={"nl-msg" + (err || state.status === "error" ? " nl-msg--err" : "")} role="status">
        {err ?? state.message ?? "Occasional insights on architecture and delivery. Unsubscribe at any time."}
      </p>
    </form>
  );
}
