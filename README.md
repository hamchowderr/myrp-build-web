# myRP.build — marketing website

The public marketing home for **myRP.build**: a Windows desktop app that turns
plain-English prompts into production-ready **ox_overextended** FiveM resources,
written straight to your server. The site's job is to convert a visitor into a
**download** and grow the owned audience ahead of the GTA-6 PC RP window.

Static marketing site only — **no auth, no payments, no backend.** Accounts,
subscriptions, and usage all live inside the desktop app, not here.

Stack: **Next.js 16 (App Router) · TypeScript · Tailwind v4 · shadcn/ui
(new-york) · MDX**, deployed on **Vercel** (SSG/SSR static).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Source-derived content (the defining principle)

The site is **factual by construction**: its marketing content is *derived from
the real `myrp-build` desktop app source*, not hand-written copy that can drift.
A generator reads the app repo and emits typed data files; the marketing
sections render from those files.

```
scripts/generate-content.mjs   ── reads the app repo, emits ──▶   src/data/*.ts
```

Run it whenever the app changes:

```bash
# app repo defaults to ../myrp-build; override with MYRP_BUILD_APP_PATH
npm run generate:content
```

The generated `src/data/*.ts` files are **committed**, so the Vercel build does
**not** need the app repo present — only the generator does. The generator
*throws* if a source anchor it parses has moved, so content drift is caught
loudly rather than going stale.

### Source-of-truth map

| Data file (`src/data/`) | Derived from (in the `myrp-build` app repo) |
|---|---|
| `plans.ts` | Limits from `supabase/migrations/20260101000004_rpcs.sql` (`plan_limit()` RPC); prices + labels from `src/renderer/src/screens/settings/SubscriptionSection.tsx` (`TIERS`, `PLAN_LABEL`) |
| `features.ts` | The "deep expertise in" capability list in `src/main/mastra/prompt.ts` (the FiveM system prompt) |
| `ox-modules.ts` | The ox-ecosystem line in `src/main/mastra/prompt.ts` |
| `examples.ts` | `skills/*/SKILL.md` frontmatter (resource-building skills: carwash, garage, job, …) |
| `meta.ts` | Generation timestamp + source list (auto) |

`src/data/types.ts` is hand-written (the schema); the rest are generated — **do
not hand-edit the generated files**, change the generator or the app source.

## Project layout

```
src/
  app/            routes (landing, /pricing, /download, /docs, /blog, legal),
                  metadata files (sitemap, robots, manifest, opengraph-image)
  components/     site shell (header/footer/theme), ui/ (shadcn primitives),
                  sections/ (landing + page sections)
  data/           generated content data layer (see above)
  lib/            site config, analytics events, cn util, OG renderer
  mdx-components.tsx   global MDX styling for docs + blog
scripts/
  generate-content.mjs   the content generator
```

## Configuration

Open questions are isolated in `src/lib/site.ts` (download URL, community links).
The newsletter form is provider-agnostic — set `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`
to a provider form action (Buttondown / Loops / ConvertKit) to wire it up; until
then it confirms locally so the funnel is testable.

## Deploy

Hosted on Vercel. Production promotion + custom-domain DNS (`myrp.build`) are
intentionally human-gated.
