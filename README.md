# Wiser Societies

Landing site for **Wiser Societies** — a field-building community for *AI for epistemics &
coordination*. A project by Proferra and Forethought. The site pitches the vision, maps the field of
tools waiting to be built, and invites founders, researchers and builders to join the community.

## Repository layout

```
web/                     Next.js app (the site)
  src/app/               routes: / (landing), /funding (EOI), icon.svg, robots, sitemap
  src/components/        SiteHeader, Hero, WhyNow, FieldMap, Funders, JoinCall, SiteFooter, FundingForm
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
(tokens via `@theme` in `src/app/globals.css`) · type: Clash Display + Switzer (Fontshare).

> Turbopack dev note: if a CSS change doesn't show up, delete `web/.next` and restart `npm run dev`
> (the persistent cache can go stale after a `next.config` change).

## Design

The visual direction is locked in `docs/design/visual-direction.md`; the reference mockup is
`docs/design/mockups/a-atelier.html`. The autonomous build/iteration history (with screenshots per
checkpoint) is in `docs/design/build-log.md`.

## Deploy (Vercel)

The Next.js app lives in `web/`, not the repo root.

1. Import the GitHub repo into Vercel.
2. Set **Root Directory = `web`** (Vercel auto-detects Next.js from there).
3. Build command `next build` and output are detected automatically; no env vars required yet.

## Before launch — TODO

- [ ] Set the real production domain in `web/src/app/layout.tsx` (`metadataBase`) and in
      `robots.ts` / `sitemap.ts`.
- [ ] Wire the join form (`JoinCall`) and funding form (`FundingForm`) to a real backend
      (e.g. a form service, email, or API route) — they currently show a client-side confirmation
      only.
- [ ] Add an OpenGraph share image (`opengraph-image`) once a final key visual is chosen.
- [ ] Confirm `Wiser Societies` is the final name (placeholder per the copy).
