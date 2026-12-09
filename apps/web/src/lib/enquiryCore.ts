/**
 * Pure enquiry logic shared by the server code and its self-test (scripts/enquiries.selftest.ts).
 * No framework or network imports here, so it runs under plain Node.
 */

export type EnquiryType = "Project" | "Partnership" | "Other" | "Hire engineers";

export type EnquiryInput = {
  form: "contact" | "hire";
  enquiryType: EnquiryType;
  name: string;
  company: string;
  email: string;
  serviceOrRole: string;
  budget: string;
  timeline: string;
  message: string;
  details: Record<string, string>;
  sourcePage: string;
};

export type DeliveryStatus = "pending" | "sent" | "failed" | "skipped";
export type SheetStatus = "pending" | "appended" | "failed" | "skipped";

/** What the visitor is told. Never claims more than happened. */
export type Outcome = "complete" | "saved" | "delivered";

const ID_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L
export const ENQUIRY_ID = /^INX-\d{8}-[A-HJKMNP-Z2-9]{6}$/;

/** INX-YYYYMMDD-XXXXXX (UTC date + 6 random characters). Uniqueness is enforced by the database. */
export function makeEnquiryId(
  now = new Date(),
  rand: (n: number) => Uint8Array = randomBytes,
): string {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const b = rand(6);
  let s = "";
  for (let i = 0; i < 6; i++) s += ID_CHARS[b[i] % ID_CHARS.length];
  return `INX-${date}-${s}`;
}

function randomBytes(n: number) {
  return crypto.getRandomValues(new Uint8Array(n));
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
/** The form's per-visit key; anything else gets a fresh server key (no dedupe, still delivered). */
export const idempotencyKey = (v: unknown) =>
  typeof v === "string" && UUID.test(v) ? v.toLowerCase() : crypto.randomUUID();

/** Website-owned sheet columns. The team's columns (Assigned to, Follow-up date, Internal notes) are
 * deliberately absent, and Lead status is written only on creation. Appends match by header name. */
export const SHEET_COLUMNS = [
  "Enquiry ID",
  "Submitted at",
  "Name",
  "Company",
  "Email",
  "Phone",
  "Enquiry type",
  "Service / role",
  "Budget",
  "Timeline",
  "Message",
  "Source page",
  "Lead status",
] as const;
export const TEAM_COLUMNS = ["Assigned to", "Follow-up date", "Internal notes"] as const;

/** Sheet text: no leading = + - @ (spreadsheet formula injection), no control characters. */
export const cell = (s: string) =>
  s.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").replace(/^[=+\-@\t]/, "'$&");

/** IST timestamp for the team, e.g. 2026-12-09 20:37 IST. */
export function istTime(d: Date): string {
  const t = new Date(d.getTime() + 330 * 60 * 1000).toISOString();
  return `${t.slice(0, 10)} ${t.slice(11, 16)} IST`;
}

export function sheetRow(
  id: string,
  at: Date,
  e: EnquiryInput,
): Record<(typeof SHEET_COLUMNS)[number], string> {
  return {
    "Enquiry ID": id,
    "Submitted at": istTime(at),
    Name: cell(e.name),
    Company: cell(e.company),
    Email: cell(e.email),
    Phone: "",
    "Enquiry type": e.enquiryType,
    "Service / role": cell(e.serviceOrRole),
    Budget: cell(e.budget),
    Timeline: cell(e.timeline),
    Message: cell(e.message),
    "Source page": e.sourcePage,
    "Lead status": "New",
  };
}

/** Visitor outcome from what actually happened. null means nothing reached anywhere: show the error. */
export function outcome(saved: boolean, email: DeliveryStatus, sheet: SheetStatus): Outcome | null {
  if (saved) return email === "sent" && sheet === "appended" ? "complete" : "saved";
  return email === "sent" || sheet === "appended" ? "delivered" : null;
}

/** Short, allowlisted error codes: the only failure detail ever stored or logged. */
export type ErrorCode =
  | "not_configured"
  | "timeout"
  | "network"
  | "oauth_failed"
  | "http_4xx"
  | "http_5xx"
  | "api_error"
  | "bad_response";

export const thrownCode = (e: unknown): ErrorCode =>
  ["TimeoutError", "AbortError"].includes((e as Error)?.name) ? "timeout" : "network";

export const httpCode = (status: number): ErrorCode => (status >= 500 ? "http_5xx" : "http_4xx");

/** Retries before the team is alerted. Retries run once a day on Vercel Hobby: not an instant guarantee. */
export const MAX_ATTEMPTS = 10;
