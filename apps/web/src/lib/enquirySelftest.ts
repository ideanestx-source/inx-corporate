import "server-only";
import { sendEmail } from "./delivery";
import { makeEnquiryId, type EnquiryInput } from "./enquiryCore";
import { claimDue, client, insertEnquiry, schema } from "./enquiries";
import { enquiryRows, hasEnquiry, sheetConfigured } from "./zohoSheet";

/**
 * Preview-only integration self-test (GET /api/cron/enquiries?selftest=1, CRON_SECRET, never on
 * Production). Runs against the deployment's own database branch, Zoho test workbook and Resend key:
 *  - duplicate protection: 8 concurrent inserts with one idempotency key store exactly one row;
 *  - leases: 4 concurrent claimers never receive the same row, and a leased row is not claimed again;
 *  - Zoho: token refresh and a read of the test worksheet (no writes);
 *  - Resend: the key is sending-only, and one email to Resend's test inbox (delivered@resend.dev).
 * Test rows use the INX-00000000- prefix and are always deleted. Output is pass/fail and counts only.
 */

const TEST = "INX-00000000-";
const testId = () => TEST + makeEnquiryId().slice(-6);
const sample: EnquiryInput = {
  form: "contact",
  enquiryType: "Other",
  name: "Self-test",
  company: "",
  email: "selftest@example.invalid",
  serviceOrRole: "",
  budget: "",
  timeline: "",
  message: "Automated Preview self-test row; deleted after the test.",
  details: {},
  sourcePage: "/selftest",
};

type Check = { pass: boolean; [k: string]: unknown };

async function database(): Promise<Check> {
  const sql = client();
  if (!sql) return { pass: false, blocked: "DATABASE_URL not set" };
  const owners = Array.from({ length: 4 }, () => crypto.randomUUID());
  try {
    await schema(sql);

    // Duplicate protection under concurrency.
    const key = crypto.randomUUID();
    const at = new Date();
    const wins = await Promise.all(
      Array.from({ length: 8 }, () =>
        insertEnquiry(sql, testId(), key, at, sample, crypto.randomUUID()),
      ),
    );
    const [{ n }] = (await sql`select count(*)::int as n from enquiries
      where idempotency_key = ${key}`) as { n: number }[];
    const duplicate = { pass: wins.filter(Boolean).length === 1 && n === 1, inserted: n };

    // Leases under concurrency: 6 due rows, 4 claimers.
    const ids = Array.from({ length: 6 }, testId);
    for (const id of ids)
      await insertEnquiry(sql, id, crypto.randomUUID(), at, sample, crypto.randomUUID());
    await sql`update enquiries set lease_owner = null, lease_until = null where enquiry_id = any(${ids})`;
    const claims = await Promise.all(owners.map((o) => claimDue(sql, o, 3)));
    const got = claims
      .flat()
      .map((r) => String(r.enquiry_id))
      .filter((id) => ids.includes(id));
    const disjoint = new Set(got).size === got.length;
    const again = (await claimDue(sql, owners[0], 50)).filter((r) =>
      ids.includes(String(r.enquiry_id)),
    );
    const lease = {
      pass: disjoint && got.length === ids.length && again.length === 0,
      rows: ids.length,
      claimed: got.length,
      claimedTwice: got.length - new Set(got).size,
      reclaimedWhileLeased: again.length,
    };
    // Region only (from the host name, e.g. ap-southeast-1), never the connection string.
    const region =
      /\.([a-z]{2}-[a-z]+-\d)\.aws\.neon\.tech$/.exec(
        new URL(process.env.DATABASE_URL ?? "").hostname,
      )?.[1] ?? "unknown";
    return { pass: duplicate.pass && lease.pass, region, duplicate, lease };
  } catch (e) {
    return { pass: false, error: (e as Error)?.name ?? "error" };
  } finally {
    // Release any real rows a claimer took, then remove every test row.
    await sql`update enquiries set lease_owner = null, lease_until = null
      where lease_owner = any(${owners}) and enquiry_id not like ${TEST + "%"}`.catch(() => {});
    await sql`delete from enquiries where enquiry_id like ${TEST + "%"}`.catch(() => {});
  }
}

async function zoho(): Promise<Check> {
  if (!sheetConfigured()) return { pass: false, blocked: "ZOHO_SHEET_* credentials not set" };
  const r = await hasEnquiry(TEST + "AAAAAA");
  return r.ok ? { pass: r.value === false, read: "ok" } : { pass: false, code: r.code };
}

async function resend(): Promise<Check> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { pass: false, blocked: "RESEND_API_KEY not set" };
  // A sending-only key is refused on the domains endpoint with restricted_api_key.
  const d = await fetch("https://api.resend.com/domains", {
    headers: { Authorization: `Bearer ${key}` },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  const body = d ? ((await d.json().catch(() => ({}))) as { name?: unknown }) : {};
  const sendingOnly = d?.status === 401 && body.name === "restricted_api_key";
  const sent = await sendEmail({
    subject: "INX Preview self-test",
    replyTo: "delivered@resend.dev",
    to: "delivered@resend.dev",
    fields: [],
    text: "Automated Preview self-test of the website's Resend key.",
  });
  return {
    pass: sendingOnly && sent.ok,
    sendingOnly,
    domainsStatus: d?.status ?? null,
    sent: sent.ok,
  };
}

/** Preview QA view of the 10 latest enquiries: IDs, statuses, codes and row counts, never personal data. */
export async function inspect() {
  const sql = client();
  if (!sql) return { blocked: "DATABASE_URL not set" };
  await schema(sql);
  const rows = (await sql`
    select enquiry_id, form, enquiry_type, submitted_at, source_page,
      (message like 'QA TEST%') as qa_message,
      (select count(*)::int from enquiries d where d.idempotency_key = e.idempotency_key) as rows_for_key,
      (select count(*)::int from enquiries d where d.enquiry_id = e.enquiry_id) as rows_for_id,
      email_status, email_attempts, email_last_error, (email_message_id is not null) as email_has_id,
      zoho_status, zoho_attempts, zoho_last_error,
      confirm_status, confirm_attempts, confirm_last_error,
      (lease_owner is not null) as leased, recovered_from
    from enquiries e order by submitted_at desc limit 10`) as Record<string, unknown>[];
  for (const r of rows) {
    const n = await enquiryRows(String(r.enquiry_id));
    r.zoho_rows = n.ok ? n.value : n.code;
  }
  return { count: rows.length, rows };
}

export async function selftest() {
  const [db, sheet, mail] = await Promise.all([database(), zoho(), resend()]);
  return { database: db, zoho: sheet, resend: mail };
}
