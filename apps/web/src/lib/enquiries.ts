import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { SITE } from "@/config/site";
import { sendEmail } from "./delivery";
import {
  ENQUIRY_ID,
  MAX_ATTEMPTS,
  istTime,
  makeEnquiryId,
  outcome,
  sheetRow,
  type DeliveryStatus,
  type EnquiryInput,
  type Outcome,
  type SheetStatus,
} from "./enquiryCore";
import { appendRow, hasEnquiry, listRows, sheetConfigured } from "./zohoSheet";

/**
 * Website enquiries (contact and hire forms). Neon Postgres is the primary record, the Zoho Sheet is the
 * team register, Resend sends the team notification and the visitor confirmation.
 *
 * Save first, then deliver. Every delivery is recorded per channel and retried by the daily job
 * (app/api/cron/enquiries) under a lease, so two runs never work the same row. If the database is down,
 * the email (flagged, with a recovery block) and the sheet row still go out, and the daily job imports
 * sheet rows the database is missing. Logs carry only Enquiry IDs, steps and error codes.
 */

export type Sql = NeonQueryFunction<false, false>;
type Row = Record<string, unknown>;

const SCHEMA = [
  `create table if not exists enquiries (
    id bigint generated always as identity primary key,
    enquiry_id text not null unique,
    idempotency_key uuid not null unique,
    form text not null check (form in ('contact','hire')),
    enquiry_type text not null check (enquiry_type in ('Project','Partnership','Other','Hire engineers')),
    submitted_at timestamptz not null default now(),
    name text not null,
    company text not null default '',
    email text not null,
    phone text,
    service_or_role text not null default '',
    budget text not null default '',
    timeline text not null default '',
    message text not null default '',
    details jsonb not null default '{}',
    source_page text not null default '',
    email_status text not null default 'pending' check (email_status in ('pending','sent','failed','skipped')),
    email_attempts int not null default 0,
    email_last_error text,
    email_sent_at timestamptz,
    email_message_id text,
    zoho_status text not null default 'pending' check (zoho_status in ('pending','appended','failed','skipped')),
    zoho_attempts int not null default 0,
    zoho_last_error text,
    zoho_appended_at timestamptz,
    confirm_status text not null default 'pending' check (confirm_status in ('pending','sent','failed','skipped')),
    confirm_attempts int not null default 0,
    confirm_last_error text,
    lease_owner uuid,
    lease_until timestamptz,
    alerted_at timestamptz,
    recovered_from text check (recovered_from in ('sheet','email')),
    updated_at timestamptz not null default now()
  )`,
  `create index if not exists enquiries_retry on enquiries (submitted_at)
    where email_status in ('pending','failed') or zoho_status in ('pending','failed') or confirm_status in ('pending','failed')`,
];

let db: Sql | null | undefined;
let ready: Promise<void> | null = null;

export function client(): Sql | null {
  if (db === undefined) db = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;
  return db;
}

