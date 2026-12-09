# Games launch handoff (corporate site side)

The corporate site launches independently of `games.ideanestx.com`. Until the games site is publicly live, the corporate site:

- hides the "INX Games" footer link (`SITE.sister.games.live: false` in `apps/web/src/config/site.ts`); the link configuration is kept;
- redirects `/games`, `/services/game-development` and `/industries/gaming-software-development` to `/case-studies/unity-mobile-game-development` (`GAME_WORK` in `apps/web/next.config.ts`, currently HTTP 301).

## Needed from the games team before switching

1. Confirmation that `https://games.ideanestx.com` is publicly live (no password or deployment protection), with the launch date and time.
2. Hosting provider and who controls the `games` DNS record (Cloudflare zone `ideanestx.com`), so the record is not changed by two teams.
3. HTTPS working on `games.ideanestx.com`; whether `www.games` or other variants exist.
4. The games site's home page URL and, if any, the page that should receive `/games` traffic (for example a games index).
5. Whether the games site sets its own canonical tags and sitemap (it should, on its own host).
6. Any links back to the corporate site, so both sides point at `https://www.ideanestx.com`.

## Switch steps (corporate repo: one commit on a branch, then the normal preview and production flow)

1. Verify from outside: `curl -sI https://games.ideanestx.com` returns 200 over HTTPS, and the page loads in a normal browser.
2. In `apps/web/src/config/site.ts`, set `sister.games.live` to `true`. The footer link returns.
3. In `apps/web/next.config.ts`, point the three game redirects at the games site (restore `const GAMES = "https://games.ideanestx.com"` and use it in place of `GAME_WORK` for those three entries). Use 301 once the games site is the final destination.
4. Run lint, TypeScript and the production build; check the three redirects and the footer on a preview.
5. Record the change in `BRIEF.md` (next decision number).
6. After the production deploy: confirm the three redirects return 301 to the games site, the footer link resolves, and Search Console shows no new errors over the following days.

## Status-code note

301 is permanent: browsers may cache it indefinitely and search engines move the old URL's signals to the destination. While the destination is expected to change within days, a temporary redirect (302 or 307) avoids visitors' browsers caching the interim case-study destination and tells search engines not to consolidate onto it yet. Switch to 301 once the games site is the final destination.
