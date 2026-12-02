"use client";

import { useState } from "react";
import { ALL, CATEGORIES, type Category, type Consent, NONE } from "./consent";
import { useConsent } from "./ConsentProvider";

/** The four categories with switches. Optional categories start off until the visitor turns them on. */
export function PreferenceForm({
  initial,
  onSave,
}: {
  initial: Consent | null;
  onSave: (c: Omit<Consent, "ts">) => void;
}) {
  const [state, setState] = useState<Record<Category, boolean>>({
    analytics: initial?.analytics ?? false,
    functional: initial?.functional ?? false,
    marketing: initial?.marketing ?? false,
  });
  return (
    <div className="pref">
      <ul className="pref-list">
        {CATEGORIES.map((c) => (
          <li key={c.id} className="pref-row">
            <div>
              <h3 id={"pref-" + c.id} className="pref-name">
                {c.name}
              </h3>
              <p id={"pref-d-" + c.id} className="pref-body">
                {c.body}
              </p>
            </div>
            {c.id === "necessary" ? (
              <span className="pref-req">Always on</span>
            ) : (
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={state[c.id]}
                aria-labelledby={"pref-" + c.id}
                aria-describedby={"pref-d-" + c.id}
                onClick={() => {
                  const id = c.id as Category;
                  setState((s) => ({ ...s, [id]: !s[id] }));
                }}
              >
                <span className="switch-knob" aria-hidden="true" />
                <span className="switch-text" aria-hidden="true">
                  {state[c.id] ? "On" : "Off"}
                </span>
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className="pref-actions">
        <button type="button" className="btn btn-primary" onClick={() => onSave(state)}>
          Save my choices
        </button>
        <button type="button" className="btn btn-choice" onClick={() => onSave(ALL)}>
          Accept all
        </button>
        <button type="button" className="btn btn-choice" onClick={() => onSave(NONE)}>
          Reject non-essential
        </button>
      </div>
    </div>
  );
}

/** The preference centre embedded on /cookies. */
export function PreferenceCentreInline() {
  const { consent, known, save } = useConsent();
  const [saved, setSaved] = useState(false);
  if (!known) return <p className="muted">Loading your current choices…</p>;
  return (
    <div className="pref-inline">
      <PreferenceForm
        key={consent?.ts ?? 0}
        initial={consent}
        onSave={(c) => {
          save(c);
          setSaved(true);
        }}
      />
      <p className="pref-status" role="status">
        {saved ? "Your choices have been saved." : ""}
      </p>
    </div>
  );
}
