import { PRACTICES } from "@/config/practices";
import { ROLE_NAMES } from "@/content/roles";
import type { Outcome } from "./enquiryCore";
import type { Spec } from "./validate";

/**
 * One spec per form, shared by the client form (labels, options) and the server action (validation).
 * Option values are neutral ranges for the enquirer to choose from; they are not claims about INX.
 */

export const SERVICE_OPTIONS = [
  "Architecture Sprint",
  ...PRACTICES.map((p) => p.name),
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under US$10,000",
  "US$10,000 to 25,000",
  "US$25,000 to 50,000",
  "US$50,000 to 100,000",
  "Over US$100,000",
  "Not yet defined",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within one month",
  "One to three months",
  "Three to six months",
  "Exploring options",
] as const;

export const ENQUIRY_TYPE_OPTIONS = ["Project", "Partnership", "Other"] as const;
const IF_PROJECT = { field: "enquiryType", equals: "Project" };

export const CONTACT_SPEC: Spec = {
  enquiryType: { label: "Enquiry type", required: true, oneOf: ENQUIRY_TYPE_OPTIONS },
  name: { label: "Full name", required: true, max: 120 },
  company: { label: "Company", max: 160 },
  email: { label: "Work email", required: true, kind: "email" },
  service: { label: "Service needed", requiredWhen: IF_PROJECT, oneOf: SERVICE_OPTIONS },
  budget: { label: "Budget range", requiredWhen: IF_PROJECT, oneOf: BUDGET_OPTIONS },
  timeline: { label: "Timeline", requiredWhen: IF_PROJECT, oneOf: TIMELINE_OPTIONS },
  message: { label: "Message", required: true, kind: "long", min: 20 },
};

export const SENIORITY_OPTIONS = ["Mid-level", "Senior", "Lead or architect"] as const;
export const MODEL_OPTIONS = ["Hourly", "Monthly", "Contract-to-hire", "Not sure yet"] as const;
export const DURATION_OPTIONS = [
  "Under three months",
  "Three to six months",
  "Six to twelve months",
  "Twelve months or longer",
  "Not yet known",
] as const;
export const TIMEZONE_OPTIONS = [
  "India (IST)",
  "UK and Europe",
  "Middle East",
  "North America",
  "Asia-Pacific",
  "Australia and New Zealand",
] as const;
export const ROLE_OPTIONS = [...ROLE_NAMES, "Other (describe below)"] as const;

export const HIRE_SPEC: Spec = {
  role: { label: "Role", required: true, oneOf: ROLE_OPTIONS },
  seniority: { label: "Seniority", required: true, oneOf: SENIORITY_OPTIONS },
  headcount: { label: "Number of engineers", required: true, kind: "number" },
  start: { label: "Start date", required: true, kind: "date" },
  duration: { label: "Duration", required: true, oneOf: DURATION_OPTIONS },
  model: { label: "Engagement model", required: true, oneOf: MODEL_OPTIONS },
  timezone: { label: "Timezone overlap", required: true, oneOf: TIMEZONE_OPTIONS },
  name: { label: "Full name", required: true, max: 120 },
  company: { label: "Company", required: true, max: 160 },
  email: { label: "Work email", required: true, kind: "email" },
  notes: { label: "Notes", kind: "long" },
};

export const INTEREST_OPTIONS = [
  "General application",
  "Business development and sales",
  "Presales and solution consulting",
  "Human resources",
  "Software engineering",
  "Quality engineering",
  "Data and AI",
  "Enterprise platforms",
  "UI/UX and product design",
  "Internship",
] as const;

export const CAREERS_SPEC: Spec = {
  name: { label: "Full name", required: true, max: 120 },
  email: { label: "Email", required: true, kind: "email" },
  interest: { label: "Area of interest", required: true, oneOf: INTEREST_OPTIONS },
  location: { label: "Current location", max: 120 },
  profile: { label: "LinkedIn or portfolio link", required: true, kind: "url" },
  cv: { label: "CV link", kind: "url" },
  message: { label: "Cover note", required: true, kind: "long", min: 20 },
  /** Set by the role detail page's "Apply" link; empty for a general application. */
  position: { label: "Position applied for", max: 160 },
};

export type FormState = {
  status: "idle" | "invalid" | "not-connected" | "sent" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  /** Contact and hire enquiries: the reference and what actually happened (lib/enquiryCore.ts outcome). */
  enquiryId?: string;
  outcome?: Outcome;
};

export const IDLE: FormState = { status: "idle" };
