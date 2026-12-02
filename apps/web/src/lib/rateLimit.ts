import "server-only";
import { headers } from "next/headers";

/**
 * Per-client sliding-window rate limiter for server actions and /api/chat.
 *
 * In-memory, so the limit applies per server instance. That fits the single-region deployment planned
 * for launch. A multi-instance deployment should swap this for a shared store (for example Redis) behind
 * the same function signature.
 */

const buckets = new Map<string, number[]>();
let sweeps = 0;

export async function clientKey(): Promise<string> {
  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  return ip.slice(0, 64);
}

/** Records one hit for `scope` + client. Returns false when the client is over `limit` in `windowMs`. */
export async function rateLimit(scope: string, limit: number, windowMs: number): Promise<boolean> {
  const key = scope + ":" + (await clientKey());
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  // Occasional sweep so idle keys do not accumulate.
  if (++sweeps % 500 === 0) {
    for (const [k, v] of buckets) if (!v.some((t) => now - t < 60 * 60 * 1000)) buckets.delete(k);
  }
  return true;
}
