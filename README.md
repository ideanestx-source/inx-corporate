# INX website

Monorepo for the INX corporate site (ideanestx.com) and, in a later phase, the games site (games.ideanestx.com).
Read `BRIEF.md` first: it holds the full build brief and every decision made so far.

```
apps/web         Next.js 16 (App Router) corporate site
apps/games       (phase 10, not created yet)
packages/brand   INX logo geometry and SVG assets, shared by both sites
```

## Run it

```
pnpm install
pnpm dev            # http://localhost:3000
pnpm build          # production build
pnpm lint
pnpm typecheck
pnpm format         # Prettier
```

Component library preview: `/styleguide` (not indexed).

## Safety

The site is marked `noindex` until go-live. This repo never touches the live site or DNS.
