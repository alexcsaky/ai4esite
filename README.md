# Wiser Societies

Landing site for **Wiser Societies** — a field-building community for *AI for epistemics &
coordination*. A project by Proferra and Forethought. The site pitches the vision, maps the field of
tools waiting to be built, and invites founders, researchers and builders to join the community.

## Repository layout

```
web/                     Next.js app (the site)
  src/app/               routes: / (landing), /funding (EOI), api/submit, icon.svg, opengraph-image, robots, sitemap
  src/components/        SiteHeader, Hero, WhyNow, FieldMap, Funders, JoinCall, Resources, SiteFooter, FundingForm
  src/content/site.ts    single source of copy + content model
  public/sketches/       hand-drawn concept sketches (hero, domains, spot)
assets/sketches/         master sketch artwork (mirrored into web/public/sketches)
docs/
  copy/                  locked landing-page copy
  design/                visual direction, sketch style bible, mockups, build log, screenshots
  superpowers/           spec + roadmap
```

## Develop

```bash
cd web
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4
(tokens via `@theme` in `src/app/globals.css`) · type: Instrument Serif + Hanken Grotesk
(self-hosted via `next/font`).

> Turbopack dev note: if a CSS change doesn't show up, delete `web/.next` and restart `npm run dev`
> (the persistent cache can go stale after a `next.config` change).

## Design

The live visual direction is **Luminous** (light-only); see `docs/design/build-log.md` for the
switch and iteration history. The earlier Atelier direction is recoverable at commit `bbded67`.

## Deploy (Vercel)

The Next.js app lives in `web/`, not the repo root.

1. Import the GitHub repo into Vercel.
2. Set **Root Directory = `web`** (Vercel auto-detects Next.js from there).
3. Build command `next build` and output are detected automatically.

### Environment variables

- `SUBMISSION_WEBHOOK_URL` — Slack incoming-webhook URL that receives join + funding form
  submissions (`/api/submit` forwards them). Until it is set, submissions are logged server-side
  only and the visitor still sees the confirmation. Create one at
  https://api.slack.com/messaging/webhooks (pointed at a private channel), then add the var in
  Vercel → Project → Settings → Environment Variables.

## Before launch — TODO

- [ ] Set the real production domain once one exists: `metadataBase` in `web/src/app/layout.tsx`
      and `siteUrl` in `web/src/lib/site-url.ts` (both currently fall back to the Vercel
      production URL, which works fine pre-domain).
- [ ] Set `SUBMISSION_WEBHOOK_URL` in Vercel so form submissions are actually delivered.
- [ ] Confirm `Wiser Societies` is the final name (placeholder per the copy).