export async function schema(sql: Sql) {
  ready ??= (async () => {
    for (const s of SCHEMA) await sql.query(s);
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

const log = (id: string, step: string, info: Record<string, unknown> = {}) =>
  console.info(JSON.stringify({ tag: "enquiries", id, step, ...info }));

/* ---------- deliveries ---------- */

type Sent = { status: DeliveryStatus; code: string | null; messageId?: string };
type Appended = { status: SheetStatus; code: string | null };

function teamFields(id: string, at: Date, e: EnquiryInput, saved: boolean, sheet: SheetStatus) {
  const f: [string, string][] = [
    ["Enquiry ID", id],
    ["Submitted at", istTime(at)],
    ["Enquiry type", e.enquiryType],
    ["Name", e.name],
    ["Company", e.company],
    ["Email", e.email],
    ["Service / role", e.serviceOrRole],
    ["Budget", e.budget],
    ["Timeline", e.timeline],
    ...Object.entries(e.details),
    ["Message", e.message],
    ["Source page", e.sourcePage],
    [
      "Zoho register",
      sheet === "appended" ? "Added" : "Not added yet; the website will retry daily",
    ],
    [
      "Database",
      saved ? "Saved" : "NOT SAVED. Recovery data is below; keep this email until it is restored",
    ],
  ];
  // Recovery block: personal data, sent only in this team email and never logged.
  if (!saved)
    f.push([
      "Recovery data (JSON)",
      JSON.stringify({ enquiryId: id, submittedAt: at.toISOString(), ...e }),
    ]);
  return f;
}

async function notifyTeam(
  id: string,
  at: Date,
  e: EnquiryInput,
  saved: boolean,
  sheet: SheetStatus,
): Promise<Sent> {
  const r = await sendEmail({
    subject: `${saved ? "" : "[NOT SAVED TO DATABASE] "}[${id}] ${e.enquiryType}: ${e.serviceOrRole || "General"} from ${e.company || e.name}`,
    replyTo: e.email,
    fields: teamFields(id, at, e, saved, sheet),
    idempotencyKey: "notify-" + id,
  });
  return r.ok
    ? { status: "sent", code: null, messageId: r.id }
    : { status: "failed", code: r.reason };
}

async function confirmVisitor(id: string, e: EnquiryInput): Promise<Sent> {
  // Deliberately does not echo the visitor's message, so the form cannot relay content to third parties.
  const r = await sendEmail({
    subject: `We received your enquiry (${id})`,
    replyTo: SITE.emails.general,
    to: e.email,
    fields: [],
    text: [
      `Hello ${e.name},`,
      `Thank you for contacting INX. We have received your enquiry ${id} and will reply within one business day.`,
      `If you need to add anything, reply to this email and quote ${id}.`,
      `INX\n${SITE.url}`,
    ].join("\n\n"),
    idempotencyKey: "confirm-" + id,
  });
  return r.ok ? { status: "sent", code: null } : { status: "failed", code: r.reason };
}

async function addToSheet(
  id: string,
  at: Date,
  e: EnquiryInput,
  checkFirst: boolean,
): Promise<Appended> {
  if (!sheetConfigured()) return { status: "failed", code: "not_configured" };
  if (checkFirst) {
    // A retry may follow an append whose reply was lost: never append the same Enquiry ID twice.
    const seen = await hasEnquiry(id);
    if (!seen.ok) return { status: "failed", code: seen.code };
    if (seen.value) return { status: "appended", code: null };
  }
  const r = await appendRow(sheetRow(id, at, e));
  return r.ok ? { status: "appended", code: null } : { status: "failed", code: r.code };
}

/* ---------- submit ---------- */

/** Inserts a new enquiry under a short lease; returns false if this idempotency key already exists. */
export async function insertEnquiry(
  sql: Sql,
  id: string,
  key: string,
  at: Date,
  e: EnquiryInput,
  owner: string,
): Promise<boolean> {
  const ins = await sql`
    insert into enquiries (enquiry_id, idempotency_key, form, enquiry_type, submitted_at, name, company,
      email, service_or_role, budget, timeline, message, details, source_page, lease_owner, lease_until)
    values (${id}, ${key}, ${e.form}, ${e.enquiryType}, ${at.toISOString()}, ${e.name}, ${e.company},
      ${e.email}, ${e.serviceOrRole}, ${e.budget}, ${e.timeline}, ${e.message},
      ${JSON.stringify(e.details)}::jsonb, ${e.sourcePage}, ${owner}, now() + interval '2 minutes')
    on conflict (idempotency_key) do nothing
    returning enquiry_id`;
  return ins.length > 0;
}

export type Received = { id: string; outcome: Outcome } | null;

export async function receiveEnquiry(e: EnquiryInput, key: string): Promise<Received> {
  const at = new Date();
  const owner = crypto.randomUUID();
  let id = makeEnquiryId(at);
  let saved = false;

  const sql = client();
  if (sql) {
    try {
      await schema(sql);
      if (await insertEnquiry(sql, id, key, at, e, owner)) saved = true;
      else {
        // Same form visit submitted again (double click or retry): report the stored enquiry, send nothing new.
        const [x] = (await sql`select enquiry_id, email_status, zoho_status from enquiries
          where idempotency_key = ${key}`) as Row[];
        if (x) {
          id = String(x.enquiry_id);
          log(id, "duplicate");
          const o = outcome(true, x.email_status as DeliveryStatus, x.zoho_status as SheetStatus);
          return { id, outcome: o ?? "saved" };
        }
      }
    } catch {
      log(id, "db_failed");
    }
  } else log(id, "db_not_configured");

  const sheet = await addToSheet(id, at, e, false);
  const [team, early] = await Promise.all([
    notifyTeam(id, at, e, saved, sheet.status),
    saved ? confirmVisitor(id, e) : null,
  ]);
  const result = outcome(saved, team.status, sheet.status);
  const confirm: Sent =
    early ?? (result ? await confirmVisitor(id, e) : { status: "skipped", code: null });
  log(id, "delivered", {
    saved,
    email: team.status,
    emailCode: team.code,
    sheet: sheet.status,
    sheetCode: sheet.code,
    confirm: confirm.status,
  });

  if (saved && sql) {
    try {
      await sql`
        update enquiries set
          email_status = ${team.status}, email_attempts = 1, email_last_error = ${team.code},
          email_sent_at = ${team.status === "sent" ? at.toISOString() : null},
          email_message_id = ${team.messageId ?? null},
          zoho_status = ${sheet.status}, zoho_attempts = 1, zoho_last_error = ${sheet.code},
          zoho_appended_at = ${sheet.status === "appended" ? new Date().toISOString() : null},
          confirm_status = ${confirm.status}, confirm_attempts = 1, confirm_last_error = ${confirm.code},
          lease_owner = null, lease_until = null, updated_at = now()
        where enquiry_id = ${id} and lease_owner = ${owner}`;
    } catch {
      // Row stays "pending": the daily job retries; the sheet check and email keys prevent duplicates.
      log(id, "status_update_failed");
    }
  }
  return result ? { id, outcome: result } : null;
}

/* ---------- daily job ---------- */

const inputOf = (r: Row): EnquiryInput => ({
  form: r.form as EnquiryInput["form"],
  enquiryType: r.enquiry_type as EnquiryInput["enquiryType"],
  name: String(r.name),
  company: String(r.company ?? ""),
  email: String(r.email),
  serviceOrRole: String(r.service_or_role ?? ""),
  budget: String(r.budget ?? ""),
  timeline: String(r.timeline ?? ""),
  message: String(r.message ?? ""),
  details: (r.details as Record<string, string>) ?? {},
  sourcePage: String(r.source_page ?? ""),
});

const due = (status: unknown, attempts: unknown) =>
  (status === "pending" || status === "failed") && Number(attempts) < MAX_ATTEMPTS;

/** Retries failed or pending deliveries. Rows are leased atomically (SKIP LOCKED), so concurrent runs
 * never take the same row; updates apply only while this run still holds the lease. */
/** Atomically leases up to `limit` rows with a delivery still due; concurrent callers get disjoint rows. */
export async function claimDue(sql: Sql, owner: string, limit: number): Promise<Row[]> {
  return (await sql`
    update enquiries set lease_owner = ${owner}, lease_until = now() + interval '5 minutes'
    where id in (
      select id from enquiries
      where (lease_until is null or lease_until < now())
        and ((email_status in ('pending','failed') and email_attempts < ${MAX_ATTEMPTS})
          or (zoho_status in ('pending','failed') and zoho_attempts < ${MAX_ATTEMPTS})
          or (confirm_status in ('pending','failed') and confirm_attempts < ${MAX_ATTEMPTS}))
      order by submitted_at
      limit ${limit}
      for update skip locked)
    returning *`) as Row[];
}

export async function retryPending(limit = 20) {
  const sql = client();
  if (!sql) return { claimed: 0, configured: false };
  await schema(sql);
  const owner = crypto.randomUUID();
  const rows = await claimDue(sql, owner, limit);

  for (const r of rows) {
    const id = String(r.enquiry_id);
    const at = new Date(String(r.submitted_at));
    const e = inputOf(r);
    const sheet = due(r.zoho_status, r.zoho_attempts) ? await addToSheet(id, at, e, true) : null;
    const sheetNow = (sheet?.status ?? r.zoho_status) as SheetStatus;
    const team = due(r.email_status, r.email_attempts)
      ? await notifyTeam(id, at, e, true, sheetNow)
      : null;
    const confirm = due(r.confirm_status, r.confirm_attempts) ? await confirmVisitor(id, e) : null;
    await sql`
      update enquiries set
        zoho_status = coalesce(${sheet?.status ?? null}, zoho_status),
        zoho_attempts = zoho_attempts + ${sheet ? 1 : 0},
        zoho_last_error = case when ${sheet !== null} then ${sheet?.code ?? null} else zoho_last_error end,
        zoho_appended_at = case when ${sheet?.status === "appended"} then now() else zoho_appended_at end,
        email_status = coalesce(${team?.status ?? null}, email_status),
        email_attempts = email_attempts + ${team ? 1 : 0},
        email_last_error = case when ${team !== null} then ${team?.code ?? null} else email_last_error end,
        email_sent_at = case when ${team?.status === "sent"} then now() else email_sent_at end,
        email_message_id = coalesce(${team?.messageId ?? null}, email_message_id),
        confirm_status = coalesce(${confirm?.status ?? null}, confirm_status),
        confirm_attempts = confirm_attempts + ${confirm ? 1 : 0},
        confirm_last_error = case when ${confirm !== null} then ${confirm?.code ?? null} else confirm_last_error end,
        lease_owner = null, lease_until = null, updated_at = now()
      where id = ${r.id as number} and lease_owner = ${owner}`;
    log(id, "retried", {
      sheet: sheet?.status ?? null,
      email: team?.status ?? null,
      confirm: confirm?.status ?? null,
    });
  }
  return { claimed: rows.length, configured: true };
}

/** Imports website rows that reached the sheet while the database was down (recovered_from = 'sheet'). */
export async function recoverFromSheet() {
  const sql = client();
  if (!sql || !sheetConfigured()) return { recovered: 0, configured: false };
  await schema(sql);
  const list = await listRows();
  if (!list.ok) return { recovered: 0, configured: true, code: list.code };
  const sheetRows = list.value.filter((x) => ENQUIRY_ID.test(x["Enquiry ID"] ?? ""));
  if (!sheetRows.length) return { recovered: 0, configured: true };
  const ids = sheetRows.map((x) => x["Enquiry ID"]);
  const known = new Set(
    ((await sql`select enquiry_id from enquiries where enquiry_id = any(${ids})`) as Row[]).map(
      (x) => String(x.enquiry_id),
    ),
  );
  let recovered = 0;
  for (const x of sheetRows) {
    const id = x["Enquiry ID"];
    if (known.has(id)) continue;
    const m = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})/.exec(x["Submitted at"] ?? "");
    const at = m ? `${m[1]}T${m[2]}:00+05:30` : new Date().toISOString();
    const type = ["Project", "Partnership", "Other", "Hire engineers"].includes(x["Enquiry type"])
      ? x["Enquiry type"]
      : "Other";
    const ins = await sql`
      insert into enquiries (enquiry_id, idempotency_key, form, enquiry_type, submitted_at, name, company, email,
        service_or_role, budget, timeline, message, source_page, email_status, zoho_status, zoho_appended_at,
        confirm_status, recovered_from)
      values (${id}, ${crypto.randomUUID()}, ${type === "Hire engineers" ? "hire" : "contact"}, ${type}, ${at},
        ${x.Name || "(unknown)"}, ${x.Company ?? ""}, ${x.Email || "(unknown)"}, ${x["Service / role"] ?? ""},
        ${x.Budget ?? ""}, ${x.Timeline ?? ""}, ${x.Message ?? ""}, ${x["Source page"] ?? ""},
        'skipped', 'appended', now(), 'skipped', 'sheet')
      on conflict (enquiry_id) do nothing returning enquiry_id`;
    if (ins.length) {
      recovered++;
      log(id, "recovered_from_sheet");
    }
  }
  return { recovered, configured: true };
}

/** One alert per enquiry whose delivery still fails after MAX_ATTEMPTS. IDs and codes only. */
export async function alertStuck() {
  const sql = client();
  if (!sql) return { alerted: 0 };
  await schema(sql);
  const rows = (await sql`
    select enquiry_id, email_status, email_last_error, zoho_status, zoho_last_error,
      confirm_status, confirm_last_error
    from enquiries
    where alerted_at is null
      and ((email_status = 'failed' and email_attempts >= ${MAX_ATTEMPTS})
        or (zoho_status = 'failed' and zoho_attempts >= ${MAX_ATTEMPTS})
        or (confirm_status = 'failed' and confirm_attempts >= ${MAX_ATTEMPTS}))
    order by submitted_at limit 50`) as Row[];
  if (!rows.length) return { alerted: 0 };
  const code = (v: unknown) => (v ? ` (${v})` : "");
  const lines = rows.map(
    (r) =>
      `${r.enquiry_id}: email ${r.email_status}${code(r.email_last_error)}, ` +
      `register ${r.zoho_status}${code(r.zoho_last_error)}, ` +
      `confirmation ${r.confirm_status}${code(r.confirm_last_error)}`,
  );
  const sent = await sendEmail({
    subject: `[Website enquiries] ${rows.length} delivery failure(s) need attention`,
    replyTo: SITE.emails.general,
    fields: [],
    text: `These enquiries are saved in the database, but a delivery still fails after ${MAX_ATTEMPTS} daily retries:\n\n${lines.join("\n")}`,
  });
  if (!sent.ok) return { alerted: 0, code: sent.reason };
  await sql`update enquiries set alerted_at = now()
    where enquiry_id = any(${rows.map((r) => String(r.enquiry_id))})`;
  return { alerted: rows.length };
}
