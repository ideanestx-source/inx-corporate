"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitApplication } from "@/lib/actions";
import { CAREERS_SPEC, IDLE, INTEREST_OPTIONS } from "@/lib/formSpecs";
import { Field, FormStatus, Honeypot, Sent, Submit, Turnstile, labelsOf } from "./Fields";

const F = "apply";

/** General application (brief section 8). CVs are shared as links: the form accepts no file uploads. */
export function CareersForm() {
  const [state, action] = useActionState(submitApplication, IDLE);

  if (state.status === "sent") {
    return (
      <Sent>
        <p className="form-sent-title">Thank you. Your application has been sent.</p>
        <p>We review every application and reply if there is a suitable opening.</p>
      </Sent>
    );
  }

  return (
    <form action={action} className="form" noValidate>
      <p className="form-note field-wide">All fields are required unless marked optional.</p>
      <FormStatus form={F} state={state} labels={labelsOf(CAREERS_SPEC)} />
      <Field form={F} state={state} name="name" label="Full name" required autoComplete="name" />
      <Field form={F} state={state} name="email" label="Email" type="email" required autoComplete="email" />
      <Field
        form={F}
        state={state}
        name="interest"
        label="Area of interest"
        as="select"
        options={INTEREST_OPTIONS}
        required
      />
      <Field form={F} state={state} name="location" label="Current location" autoComplete="address-level2" />
      <Field
        form={F}
        state={state}
        name="profile"
        label="LinkedIn or portfolio link"
        type="url"
        required
        autoComplete="url"
        wide
      />
      <Field
        form={F}
        state={state}
        name="cv"
        label="CV link"
        type="url"
        hint="A shareable link to your CV, for example on Google Drive or OneDrive."
        wide
      />
      <Field
        form={F}
        state={state}
        name="message"
        label="Cover note"
        as="textarea"
        rows={5}
        hint="The work you want to do and the experience you bring to it."
        required
        wide
      />
      <Honeypot />
      <Turnstile />
      <div className="form-actions field-wide">
        <Submit>Send application</Submit>
        <p className="form-fine">
          We keep applications only for recruitment. See our{" "}
          <Link className="link" href="/privacy">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
