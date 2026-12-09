import "server-only";

/**
 * Server-only form delivery. Imported by lib/actions.ts and nothing else.
 *
 * - Email goes through Resend's HTTP API, and only when RESEND_API_KEY is set (D15). Bodies are plain
 *   text, so visitor input is never interpreted as HTML.
 * - Cloudflare Turnstile runs only when BOTH NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are set.
 * Without a key the form still validates, then reports that delivery is not yet connected. It never
 * pretends a message was sent.
 */

export type Delivery =
  { ok: true; id?: string } | { ok: false; reason: "not-connected" | "failed" };
export type Attachment = { filename: string; content: string };

export const turnstileEnabled = () =>
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);

/**
 * Diagnostic log line (contact form only: callers pass a ref only for that form; no ref, no log).
 * Fields are booleans, numbers or allowlisted codes. Never secrets, tokens, enquiry content or IPs.
 */
export const diag = (ref: string | undefined, step: string, info: Record<string, unknown> = {}) => {
  if (ref) console.info(JSON.stringify({ tag: "forms-diag", ref, step, ...info }));
};

/** Returns `v` if it is in the allowlist, else "other": provider text is never logged as-is. */
const allow = (v: unknown, list: readonly string[]) =>
  typeof v === "string" && list.includes(v) ? v : v == null ? null : "other";

// Documented Resend error names: https://resend.com/docs/api-reference/errors
const RESEND_ERRORS = [
  "missing_api_key",
  "invalid_api_key",
  "restricted_api_key",
  "invalid_from_address",
  "invalid_access",
  "validation_error",
  "invalid_idempotent_request",
  "concurrent_idempotent_requests",
  "missing_required_field",
  "invalid_parameter",
  "invalid_attachment",
  "invalid_region",
  "not_found",
  "method_not_allowed",
  "rate_limit_exceeded",
  "daily_quota_exceeded",
  "monthly_quota_exceeded",
  "security_error",
  "invalid_idempotency_key",
  "concurrent_idempotent_requests",
  "application_error",
  "internal_server_error",
] as const;
// Documented Siteverify error codes.
const TURNSTILE_ERRORS = [
  "missing-input-secret",
  "invalid-input-secret",
  "missing-input-response",
  "invalid-input-response",
  "bad-request",
  "timeout-or-duplicate",
  "internal-error",
] as const;
// Error classes and Node/undici network codes that can surface from fetch.
const THROWN = ["TypeError", "AbortError", "TimeoutError", "SyntaxError", "Error"] as const;
const NET_CODES = [
  "ENOTFOUND",
  "ECONNREFUSED",
  "ECONNRESET",
  "ETIMEDOUT",
  "EAI_AGAIN",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_SOCKET",
  "CERT_HAS_EXPIRED",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
] as const;

/** Shape of a secret without its value: present, length, prefix match, stray whitespace or quotes. */
const keyShape = (v: string | undefined, prefix: string) => ({
  present: Boolean(v),
  length: v?.length ?? 0,
  prefixOk: v?.startsWith(prefix) ?? false,
  edgeWhitespace: v ? v !== v.trim() : false,
  innerWhitespace: v ? /\s/.test(v.trim()) : false,
  quoted: v ? /^["']|["']$/.test(v) : false,
  charsetOk: v ? new RegExp(`^${prefix}[A-Za-z0-9_-]+$`).test(v) : false,
});

/** A thrown fetch error as allowlisted categories. The message is never read into the log: undici
 * echoes the offending header value, which would expose the key. */
const thrown = (e: unknown) => {
  const err = e as Error & { cause?: { code?: string } };
  return {
    error: allow(err?.name, THROWN),
    invalidHeader: /header/i.test(String(err?.message)),
    causeCode: allow(err?.cause?.code, NET_CODES),
  };
};

export async function verifyTurnstile(token: string, ref?: string): Promise<boolean> {
  if (!turnstileEnabled()) {
    diag(ref, "turnstile.skipped");
    return true;
  }
  if (!token || token.length > 2048) {
    diag(ref, "turnstile.badToken", { tokenPresent: Boolean(token) });
    return false;
  }
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY ?? "",
        response: token,
      }),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    diag(ref, "turnstile.siteverify", {
      httpStatus: res.status,
      success: data.success === true,
      errorCodes: (data["error-codes"] ?? []).map((c) => allow(c, TURNSTILE_ERRORS)),
    });
    return data.success === true;
  } catch (e) {
    diag(ref, "turnstile.threw", thrown(e));
    return false;
  }
}

/** One line, no control characters, capped: visitor text never shapes the email headers. */
const oneLine = (s: string, max = 200) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").slice(0, max);

export async function sendEmail(
  input: {
    subject: string;
    replyTo: string;
    fields: [label: string, value: string][];
    to?: string;
    attachments?: Attachment[];
    /** Plain-text body; defaults to the fields as "Label:\nValue" blocks. */
    text?: string;
    /** Resend Idempotency-Key: a retry with the same key never sends a second email. */
    idempotencyKey?: string;
  },
  ref?: string,
): Promise<Delivery> {
  const key = process.env.RESEND_API_KEY;
  diag(ref, "resend.key", {
    ...keyShape(key, "re_"),
    fromOverride: Boolean(process.env.FORMS_FROM_EMAIL),
    toOverride: Boolean(process.env.FORMS_TO_EMAIL),
    vercelEnv: process.env.VERCEL_ENV ?? null,
  });
  if (!key) return { ok: false, reason: "not-connected" };
  const text =
    input.text ?? input.fields.map(([k, v]) => `${k}:\n${v || "(not provided)"}`).join("\n\n");
  try {
    diag(ref, "resend.request", { attachments: input.attachments?.length ?? 0 });
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        ...(input.idempotencyKey ? { "Idempotency-Key": input.idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: process.env.FORMS_FROM_EMAIL ?? "INX website <forms@ideanestx.com>",
        to: [input.to ?? process.env.FORMS_TO_EMAIL ?? "contact@ideanestx.com"],
        reply_to: oneLine(input.replyTo, 200),
        subject: oneLine(input.subject),
        text,
        ...(input.attachments?.length ? { attachments: input.attachments } : {}),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    // The raw Resend message is never logged: only the email id and an allowlisted error name.
    const body = (await res.json().catch(() => ({}))) as { id?: unknown; name?: unknown };
    const id = typeof body.id === "string" && /^[0-9a-f-]{36}$/i.test(body.id) ? body.id : null;
    if (ref) {
      diag(ref, "resend.response", {
        httpStatus: res.status,
        ok: res.ok,
        emailId: res.ok ? id : null,
        errorName: res.ok ? null : allow(body.name, RESEND_ERRORS),
      });
    }
    // 409 invalid_idempotent_request: this key already sent an email (a retry whose body changed), so it is
    // delivered. A concurrent-request 409 stays a failure and is retried.
    const already =
      input.idempotencyKey && res.status === 409 && body.name === "invalid_idempotent_request";
    return res.ok || already ? { ok: true, id: id ?? undefined } : { ok: false, reason: "failed" };
  } catch (e) {
    // Thrown before any response: e.g. an invalid character in the Authorization header, or network.
    diag(ref, "resend.threw", thrown(e));
    return { ok: false, reason: "failed" };
  }
}
