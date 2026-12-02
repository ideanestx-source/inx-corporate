"use client";

import Link from "next/link";
import { Fragment, type ReactNode, useRef, useState } from "react";
import { useDialog } from "@/components/shell/useDialog";
import { SITE } from "@/config/site";
import { useUiEvent } from "@/lib/uiEvents";

/**
 * Ask INX (docs/reference-notes.md section 10). Opens only when the visitor asks: from the header, the
 * floating button or an "Ask INX" link. Answers stream from /api/chat and are grounded in site content.
 * The conversation lives in memory for this tab only: no cookies, no storage (decision D44: strictly
 * necessary once opened, so no consent prompt). Handoff to /contact happens only after the visitor
 * confirms in the chat, and the visitor still submits the form themselves.
 */

type Msg = { role: "user" | "assistant"; content: string };
const HANDOFF = /\[\[HANDOFF:\s*([\s\S]+?)\]\]\s*$/;
const STARTERS = [
  "What is the Architecture Sprint?",
  "How does an engagement run?",
  "Which industries do you work in?",
  "Can you provide engineers for my team?",
];

/** Plain text with same-site paths (/how-we-work) turned into links. Nothing is rendered as HTML. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\/[a-z0-9][a-z0-9\-/#]*)/g).map((part, j) =>
            j % 2 && /^\/[a-z0-9]/.test(part) ? (
              <Link key={j} href={part.replace(/[.,;:]+$/, "")} className="chat-link">
                {part}
              </Link>
            ) : (
              part
            ),
          )}
        </Fragment>
      ))}
    </>
  );
}

export function AskInx() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState<"ok" | "not-connected" | "limited">("ok");
  const ref = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  useUiEvent("inx:chat", (d) => {
    if (d.prompt) setInput(d.prompt);
    setOpen(true);
  });
  useDialog(open, ref, () => setOpen(false), { initial: field, lockScroll: false });

  const scroll = () => requestAnimationFrame(() => log.current?.scrollTo({ top: log.current.scrollHeight }));

  async function send(text: string) {
    const q = text.trim().slice(0, 1000);
    if (!q || busy) return;
    const history: Msg[] = [...msgs, { role: "user" as const, content: q }].slice(-11);
    // The API expects the conversation to start with a user turn.
    while (history.length && history[0].role !== "user") history.shift();
    setMsgs([...msgs, { role: "user", content: q }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    scroll();
    const ctrl = new AbortController();
    abort.current = ctrl;
    const put = (content: string) =>
      setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content.replace(HANDOFF, "").trim() || "…" })),
        }),
        signal: ctrl.signal,
      });
      if ((res.headers.get("content-type") ?? "").includes("application/json") && res.ok) {
        // Only the "not connected" reply is JSON; real answers stream as plain text.
        setState("not-connected");
        setMsgs((m) => m.slice(0, -1));
        return;
      }
      if (res.status === 429) {
        setState("limited");
        put("You have sent a lot of messages in a short time. Please wait a few minutes and try again.");
        return;
      }
      if (!res.ok || !res.body) {
        put("Sorry, that message could not be sent. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        put(acc);
        scroll();
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") put("Sorry, the connection was interrupted. Please try again.");
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }

  return (
    <>
      {!open && (
        <button type="button" className="chat-fab" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"
              fill="currentColor"
            />
          </svg>
          Ask INX
        </button>
      )}
      {open && (
        <div ref={ref} className="chat" role="dialog" aria-modal="true" aria-labelledby="chat-h">
          <div className="chat-head">
            <div>
              <h2 id="chat-h" className="chat-title">
                Ask INX
              </h2>
              <p className="chat-sub">Answers from the INX website only</p>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close Ask INX"
              onClick={() => {
                abort.current?.abort();
                setOpen(false);
              }}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div ref={log} className="chat-log" aria-live="polite" aria-busy={busy}>
            {state === "not-connected" ? (
              <div className="chat-note">
                <p>
                  <b>Ask INX is not connected on this preview.</b> No messages are sent anywhere.
                </p>
                <p>
                  For questions about INX, use the <Link href="/contact">contact form</Link> or email{" "}
                  <a href={"mailto:" + SITE.emails.general}>{SITE.emails.general}</a>.
                </p>
              </div>
            ) : msgs.length === 0 ? (
              <div className="chat-hello">
                <p>Ask about INX&rsquo;s services, industries, case studies or how an engagement runs.</p>
                <ul className="chat-starters">
                  {STARTERS.map((s) => (
                    <li key={s}>
                      <button type="button" className="pill" onClick={() => send(s)}>
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              msgs.map((m, i) => {
                const hand = m.role === "assistant" ? HANDOFF.exec(m.content) : null;
                const text = hand ? m.content.replace(HANDOFF, "").trim() : m.content;
                return (
                  <div key={i} className={"chat-msg chat-msg--" + m.role}>
                    <span className="sr-only">{m.role === "user" ? "You said:" : "Ask INX said:"}</span>
                    {text ? <Rich text={text} /> : <span className="chat-typing" aria-label="Writing an answer" />}
                    {hand && !busy && <Handoff summary={hand[1].trim().slice(0, 400)} />}
                  </div>
                );
              })
            )}
          </div>

          {state !== "not-connected" && (
            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <textarea
                ref={field}
                id="chat-input"
                className="chat-input"
                rows={2}
                maxLength={1000}
                placeholder="Ask a question about INX"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
              />
              <button type="submit" className="btn btn-primary btn-sm" disabled={busy || !input.trim()}>
                {busy ? "Answering…" : "Send"}
              </button>
            </form>
          )}
          <p className="chat-disclaimer">
            AI answers can be wrong; check important details with INX. Don&rsquo;t share confidential or
            personal information. Messages are processed by Anthropic and are not stored by this site.
          </p>
        </div>
      )}
    </>
  );
}

function Handoff({ summary }: { summary: string }): ReactNode {
  return (
    <div className="chat-handoff">
      <p className="chat-handoff-k">Summary for the INX team</p>
      <p>{summary}</p>
      <Link className="btn btn-primary btn-sm" href={"/contact?summary=" + encodeURIComponent(summary)}>
        Continue to the contact form <span className="arr" aria-hidden="true">→</span>
      </Link>
      <p className="chat-handoff-fine">Nothing is sent until you submit the form yourself.</p>
    </div>
  );
}
