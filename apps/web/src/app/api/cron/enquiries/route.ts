import { alertStuck, recoverFromSheet, retryPending } from "@/lib/enquiries";

/**
 * Daily enquiry job (vercel.json "crons"; Vercel Hobby runs it once a day, so this is a safety net, not
 * instant delivery). Retries pending or failed deliveries under a lease, imports sheet rows the database
 * missed, then alerts the team about deliveries still failing after the retry limit.
 *
 * Vercel sends "Authorization: Bearer $CRON_SECRET"; the same header triggers it manually for testing.
 * Responses carry counts only.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: "not-configured" }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ error: "unauthorized" }, { status: 401 });

  const retried = await retryPending();
  const recovered = await recoverFromSheet();
  const alerted = await alertStuck();
  return Response.json(
    { retried, recovered, alerted },
    { headers: { "Cache-Control": "no-store" } },
  );
}
