"use server";

import { SITE } from "@/config/site";
import { sendEmail, verifyTurnstile } from "./delivery";
import { CAREERS_SPEC, CONTACT_SPEC, HIRE_SPEC, type FormState } from "./formSpecs";
import { validate, type Spec } from "./validate";

/**
 * Server actions for the three site forms. Each one validates on the server first, checks the honeypot
 * and (when configured) Turnstile, then sends through Resend. If Resend is not configured, the action
 * reports "not-connected" with the details intact so the visitor can email instead. Never a fake success.
 */

async function handle(
  data: FormData,
  spec: Spec,
  subject: (v: Record<string, string>) => string,
): Promise<FormState> {
  // Honeypot: real visitors never see or fill this field.
  const trap = data.get("website");
  if (typeof trap === "string" && trap.length > 0) {
    return { status: "error", message: "The submission could not be processed." };
  }
  const { values, errors } = validate(data, spec);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", message: "Please correct the highlighted fields.", errors, values };
  }
  const token = data.get("cf-turnstile-response");
  if (!(await verifyTurnstile(typeof token === "string" ? token : ""))) {
    return {
      status: "error",
      message: "The spam check could not be completed. Please try again.",
      values,
    };
  }
  const result = await sendEmail({
    subject: subject(values),
    replyTo: values.email,
    fields: Object.entries(spec).map(([k, rule]) => [rule.label, values[k] ?? ""]),
  });
  if (result.ok) return { status: "sent" };
  if (result.reason === "not-connected") {
    return {
      status: "not-connected",
      message: `Your details are complete, but online delivery is not yet connected on this preview, so nothing has been sent. Please email ${SITE.emails.general} instead.`,
      values,
    };
  }
  return {
    status: "error",
    message: `The message could not be sent. Please try again, or email ${SITE.emails.general}.`,
    values,
  };
}

export async function submitContact(_: FormState, data: FormData): Promise<FormState> {
  return handle(data, CONTACT_SPEC, (v) => `New enquiry: ${v.service} from ${v.company || v.name}`);
}

export async function submitHire(_: FormState, data: FormData): Promise<FormState> {
  return handle(
    data,
    HIRE_SPEC,
    (v) => `Hire engineers: ${v.headcount} × ${v.role} (${v.seniority}) for ${v.company}`,
  );
}

export async function submitApplication(_: FormState, data: FormData): Promise<FormState> {
  return handle(data, CAREERS_SPEC, (v) => `Careers: ${v.interest} from ${v.name}`);
}
