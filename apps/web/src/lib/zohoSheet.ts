import "server-only";
import { httpCode, thrownCode, type ErrorCode } from "./enquiryCore";

/**
 * Zoho Sheet register for website enquiries. Same OAuth refresh-token flow and Data API v2 calls as the
 * old site's lib/zoho.ts (worksheet.jsondata.append, matched by header name), plus token caching,
 * timeouts, an Enquiry ID lookup for safe retries, and error codes instead of raw provider responses.
 *
 * Own variable names (ZOHO_SHEET_*, ZOHO_ENQUIRY_*) so it never picks up the old site's credentials or
 * its live workbook: Preview gets the test workbook ID, Production the live one.
 */

type Result<T = void> = { ok: true; value: T } | { ok: false; code: ErrorCode };

const env = () => ({
  accounts: process.env.ZOHO_ACCOUNTS_URL,
  sheet: process.env.ZOHO_SHEET_URL,
  clientId: process.env.ZOHO_SHEET_CLIENT_ID,
  clientSecret: process.env.ZOHO_SHEET_CLIENT_SECRET,
  refreshToken: process.env.ZOHO_SHEET_REFRESH_TOKEN,
  workbook: process.env.ZOHO_ENQUIRY_SPREADSHEET_ID,
  worksheet: process.env.ZOHO_ENQUIRY_WORKSHEET || "Website Enquiries",
});

export const sheetConfigured = () => {
  const e = env();
  return Boolean(
    e.accounts && e.sheet && e.clientId && e.clientSecret && e.refreshToken && e.workbook,
  );
};

const TIMEOUT = 8000;
let cached: { token: string; until: number } | null = null;

async function accessToken(): Promise<Result<string>> {
  if (cached && cached.until > Date.now()) return { ok: true, value: cached.token };
  const e = env();
  try {
    const res = await fetch(`${e.accounts}/oauth/v2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: e.clientId ?? "",
        client_secret: e.clientSecret ?? "",
        refresh_token: e.refreshToken ?? "",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const body = (await res.json().catch(() => ({}))) as {
      access_token?: unknown;
      expires_in?: unknown;
    };
    if (!res.ok || typeof body.access_token !== "string")
      return { ok: false, code: "oauth_failed" };
    const ttl = typeof body.expires_in === "number" ? body.expires_in : 3600;
    cached = { token: body.access_token, until: Date.now() + Math.max(60, ttl - 300) * 1000 };
    return { ok: true, value: cached.token };
  } catch (err) {
    return { ok: false, code: thrownCode(err) };
  }
}

async function call(params: Record<string, string>): Promise<Result<Record<string, unknown>>> {
  if (!sheetConfigured()) return { ok: false, code: "not_configured" };
  const token = await accessToken();
  if (!token.ok) return token;
  const e = env();
  try {
    const res = await fetch(`${e.sheet}/api/v2/${encodeURIComponent(e.workbook ?? "")}`, {
      method: "POST",
      headers: {
        Authorization: `Zoho-oauthtoken ${token.value}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ worksheet_name: e.worksheet, ...params }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (res.status === 401) cached = null;
    if (!res.ok) return { ok: false, code: httpCode(res.status) };
    const body = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) return { ok: false, code: "bad_response" };
    if (body.status !== "success") return { ok: false, code: "api_error" };
    return { ok: true, value: body };
  } catch (err) {
    return { ok: false, code: thrownCode(err) };
  }
}

/** Appends one row; keys must be header names in row 1. Other columns are left untouched. */
export async function appendRow(row: Record<string, string>): Promise<Result> {
  const r = await call({ method: "worksheet.jsondata.append", json_data: JSON.stringify([row]) });
  return r.ok ? { ok: true, value: undefined } : r;
}

/** Number of rows with this Enquiry ID (retries check it before appending again). */
export async function enquiryRows(id: string): Promise<Result<number>> {
  const r = await call({ method: "worksheet.records.fetch", criteria: `"Enquiry ID"="${id}"` });
  if (!r.ok) return r;
  return { ok: true, value: Array.isArray(r.value.records) ? r.value.records.length : 0 };
}

/** Whether a row with this Enquiry ID already exists. */
export async function hasEnquiry(id: string): Promise<Result<boolean>> {
  const r = await enquiryRows(id);
  return r.ok ? { ok: true, value: r.value > 0 } : r;
}

/** All rows, for recovering website enquiries the database missed. */
export async function listRows(): Promise<Result<Record<string, string>[]>> {
  const r = await call({ method: "worksheet.records.fetch" });
  if (!r.ok) return r;
  const records = Array.isArray(r.value.records) ? r.value.records : [];
  return {
    ok: true,
    value: records.map((x) =>
      Object.fromEntries(Object.entries(x as object).map(([k, v]) => [k, String(v ?? "")])),
    ),
  };
}
