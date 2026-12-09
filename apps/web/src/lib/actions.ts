"use server";

import { SITE } from "@/config/site";
import { headers } from "next/headers";
import { type Attachment, diag, sendEmail, verifyTurnstile } from "./delivery";
import { type EnquiryInput, idempotencyKey } from "./enquiryCore";
import { receiveEnquiry } from "./enquiries";
import { CAREERS_SPEC, CONTACT_SPEC, HIRE_SPEC, type FormState } from "./formSpecs";
import { subscribe } from "./newsletter";
import { rateLimit } from "./rateLimit";
import { checkCv } from "./upload";
import { isEmail, validate, type Spec } from "./validate";

/**
 * Server actions for the site forms. Each one: rate-limits per client, checks the honeypot, validates on
 * the server (lib/validate.ts strips control characters and caps lengths), checks Turnstile when
 * configured, then delivers. Contact and hire enquiries go through lib/enquiries.ts (database, Zoho Sheet,
 * email) and report only what actually happened; careers applications are emailed through Resend, and
 * without Resend report "not-connected" with the values intact. Never a fake success. Next.js also rejects server-action posts
 * whose Origin does not match the host (CSRF protection).
 */

const SLOW_DOWN: FormState = {
  status: "error",
  message: "Too many submissions from your connection. Please wait a few minutes and try again.",
};
const BLOCKED: FormState = { status: "error", message: "The submission could not be processed." };

type Checked =
  { values: Record<string, string>; files?: Attachment[]; ref?: string } | { fail: FormState };

/** Rate limit, honeypot, validation and Turnstile: everything before delivery. */
async function check(
  data: FormData,
  spec: Spec,
  scope: string,
  attach?: (values: Record<string, string>) => Promise<{ error?: string; files?: Attachment[] }>,
): Promise<Checked> {
  // Diagnostics for the contact form only. ref ties its diag lines together; vercelId matches Vercel's
  // request logs. Other forms get no ref, so diag() logs nothing for them.
  const ref = scope === "contact" ? crypto.randomUUID().slice(0, 8) : undefined;
  if (ref) diag(ref, "form.start", { vercelId: (await headers()).get("x-vercel-id") });
  if (!(await rateLimit("form:" + scope, 5, 10 * 60 * 1000))) {
    diag(ref, "form.rateLimited");
    return { fail: SLOW_DOWN };
  }
  // Honeypot: real visitors never see or fill this field.
  const trap = data.get("website");
  if (typeof trap === "string" && trap.length > 0) {
    diag(ref, "form.honeypot");
    return { fail: BLOCKED };
  }

  const { values, errors } = validate(data, spec);
  const extra = attach ? await attach(values) : {};
  if (extra.error) errors.cvFile = extra.error;
  if (Object.keys(errors).length > 0) {
    diag(ref, "form.invalid", { fields: Object.keys(errors) });
    return {
      fail: {
        status: "invalid",
        message: "Please correct the highlighted fields.",
        errors,
        values,
      },
    };
  }
  const token = data.get("cf-turnstile-response");
  if (!(await verifyTurnstile(typeof token === "string" ? token : "", ref))) {
    return {
      fail: {
        status: "error",
        message: "The spam check could not be completed. Please try again.",
        values,
      },
    };
  }
  return { values, files: extra.files, ref };
}

async function handle(
  data: FormData,
  spec: Spec,
  scope: string,
  subject: (v: Record<string, string>) => string,
  attach?: (values: Record<string, string>) => Promise<{ error?: string; files?: Attachment[] }>,
): Promise<FormState> {
  const c = await check(data, spec, scope, attach);
  if ("fail" in c) return c.fail;
  const { values, ref } = c;
  const result = await sendEmail(
    {
      subject: subject(values),
      replyTo: values.email,
      fields: Object.entries(spec).map(([k, rule]) => [rule.label, values[k] ?? ""]),
      attachments: c.files,
    },
    ref,
  );
  diag(ref, "form.done", { ok: result.ok, reason: result.ok ? null : result.reason });
  if (result.ok) return { status: "sent" };
  if (result.reason === "not-connected") {
    return {
      status: "not-connected",
      message: `Your details are complete, but online delivery is not available right now, so nothing has been sent. Please email ${SITE.emails.general} instead.`,
      values,
    };
  }
  return {
    status: "error",
    message: `The message could not be sent. Please try again, or email ${SITE.emails.general}.`,
    values,
  };
}

