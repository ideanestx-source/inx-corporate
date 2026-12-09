import { alertStuck, recoverFromSheet, retryPending } from "@/lib/enquiries";
import { inspect, selftest } from "@/lib/enquirySelftest";

/**
 * Daily enquiry job (vercel.json "crons"; Vercel Hobby runs it once a day, so this is a safety net, not
 * instant delivery). Retries pending or failed deliveries under a lease, imports sheet rows the database
 * missed, then alerts the team about deliveries still failing after the retry limit.
 *
 * Vercel sends "Authorization: Bearer $CRON_SECRET"; the same header triggers it manually for testing.
 * Responses carry counts only. `?selftest=1` runs the Preview integration self-test and `?inspect=1`
 * lists recent enquiry statuses without personal data (both 404 on Production).
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: "not-configured" }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ error: "unauthorized" }, { status: 401 });
  const noStore = { "Cache-Control": "no-store" };

  // Preview-only QA tools: the integration self-test and a no-personal-data view of recent enquiries.
  const q = new URL(req.url).searchParams;
  if (q.get("selftest") === "1" || q.get("inspect") === "1") {
    if (process.env.VERCEL_ENV === "production")
      return Response.json({ error: "not-found" }, { status: 404 });
    const body = q.get("selftest") === "1" ? await selftest() : await inspect();
    return Response.json(body, { headers: noStore });
  }

  const retried = await retryPending();
  const recovered = await recoverFromSheet();
  const alerted = await alertStuck();
  return Response.json({ retried, recovered, alerted }, { headers: noStore });
}
