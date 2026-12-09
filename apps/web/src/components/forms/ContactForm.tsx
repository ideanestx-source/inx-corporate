"use client";

import Link from "next/link";
import { useActionState, useState, useSyncExternalStore } from "react";
import { submitContact } from "@/lib/actions";
import {
  BUDGET_OPTIONS,
  CONTACT_SPEC,
  ENQUIRY_TYPE_OPTIONS,
  IDLE,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/formSpecs";
import {
  EnquirySent,
  Field,
  FormStatus,
  Honeypot,
  Submit,
  Turnstile,
  labelsOf,
  useIdempotent,
} from "./Fields";

const F = "contact";
const noop = () => () => {};

/** Enquiry form (brief section 8). Service, budget and timeline are required only for a project enquiry.
 * `?service=Architecture%20Sprint` preselects a service (and the Project type). */
export function ContactForm() {
  const [state, dispatch] = useActionState(submitContact, IDLE);
  const action = useIdempotent(dispatch);
  const [picked, setPicked] = useState<string | null>(null);
  const preset = useSyncExternalStore(
    noop,
    () => {
      const s = new URLSearchParams(location.search).get("service") ?? "";
      return (SERVICE_OPTIONS as readonly string[]).includes(s) ? s : "";
    },
    () => "",
  );
  // Ask INX handoff: the visitor confirmed in the chat; the summary only pre-fills the field for review.
  const summary = useSyncExternalStore(
    noop,
    () =>
      (new URLSearchParams(location.search).get("summary") ?? "")
        .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "")
        .slice(0, 400),
    () => "",
  );

  const type = picked ?? state.values?.enquiryType ?? (preset ? "Project" : "");
  const project = type === "Project";

  if (state.status === "sent") return <EnquirySent state={state} what="enquiry" />;

  return (
    <form
      action={action}
      className="form"
      noValidate
      onChange={(e) => {
        const t = e.target as unknown as HTMLSelectElement;
        if (t.name === "enquiryType") setPicked(t.value);
      }}
    >
      <p className="form-note field-wide">All fields are required unless marked optional.</p>
      <FormStatus form={F} state={state} labels={labelsOf(CONTACT_SPEC)} />
      <Field
        form={F}
        state={state}
        name="enquiryType"
        label="Enquiry type"
        as="select"
        options={ENQUIRY_TYPE_OPTIONS}
        required
        defaultValue={preset ? "Project" : ""}
        wide
      />
      <Field form={F} state={state} name="name" label="Full name" required autoComplete="name" />
      <Field form={F} state={state} name="company" label="Company" autoComplete="organization" />
      <Field
        form={F}
        state={state}
        name="email"
        label="Work email"
        type="email"
        required
        autoComplete="email"
        wide
      />
      <Field
        form={F}
        state={state}
        name="service"
        label="Service needed"
        as="select"
        options={SERVICE_OPTIONS}
        required={project}
        defaultValue={preset}
        wide
      />
      <Field
        form={F}
        state={state}
        name="budget"
        label="Budget range"
        as="select"
        options={BUDGET_OPTIONS}
        required={project}
      />
      <Field
        form={F}
        state={state}
        name="timeline"
        label="Timeline"
        as="select"
        options={TIMELINE_OPTIONS}
        required={project}
      />
      <Field
        form={F}
        state={state}
        name="message"
        label="Message"
        as="textarea"
        rows={6}
        hint={
          project
            ? "What you are building, the systems involved and what a good outcome looks like."
            : "How we can help, in a few sentences."
        }
        required
        wide
        defaultValue={summary}
      />
      <Honeypot />
      <Turnstile />
      <div className="form-actions field-wide">
        <Submit>Send enquiry</Submit>
        <p className="form-fine">
          We use these details only to reply to your enquiry. See our{" "}
          <Link className="link" href="/privacy">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
