import "server-only";

/**
 * Newsletter sign-up through Zoho Campaigns (brief: "Zoho Campaigns only if keys set"). Active only when
 * all four ZOHO_* variables are set; otherwise the form reports that sign-up is not yet connected and
 * nothing is sent anywhere. The refresh token is exchanged for a short-lived access token per request.
 */

export const newsletterEnabled = () =>
  Boolean(
    process.env.ZOHO_CLIENT_ID &&
      process.env.ZOHO_CLIENT_SECRET &&
      process.env.ZOHO_REFRESH_TOKEN &&
      process.env.ZOHO_CAMPAIGNS_LIST_KEY,
  );

const dc = () => (process.env.ZOHO_DATA_CENTER ?? "in").replace(/[^a-z.]/g, "") || "in";

export async function subscribe(email: string): Promise<"ok" | "not-connected" | "failed"> {
  if (!newsletterEnabled()) return "not-connected";
  try {
    const tokenRes = await fetch(`https://accounts.zoho.${dc()}/oauth/v2/token`, {
      method: "POST",
      body: new URLSearchParams({
        refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
        client_id: process.env.ZOHO_CLIENT_ID!,
        client_secret: process.env.ZOHO_CLIENT_SECRET!,
        grant_type: "refresh_token",
      }),
      cache: "no-store",
    });
    const token = ((await tokenRes.json()) as { access_token?: string }).access_token;
    if (!token) return "failed";
    const params = new URLSearchParams({
      resfmt: "JSON",
      listkey: process.env.ZOHO_CAMPAIGNS_LIST_KEY!,
      contactinfo: JSON.stringify({ "Contact Email": email }),
    });
    const res = await fetch(`https://campaigns.zoho.${dc()}/api/v1.1/json/listsubscribe?${params}`, {
      method: "POST",
      headers: { Authorization: `Zoho-oauthtoken ${token}` },
      cache: "no-store",
    });
    const body = (await res.json()) as { status?: string };
    return res.ok && body.status === "success" ? "ok" : "failed";
  } catch {
    return "failed";
  }
}
