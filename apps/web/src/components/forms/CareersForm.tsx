"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitApplication } from "@/lib/actions";
import { CAREERS_SPEC, IDLE, INTEREST_OPTIONS } from "@/lib/formSpecs";
import { Field, FormStatus, Honeypot, Sent, Submit, Turnstile, labelsOf } from "./Fields";

const F = "apply";

/**
 * Application form (brief section 8): a general application, or for a specific role when `position` is
 * set. The CV can be uploaded (PDF, DOC or DOCX, up to 5 MB, checked on the server) or shared as a link.
 */
export function CareersForm({ position }: { position?: string }) {
  const [state, action] = useActionState(submitApplication, IDLE);
  const fileErr = state.errors?.cvFile;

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
      <FormStatus form={F} state={state} labels={{ ...labelsOf(CAREERS_SPEC), cvFile: "CV file" }} />
      {position && <input type="hidden" name="position" value={position} />}
      {position && <p className="form-role field-wide">Applying for: {position}</p>}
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
        hint="Or upload the file below. A shareable link works too, for example on Google Drive or OneDrive."
        wide
      />
      <div className="field field-wide" data-invalid={fileErr ? "" : undefined}>
        <label htmlFor={F + "-cvFile"}>
          CV file<span className="field-opt"> (optional)</span>
        </label>
        <p id={F + "-cvFile-hint"} className="field-hint">
          PDF, DOC or DOCX, up to 5 MB.
        </p>
        {fileErr && (
          <p id={F + "-cvFile-err"} className="field-err">
            <span className="sr-only">Error: </span>
            {fileErr}
          </p>
        )}
        <input
          id={F + "-cvFile"}
          name="cvFile"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          aria-invalid={fileErr ? true : undefined}
          aria-describedby={F + "-cvFile-hint" + (fileErr ? " " + F + "-cvFile-err" : "")}
          className="file-input"
        />
      </div>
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
