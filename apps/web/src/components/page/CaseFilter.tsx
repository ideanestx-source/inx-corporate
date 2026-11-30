"use client";

import { useState, type ReactNode } from "react";

/**
 * Industry and practice filters for /case-studies. Every card is server-rendered and visible without JS;
 * the chips only hide cards that do not match. Chips are toggle buttons (aria-pressed), and the result
 * count is announced politely.
 */
export type FilterItem = { slug: string; industries: string[]; practices: string[]; node: ReactNode };
type Option = { slug: string; name: string };

export function CaseFilter({
  items,
  industries,
  practices,
}: {
  items: FilterItem[];
  industries: Option[];
  practices: Option[];
}) {
  const [ind, setInd] = useState("");
  const [pr, setPr] = useState("");
  const shown = items.filter(
    (i) => (!ind || i.industries.includes(ind)) && (!pr || i.practices.includes(pr)),
  );

  const group = (label: string, opts: Option[], value: string, set: (v: string) => void) => (
    <div className="cf-group" role="group" aria-label={label}>
      <span className="cf-label">{label}</span>
      <div className="cf-chips">
        <button type="button" className="cf-chip" aria-pressed={value === ""} onClick={() => set("")}>
          All
        </button>
        {opts.map((o) => (
          <button
            key={o.slug}
            type="button"
            className="cf-chip"
            aria-pressed={value === o.slug}
            onClick={() => set(value === o.slug ? "" : o.slug)}
          >
            {o.name}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="cf">
        {group("Industry", industries, ind, setInd)}
        {group("Practice", practices, pr, setPr)}
        <p className="cf-count" aria-live="polite">
          {shown.length} of {items.length} case studies
        </p>
      </div>
      {shown.length > 0 ? (
        <ul className="stories stories--4">
          {shown.map((i) => (
            <li key={i.slug}>{i.node}</li>
          ))}
        </ul>
      ) : (
        <div className="empty-note">
          <p>
            No documented case study matches this combination yet.{" "}
            <button
              type="button"
              className="link"
              onClick={() => {
                setInd("");
                setPr("");
              }}
            >
              Clear the filters
            </button>
          </p>
        </div>
      )}
    </>
  );
}
