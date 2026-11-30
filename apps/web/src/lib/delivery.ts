/**
 * Server-only form delivery. Imported by lib/actions.ts and nothing else.
 *
 * - Email goes through Resend's HTTP API, and only when RESEND_API_KEY is set (D15).
 * - Cloudflare Turnstile runs only when BOTH NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are set.
 * Without a key the form still validates, then reports that delivery is not yet connected. It never
 * pretends a message was sent.
 */

export type Delivery = { ok: true } | { ok: false; reason: "not-connected" | "failed" };

export const turnstileEnabled = () =>
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);

export async function verifyTurnstile(token: string): Promise<boolean> {
  if (!turnstileEnabled()) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY ?? "", response: token }),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function sendEmail(input: {
  subject: string;
  replyTo: string;
  fields: [label: string, value: string][];
  to?: string;
}): Promise<Delivery> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, reason: "not-connected" };
  const text = input.fields.map(([k, v]) => `${k}:\n${v || "(not provided)"}`).join("\n\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.FORMS_FROM_EMAIL ?? "INX website <forms@ideanestx.com>",
        to: [input.to ?? process.env.FORMS_TO_EMAIL ?? "contact@ideanestx.com"],
        reply_to: input.replyTo,
        subject: input.subject,
        text,
      }),
      cache: "no-store",
    });
    return res.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
