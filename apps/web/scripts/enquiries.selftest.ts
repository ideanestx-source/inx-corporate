/**
 * Self-test for the pure enquiry logic. Run: node scripts/enquiries.selftest.ts (Node 24 strips types).
 * Database leases, duplicates and recovery are tested against the Preview database, not here.
 */
import assert from "node:assert/strict";
import {
  ENQUIRY_ID,
  SHEET_COLUMNS,
  TEAM_COLUMNS,
  cell,
  idempotencyKey,
  istTime,
  makeEnquiryId,
  outcome,
  sheetRow,
  type EnquiryInput,
} from "../src/lib/enquiryCore.ts";

// Enquiry IDs: format, UTC date, no ambiguous characters, and 1,000 draws without a clash.
const at = new Date("2026-12-09T23:30:00Z");
assert.match(
  makeEnquiryId(at, () => new Uint8Array(6)),
  /^INX-20261209-AAAAAA$/,
);
const ids = new Set(Array.from({ length: 1000 }, () => makeEnquiryId()));
assert.equal(ids.size, 1000);
for (const id of ids) assert.match(id, ENQUIRY_ID);
assert.doesNotMatch("INX-20261209-AAAA0A", ENQUIRY_ID);

// Idempotency key: the form's UUID is kept, anything else is replaced with a fresh one.
const u = "3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e";
assert.equal(idempotencyKey(u.toUpperCase()), u);
assert.notEqual(idempotencyKey("x"), idempotencyKey("x"));
assert.notEqual(idempotencyKey(null), "");

// Outcome truth table: never claims more than happened.
assert.equal(outcome(true, "sent", "appended"), "complete");
assert.equal(outcome(true, "failed", "appended"), "saved");
assert.equal(outcome(true, "sent", "failed"), "saved");
assert.equal(outcome(true, "failed", "failed"), "saved");
assert.equal(outcome(false, "sent", "failed"), "delivered");
assert.equal(outcome(false, "failed", "appended"), "delivered");
assert.equal(outcome(false, "failed", "failed"), null);

// Sheet cells: formula injection and control characters neutralised.
assert.equal(cell("=HYPERLINK(1)"), "'=HYPERLINK(1)");
for (const c of ["+", "-", "@"]) assert.equal(cell(c + "1"), "'" + c + "1");
assert.equal(cell("a\u0000b"), "a b");
assert.equal(cell("line\nbreak"), "line\nbreak");

// Website rows: exactly the website columns, never the team's, Lead status "New", no phone.
const e: EnquiryInput = {
  form: "contact",
  enquiryType: "Project",
  name: "=Test",
  company: "",
  email: "a@b.co",
  serviceOrRole: "Not sure yet",
  budget: "",
  timeline: "",
  message: "hello",
  details: {},
  sourcePage: "/contact",
};
const row = sheetRow("INX-20261209-AAAAAA", at, e);
assert.deepEqual(Object.keys(row), [...SHEET_COLUMNS]);
for (const t of TEAM_COLUMNS) assert.ok(!(t in row));
assert.equal(row["Lead status"], "New");
assert.equal(row.Phone, "");
assert.equal(row.Name, "'=Test");
assert.equal(row["Submitted at"], istTime(at));
assert.equal(istTime(at), "2026-12-10 05:00 IST");

console.log("enquiries self-test: all assertions passed");
