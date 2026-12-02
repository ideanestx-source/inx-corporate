"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

export type ExplorerItem = { id: string; label: string; title: string; body: ReactNode; aside?: ReactNode };

/**
 * Tab explorer (docs/reference-notes.md section 4): a vertical list of items beside a detail card.
 * ARIA tabs with roving focus (arrow keys, Home, End). On phones the list becomes a native select.
 * All panels are in the markup, so content is readable without JS.
 */
export function TabExplorer({ items, label }: { items: ExplorerItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="tx">
      <label className="tx-select-wrap">
        <span className="sr-only">{label}</span>
        <select className="tx-select" value={active} onChange={(e) => setActive(Number(e.target.value))}>
          {items.map((it, i) => (
            <option key={it.id} value={i}>
              {it.label}
            </option>
          ))}
        </select>
      </label>
      <div className="tx-list" role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-t-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-p-${i}`}
            tabIndex={i === active ? 0 : -1}
            className="tx-tab"
            onClick={() => setActive(i)}
          >
            <span className="tx-no">{String(i + 1).padStart(2, "0")}</span>
            {it.label}
          </button>
        ))}
      </div>
      {items.map((it, i) => (
        <div
          key={it.id}
          id={`${base}-p-${i}`}
          role="tabpanel"
          aria-labelledby={`${base}-t-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="tx-panel"
        >
          <h3 className="tx-title">{it.title}</h3>
          <div className="tx-body">{it.body}</div>
          {it.aside}
        </div>
      ))}
    </div>
  );
}
