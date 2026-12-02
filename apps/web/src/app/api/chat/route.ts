import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/chatContext";
import { rateLimit } from "@/lib/rateLimit";

/**
 * Ask INX endpoint (docs/reference-notes.md section 10). POST { messages: [{ role, content }] } and get the
 * answer back as a plain-text stream. Grounded only in site content (lib/chatContext.ts).
 *
 * Guards: same-origin check, per-client rate limit (20 messages per 10 minutes), message count and length
 * caps, output token cap. Without ANTHROPIC_API_KEY it returns 503 so the panel can show "not connected".
 * The key is read only here, on the server; it never reaches the browser.
 */

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
/** Models that accept server-side refusal fallbacks ("default" routing by refusal category). */
const FALLBACK_MODELS = new Set(["claude-sonnet-5-5", "claude-opus-5-5", "claude-opus-5", "claude-fable-5-1", "claude-fable-5-2"]);
const MAX_TURNS = 12;
const MAX_USER_CHARS = 1000;
const MAX_ASSISTANT_CHARS = 4000;

type Turn = { role: "user" | "assistant"; content: string };

const json = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

function parse(body: unknown): Turn[] | null {
  if (!body || typeof body !== "object") return null;
  const msgs = (body as { messages?: unknown }).messages;
  if (!Array.isArray(msgs) || msgs.length === 0 || msgs.length > MAX_TURNS) return null;
  const out: Turn[] = [];
  for (const [i, m] of msgs.entries()) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    const expected = i % 2 === 0 ? "user" : "assistant";
    if (role !== expected || typeof content !== "string") return null;
    const text = content.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
    if (!text || text.length > (role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS)) return null;
    out.push({ role: expected, content: text });
  }
  return out[out.length - 1].role === "user" ? out : null;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return json(403, "forbidden");
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json(415, "unsupported");

  // Not an HTTP error: the panel shows its "not connected" state and the browser console stays clean.
  if (!process.env.ANTHROPIC_API_KEY)
    return Response.json({ connected: false }, { headers: { "Cache-Control": "no-store" } });
  if (!(await rateLimit("chat", 20, 10 * 60 * 1000))) return json(429, "rate-limited");

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > 64_000) return json(413, "too-large");
    body = JSON.parse(raw);
  } catch {
    return json(400, "invalid");
  }
  const messages = parse(body);
  if (!messages) return json(400, "invalid");

  const client = new Anthropic({ maxRetries: 1, timeout: 60_000 });
  const fallback = FALLBACK_MODELS.has(MODEL);
  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 1024,
      output_config: { effort: "low" },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
      ...(fallback ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
    },
    { signal: req.signal },
  );

  const encoder = new TextEncoder();
  const body$ = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\nI can't help with that. For questions about INX, please contact us at /contact."));
        }
      } catch (error) {
        const msg =
          error instanceof Anthropic.RateLimitError
            ? "The assistant is busy right now. Please try again in a minute."
            : "Sorry, the assistant could not answer just now. Please try again, or use /contact.";
        if (!(error instanceof Anthropic.APIUserAbortError)) controller.enqueue(encoder.encode("\n\n" + msg));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body$, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