/** The page the form was sent from (Referer path only), for the team register. */
async function sourcePage(fallback: string) {
  try {
    const path = new URL((await headers()).get("referer") ?? "").pathname;
    return /^\/[a-z0-9/-]{0,120}$/.test(path) ? path : fallback;
  } catch {
    return fallback;
  }
}

async function enquire(
  data: FormData,
  spec: Spec,
  form: EnquiryInput["form"],
  fallbackPage: string,
  toInput: (v: Record<string, string>) => Omit<EnquiryInput, "form" | "sourcePage">,
): Promise<FormState> {
  const c = await check(data, spec, form);
  if ("fail" in c) return c.fail;
  const input = { form, sourcePage: await sourcePage(fallbackPage), ...toInput(c.values) };
  const r = await receiveEnquiry(input, idempotencyKey(data.get("idem")));
  diag(c.ref, "form.done", { ok: !!r, outcome: r?.outcome ?? null });
  if (r) return { status: "sent", enquiryId: r.id, outcome: r.outcome };
  return {
    status: "error",
    message: `The enquiry could not be sent. Please try again, or email ${SITE.emails.general}.`,
    values: c.values,
  };
}

export async function submitContact(_: FormState, data: FormData): Promise<FormState> {
  return enquire(data, CONTACT_SPEC, "contact", "/contact", (v) => ({
    enquiryType: v.enquiryType as EnquiryInput["enquiryType"],
    name: v.name,
    company: v.company,
    email: v.email,
    serviceOrRole: v.service,
    budget: v.budget,
    timeline: v.timeline,
    message: v.message,
    details: {},
  }));
}

export async function submitHire(_: FormState, data: FormData): Promise<FormState> {
  return enquire(data, HIRE_SPEC, "hire", "/services/staff-augmentation", (v) => ({
    enquiryType: "Hire engineers",
    name: v.name,
    company: v.company,
    email: v.email,
    serviceOrRole: `${v.headcount} × ${v.role} (${v.seniority})`,
    budget: "",
    timeline: `Start ${v.start}, ${v.duration}`,
    message: v.notes,
    details: {
      Role: v.role,
      Seniority: v.seniority,
      "Number of engineers": v.headcount,
      "Start date": v.start,
      Duration: v.duration,
      "Engagement model": v.model,
      "Timezone overlap": v.timezone,
    },
  }));
}

export async function submitApplication(_: FormState, data: FormData): Promise<FormState> {
  return handle(
    data,
    CAREERS_SPEC,
    "apply",
    (v) => `Careers: ${v.position || v.interest} from ${v.name}`,
    async () => {
      const file = data.get("cvFile");
      if (!(file instanceof File) || file.size === 0) return {};
      const check = await checkCv(file);
      return check.ok ? { files: [check.attachment] } : { error: check.error };
    },
  );
}

export async function subscribeNewsletter(_: FormState, data: FormData): Promise<FormState> {
  if (!(await rateLimit("newsletter", 5, 10 * 60 * 1000))) return SLOW_DOWN;
  const trap = data.get("website");
  if (typeof trap === "string" && trap.length > 0) return BLOCKED;
  const raw = data.get("email");
  const email = typeof raw === "string" ? raw.trim().slice(0, 200) : "";
  if (!isEmail(email)) {
    return {
      status: "invalid",
      errors: { email: "Enter an email address in the format name@company.com." },
      values: { email },
    };
  }
  const r = await subscribe(email);
  if (r === "ok") return { status: "sent" };
  if (r === "not-connected")
    return {
      status: "not-connected",
      message: "Newsletter sign-up is not available right now, so your address was not saved.",
      values: { email },
    };
  return { status: "error", message: "Sign-up failed. Please try again later.", values: { email } };
}
