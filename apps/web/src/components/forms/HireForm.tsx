"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitHire } from "@/lib/actions";
import {
  DURATION_OPTIONS,
  HIRE_SPEC,
  IDLE,
  MODEL_OPTIONS,
  ROLE_OPTIONS,
  SENIORITY_OPTIONS,
  TIMEZONE_OPTIONS,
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

const F = "hire";

/** "Hire engineers" (brief section 7): role, seniority, number of people, start date, duration, timezone. */
export function HireForm() {
  const [state, dispatch] = useActionState(submitHire, IDLE);
  const action = useIdempotent(dispatch);

  if (state.status === "sent") return <EnquirySent state={state} what="requirement" />;

  return (
    <form action={action} className="form" noValidate>
      <p className="form-note field-wide">All fields are required unless marked optional.</p>
      <FormStatus form={F} state={state} labels={labelsOf(HIRE_SPEC)} />
      <Field
        form={F}
        state={state}
        name="role"
        label="Role"
        as="select"
        options={ROLE_OPTIONS}
        required
        wide
      />
      <Field
        form={F}
        state={state}
        name="seniority"
        label="Seniority"
        as="select"
        options={SENIORITY_OPTIONS}
        required
      />
      <Field
        form={F}
        state={state}
        name="headcount"
        label="Number of engineers"
        type="number"
        min={1}
        max={999}
        required
      />
      <Field form={F} state={state} name="start" label="Start date" type="date" required />
      <Field
        form={F}
        state={state}
        name="duration"
        label="Duration"
        as="select"
        options={DURATION_OPTIONS}
        required
      />
      <Field
        form={F}
        state={state}
        name="model"
        label="Engagement model"
        as="select"
        options={MODEL_OPTIONS}
        required
      />
      <Field
        form={F}
        state={state}
        name="timezone"
        label="Timezone overlap"
        as="select"
        options={TIMEZONE_OPTIONS}
        hint="The working hours your team needs covered."
        required
      />
      <Field form={F} state={state} name="name" label="Full name" required autoComplete="name" />
      <Field
        form={F}
        state={state}
        name="company"
        label="Company"
        required
        autoComplete="organization"
      />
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
        name="notes"
        label="Notes"
        as="textarea"
        rows={4}
        hint="Stack, responsibilities, interview process or anything else we should know."
        wide
      />
      <Honeypot />
      <Turnstile />
      <div className="form-actions field-wide">
        <Submit>Send requirement</Submit>
        <p className="form-fine">
          An NDA can be signed before you share detailed requirements. See our{" "}
          <Link className="link" href="/privacy">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
