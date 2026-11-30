/*
 * Product-window illustrations of INX deliverables. They show the kind of work, not a client's data:
 * roles instead of people, and the only figures that are claims come from documented case studies.
 */
import type { ReactNode } from "react";

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="win">
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

export function SprintDocMock() {
  return (
    <Window title="Architecture document · version 1">
      <div className="grid gap-4 p-6 md:grid-cols-[1fr_200px]">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">
            4 · Data and integration
          </p>
          <p>
            Orders, stock and customer records reach every channel through{" "}
            <mark className="rounded bg-[#eaefff] px-1 text-[#2340d8]">one API layer</mark>, never
            directly from the ERP.
          </p>
          <p>Stock moves from a nightly export to change events within a minute.</p>
          <p>The proof of concept covers the riskiest part first: the two-way ERP sync.</p>
        </div>
        <div className="space-y-2 rounded-xl border border-[#f3d9cb] bg-[#fff7f2] p-4">
          <span className="chip chip-risk">Risk 04</span>
          <p className="font-semibold">The ERP vendor limits API calls per hour.</p>
          <p className="text-muted">Mitigation: queue writes, batch at night.</p>
        </div>
      </div>
    </Window>
  );
}

const ROWS: [string, string, string, string][] = [
  ["AR", "Architect", "Architecture document v1", "ok"],
  ["BE", "Backend lead", "API layer and ERP sync", "review"],
  ["MO", "Mobile lead", "Offline orders on Android", "review"],
  ["QA", "QA engineer", "Regression suite, release 2", "risk"],
  ["OP", "DevOps", "Staging release with rollback", "ok"],
];
const STATUS: Record<string, [string, string]> = {
  ok: ["chip-ok", "Approved"],
  review: ["chip-review", "In review"],
  risk: ["chip-risk", "Needs input"],
};

export function DeliveryBoardMock() {
  return (
    <Window title="Client platform · Delivery">
      <ul className="divide-y divide-[#efede7]">
        {ROWS.map(([initials, role, work, st]) => (
          <li key={work} className="grid grid-cols-[32px_1fr_auto] items-center gap-3 px-5 py-3.5">
            <span className="grid size-8 place-items-center rounded-full bg-[#f1f0eb] text-[11px] font-bold">
              {initials}
            </span>
            <span>
              <b className="block font-semibold">{work}</b>
              <span className="text-muted">{role}</span>
            </span>
            <span className={"chip " + STATUS[st][0]}>{STATUS[st][1]}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

export function AgentReviewMock() {
  return (
    <Window title="Document pipeline · Review queue">
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between rounded-xl bg-[#f7f6f2] p-4">
          <span>
            <b className="block">Engagement letter, client 1182</b>
            <span className="text-muted">Classified as contract · confidence 0.97</span>
          </span>
          <span className="chip chip-ok">Auto-filed</span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-[#f7f6f2] p-4">
          <span>
            <b className="block">Invoice with handwritten note</b>
            <span className="text-muted">Confidence 0.61 · sent to a reviewer</span>
          </span>
          <span className="chip chip-review">Human review</span>
        </div>
        <p className="font-mono text-[11px] text-muted">
          Every decision logged with input, output and score.
        </p>
      </div>
    </Window>
  );
}

export function ReleaseMock() {
  const steps = [
    "Database migrations applied",
    "Health checks passed",
    "Canary at 10%, no errors",
    "Rollout to 100%",
  ];
  return (
    <Window title="platform/api · release">
      <ul className="space-y-2.5 p-5 font-mono text-[12px]">
        {steps.map((s) => (
          <li key={s} className="flex items-center gap-3">
            <span className="grid size-5 place-items-center rounded-full bg-[#e6f6ee] text-[#0f7a4d]">
              ✓
            </span>
            {s}
          </li>
        ))}
        <li className="pt-2 text-muted">Monitoring on · runbook linked · rollback ready</li>
      </ul>
    </Window>
  );
}
