# Build log — Wiser Societies site

> A running record of the autonomous build/iteration session so Alex can review what happened,
> see each checkpoint, and revert to any point. Each checkpoint = a git commit (pushed to
> `origin/main`). Screenshots live in `docs/design/build-screens/`.
>
> **Goal:** port the locked "Atelier" direction (`docs/design/mockups/a-atelier.html`,
> spec in `docs/design/visual-direction.md`) into the real Next.js build in `web/`, faithfully and
> polished, then iterate on quality — checkpointing at each stable state. Once solid, explore freer
> directions/features, checkpointing between each so they can be compared.
>
> **How to review:** `git log --oneline` to see checkpoints; `git checkout <hash>` or
> `git revert`/`git reset` to a chosen one. Screenshots below mirror each checkpoint.

---

## Checkpoint 0 — Faithful port (safe revert point)
**Screenshot:** `build-screens/cp0-faithful-port.png`

The whole approved page ported from the mockup into real Next.js components:

- **Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind v4 (tokens via `@theme`) · TS.
- **Type:** Clash Display (display) + Switzer (body) via Fontshare, loaded with `@import` in
  `globals.css`.
- **Components** (`web/src/components/`): `SiteHeader`, `Hero`, `WhyNow` (+ 4 pillars), `FieldMap`
  (4 domains, alternating image sides, editorial tool lists — no chips), `Funders`, `JoinCall`
  (dark anchor + inline form with confirmation state), `SiteFooter`. All driven by
  `web/src/content/site.ts`.
- **Styles:** all section CSS ported into `globals.css` against the locked tokens; page-level paper
  grain; light-with-dark-anchor rhythm (dark closing call).

**Notable fixes during the port**
- Manual `<head>` in `layout.tsx` broke Next 16 / React 19 automatic CSS injection (page rendered
  completely unstyled). Removed it; fonts now load via CSS `@import`.
- Configured `images.qualities = [75, 95]` in `next.config.ts` (hero uses quality 95).

**Verified:** `npm run build` clean (TypeScript + static generation pass); dev render matches the
mockup at desktop width.

### Backlog from here
1. Responsive pass (tablet / mobile) + fix any breakpoints.
2. Quality hardening: a11y (labels, focus states, semantics, reduced-motion), image sizing/perf,
   metadata/OpenGraph, favicon, lint green.
3. Polish: scroll-reveal motion, micro-interactions, spacing/type refinements, dark-section finish.
4. Stretch: funding EOI footer page, sketch-consistency pass, deployment prep (Vercel).
5. Freer exploration (alternate directions/features), checkpointed for comparison.
