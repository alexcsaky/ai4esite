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

---

## Checkpoint 1 — Responsive + hardening + motion
**Screenshots:** `build-screens/cp1-desktop.png`, `build-screens/cp1-mobile.png`

- **Responsive:** refined breakpoints — pillars 2-col ≤900px then 1-col ≤560px; hero / funders /
  call stack; field-map rows stack (image above text); footer reflows (brand full-width, doodle
  hidden); tighter gutters ≤560px. Verified at 390px and 1366px.
- **Accessibility:** semantic `<main>`, skip-to-content link, `:focus-visible` outlines (honey on
  dark sections), `aria-label`s on all form fields, decorative images `alt=""`, reduced-motion
  respected.
- **Motion:** no-JS scroll-reveal via CSS scroll-driven animations (`animation-timeline: view()`),
  gated behind `@supports` + reduced-motion so unsupported browsers just show content. Hero keeps
  its load-stagger.
- **Metadata:** OpenGraph + Twitter card, themeColor, metadataBase (PLACEHOLDER domain — update
  before launch). On-brand SVG favicon (`app/icon.svg`: terracotta/honey diamond spire).
- **Config:** `images.qualities = [75, 95]` (clears the dev image-quality warning).

**Verified:** `npm run lint` clean · `npm run build` clean.

**Dev note:** Turbopack's persistent cache (`web/.next`) can serve stale CSS after a mid-run
`next.config` restart. If a CSS edit doesn't appear, delete `web/.next` and restart `npm run dev`.

---

## Checkpoint 2 — Funding EOI page + cross-page nav
**Screenshot:** `build-screens/cp2-funding.png`

- **New `/funding` route:** a light inner page with an expression-of-interest form
  (`FundingForm` client component) for builders who want funding. On-brand styling (`.form-light`),
  and deliberately accurate copy — "an expression of interest, not an application for committed
  funding" — per the spec's accuracy guardrail (never imply money is committed). The footer
  "Funding" link now points here.
- **Cross-page nav:** header (wordmark, nav, join) and footer links converted to `next/link` with
  root-anchored hrefs (`/#vision`, `/#field`, `/#resources`, `/#join`) so they navigate correctly
  from any route, including `/funding`.

**Verified:** `npm run lint` clean · `npm run build` clean (routes: `/`, `/funding`, `/icon.svg`).

---

## Checkpoint 3 — Deployment prep + SEO
- **SEO routes:** `robots.ts` and `sitemap.ts` (`/` and `/funding`). Both use the placeholder
  domain (flagged to update before launch).
- **README.md** (repo root): project overview, repo layout, dev commands, Vercel deploy
  instructions (**Root Directory = `web`**), Turbopack cache note, and a pre-launch TODO list
  (real domain, wire the forms to a backend, OG share image, confirm the name).

**Verified:** `npm run build` clean (now also generates `/robots.txt`, `/sitemap.xml`).

> Pre-launch TODOs are tracked in `README.md`. The forms currently show a client-side confirmation
> only — no backend submission yet.

---

# Exploration phase
> Faithful base is locked at CP0–CP3. From here, tasteful enhancements / new directions, each its
> own checkpoint so they can be compared and individually kept or reverted.

## Checkpoint 4 — Polish & atmosphere
**Screenshot:** `build-screens/cp4-polish-desktop.png`

- **Sticky header:** now `position: fixed`, transparent over the hero, and fades in a translucent
  paper bar (blur + hairline + soft shadow) once scrolled past 24px. `SiteHeader` became a client
  component with a passive scroll listener. Explicit `rgba(250,246,239,0.88)` background so the nav
  stays legible even over the dark sections.
- **Field-map index numerals:** `01`–`04` prefix each domain's cluster label, tying the four field
  domains to the four pillars in §2.
- **Micro-interactions:** domain sketches lift gently on hover; "Go deeper" arrows nudge on hover.

**Verified:** `npm run lint` clean · `npm run build` clean.

## Checkpoint 5 — Dark cinematic hero (ALTERNATIVE direction — compare with CP4)
**Screenshot:** `build-screens/cp5-hero-dark.png`

This is a **direction choice for you to compare**, not a strict improvement:

- Swaps the hero to the dark immersive treatment (the `hero-dark` sketch, night background, warm
  radial glow, white headline) — the runner-up "Drafting Table" feel. The page atmosphere becomes
  **dark bookends** (dark hero at top + dark closing call at bottom, light body between) instead of
  CP4's light-with-one-dark-anchor.
- Header adapts via a new `overlayDark` prop: light nav text + light "Join the community" pill over
  the dark hero, reverting to the paper bar once scrolled. Only the home page passes `overlayDark`;
  `/funding` stays light.

**To keep the LIGHT hero instead:** revert this commit (`git revert <hash>` or reset to CP4). CP4 is
the light-hero version; CP5 is the dark-hero version. Everything else is identical.

**Verified:** `npm run lint` clean · `npm run build` clean.

> Heads-up on the screenshots: full-page captures can look blank in the middle because the CSS
> scroll-reveal keeps below-fold sections at `opacity: 0` until they scroll into view. Real
> scrolling reveals them normally (content verified intact). Section-level screenshots are captured
> after scrolling, so they show correctly.

## Checkpoint 6 — Hero variant toggle (default = light)
**Screenshot:** `build-screens/cp6-hero-light-default.png`

- The hero treatment is now a **one-line config flag**: `heroVariant` in `src/content/site.ts`
  (`"light" | "dark"`). Default `"light"` (your chosen "light with dark anchors"). Set it to
  `"dark"` to get CP5's cinematic hero — `Hero` swaps the sketch + styling and the header's
  `overlayDark` flips automatically.
- Supersedes CP5's hard-coded dark hero: both directions now live behind one switch, and **HEAD
  defaults to light**.

**Verified:** light hero on desktop + mobile (fixed header clears content) · `npm run lint` clean ·
`npm run build` clean.

---

# Session summary & how to review

**Current state (HEAD):** light hero (your stated preference), the full landing page + a `/funding`
page, hardened and polished, building and linting clean, pushed to `origin/main`.

**Checkpoints (newest first), each a pushed commit:**

| CP | What | Notes |
|----|------|-------|
| 6 | Hero variant toggle | current HEAD; default light |
| 5 | Dark hero variant | set `heroVariant="dark"` to use; see `cp5-hero-dark.png` |
| 4 | Polish | sticky header, field numerals, hover micro-interactions |
| 3 | Deploy prep + SEO | robots, sitemap, README |
| 2 | Funding page + nav | `/funding` EOI form, cross-page `next/link` |
| 1 | Responsive + a11y + motion + metadata | breakpoints, focus states, scroll-reveal, OG, favicon |
| 0 | Faithful port | **safe revert point** |

**To compare or roll back:** `git log --oneline`, then `git checkout <hash>` to preview a checkpoint
or `git revert <hash>` to undo one specific layer. Per-checkpoint screenshots are in
`docs/design/build-screens/`.

**Decisions waiting on you:**
- **Hero:** light (default) vs dark — flip the one `heroVariant` string.
- **Scroll-reveal motion** (CP4): kept, gated behind `@supports` + reduced-motion so it degrades
  gracefully. Remove the scroll-reveal block in `globals.css` if you'd rather not have it.

**Before launch** (tracked in `README.md`): set the real domain (`metadataBase`, robots, sitemap),
wire the join + funding forms to a backend (currently client-side confirmation only), add an OG
share image, confirm the "Wiser Societies" name.

**Run locally:** `cd web && npm run dev` → http://localhost:3000.

---

## Checkpoint 7 — Full light/dark theme + spacing fixes
**Screenshots:** `build-screens/cp7-light-full.png`, `cp7-dark-full.png`, `cp7-dark-mobile.png`
(Addresses Alex's feedback: dark mode now themes the whole page with a toggle + system detection,
and the spacing problems are fixed.)

### Theming — whole page, with a toggle + system detection
- Added **`next-themes`**: `data-theme` on `<html>`, `defaultTheme="system"`, `enableSystem`,
  no flash on load. A sun/moon **ThemeToggle** in the header; the choice **persists**
  (localStorage), and the **initial theme follows the OS preference**.
- Dark mode is fully **token-driven**: light/dark values for paper, paper-deep, ink, ink-soft,
  line, surface, night, and accents (terracotta/honey/teal/sage brightened for dark). Header, hero,
  sections, forms and footer all flip via the tokens — no per-component dark code.
- **Hero follows the theme**: light sketch on warm paper, or the dark sketch on night, swapped via
  CSS (no flash, no flag).
- The sketches are drawn for warm paper, so in dark mode the domain / funders / footer artwork sits
  on a **paper panel** (reads like framed sketches on a dark wall). The dark hero uses its own dark
  artwork and needs none.

### Spacing fixes
- **Hero:** the tall portrait sketch forced a **297px** gap below the header; capped the image
  height (→520px) so the headline now sits **~67px** below the header. Hero height 1113→**676**.
- **Pillars:** converted from left-flush bordered columns to **four evenly-padded cards with gaps**
  (fixes "not centred in their squares").
- **Funders:** capped the oversized image (**712→400px**) and tightened padding/columns; band
  height 848→**516**.
- **Call:** pulled the build-here sketch **up and smaller** so it sits near the text and in line
  with the form (was dangling ~165px below it).
- Removed the `heroVariant` flag and `overlayDark` prop (superseded by the theme system).

**Verified:** light + dark, desktop + mobile; toggle flips + persists + system-detects; `npm run
lint` clean · `npm run build` clean.

---

## Exploration — five alternative directions (standalone concepts)
**Gallery:** `docs/design/concepts/index.html` · **Screenshots:** `build-screens/concept-1..5.png`

Same content + artwork as the live site, five very different aesthetics / layouts / features, so
Alex can see whether another avenue is worth taking. Built as standalone single-file HTML (fastest
way to push five distinct looks; not wired into the Next build). Serve the repo root
(`python -m http.server 8099`) and open `…/docs/design/concepts/index.html`.

1. **Terminal / engineer** (`1-terminal.html`) — dark IDE, monospace (IBM Plex Mono), scan-lines;
   field map = expandable `field/` directory tree; CLI-style join form.
2. **Editorial / magazine** (`2-editorial.html`) — Fraunces + Newsreader, broadsheet columns, drop
   cap, pull quotes; field map = numbered "Contents" index; masthead + colophon.
3. **Brutalist / Swiss** (`3-brutalist.html`) — Archivo black, oversized uppercase type, hard 3px
   grid, electric-blue accent, hover-invert cells, marquee strip.
4. **Product / dashboard** (`4-dashboard.html`) — Plus Jakarta Sans, teal; sticky scroll-spy
   sidebar, stat row, tabbed field-map explorer. Frames it as a platform.
5. **Cinematic / immersive** (`5-cinematic.html`) — Bricolage Grotesque, full-bleed dark,
   scroll-driven full-height domain scenes with glowing artwork plates, side progress rail.

The current "Atelier" build remains the baseline (CP7) at `localhost:3000`.

### Round-1 verdict (Alex)
Liked: **Editorial (2)**, **Cinematic (5)**, and Atelier baseline. Maybe/too engineering: Terminal
(1). Not a fit: Brutalist (3), Dashboard (4).

## Exploration round 2 — five new sophisticated directions
**Gallery:** `docs/design/concepts/index.html` · **Screenshots:** `build-screens/concept-6..10.png`

Five fresh directions staying firmly in the mature / credible lane (no stark, product-y or "techy"
looks), each distinct from the kept three and from each other:

6. **Institutional / observatory** (`6-institutional.html`) — Spectral + Libre Franklin, muted bone
   / oxblood, utility bar, Fig. captions; field map as a catalogued **register** of open work.
7. **Luminous / dawn** (`7-luminous.html`) — Instrument Serif + Hanken, soft warm **gradient
   atmosphere**, airy, abundance-forward; sketches float on halos.
8. **Cartographic / atlas** (`8-cartographic.html`) — graph-paper grid, compass, coordinate ticks;
   field map as a **surveyed chart** of four sectors (mono used only for coordinates).
9. **Gallery / exhibition** (`9-gallery.html`) — Cormorant Garamond, white-cube, generous space;
   field map as an **exhibition of four framed works** with wall-label placards.
10. **Almanac / field journal** (`10-almanac.html`) — Playfair + Lora, warm bound-book with
    running heads, drop caps, **marginalia** and numbered **Plates**.

### Round-2 verdict (Alex)
Liked: **Institutional (6)** and **Luminous (7)**. Also asked for genuinely novel directions
*specific to this project* rather than reused web archetypes.

## Exploration round 3 — concept-led directions (rooted in the subject)
**Gallery:** `docs/design/concepts/index.html` · **Screenshots:** `build-screens/concept-11..15.png`

Aesthetics derived from what the project *is* — epistemics & coordination — not from generic web
genres:

11. **Calibrated** (`11-calibrated.html`) — the forecaster's interface. Fan-chart projection,
    sparkline small-multiples, **maturity gauges** per domain. Epistemics as honest data-elegance.
12. **The Annotated Edition** (`12-annotated.html`) — *Community Notes as an aesthetic*: the
    manifesto read "with receipts", live **margin annotations** (sources, status ✓, the funding
    honesty note). Ties to collective epistemics / provenance.
13. **Signal** (`13-signal.html`) — *clarity from noise*: a masked noise overlay, a waveform, a
    luminous **lens**, signal-strength readouts per channel. Dark, dramatic.
14. **Common Ground** (`14-common-ground.html`) — *coordination geometry*: four tiles that
    **tessellate** into one whole around a central Schelling hub; a positive-sum **payoff matrix**.
15. **Orrery** (`15-orrery.html`) — *celestial sense-making*: an **orrery** of orbiting bodies,
    domains as glowing planet-roundels, night-navy + brass (no AI-purple).

### Round-3 verdict (Alex)
Liked: **Common Ground (14)** and **Orrery (15)**. Asked for a wilder round — wacky / weird /
maximally different — for full range.

## Exploration round 4 — wild cards
**Gallery:** `docs/design/concepts/index.html` · **Screenshots:** `build-screens/concept-16..20.png`

Deliberately unconventional, far from everything prior:

16. **Abundance** (`16-abundance.html`) — maximalist riso-collage: stickers, halftone, hard
    drop-shadows, multicolour Syne type. Joyful overload.
17. **Tomorrow-Land** (`17-tomorrowland.html`) — 1970s space-age retro-futurism: sunburst
    backgrounds, arched portholes, mission cards, warm browns/mustard.
18. **The Arcana** (`18-arcana.html`) — tarot/oracle: Cinzel gold on midnight, the four domains as
    **major arcana** cards (The Guardian / Witness / Seer / Diplomat).
19. **Mycelium** (`19-mycelium.html`) — a bioluminescent **living ecosystem**: organic node network,
    glowing blob-cells, "tools to grow / taken root / which will you grow?".
20. **Legal Tender** (`20-legal-tender.html`) — engraved **banknote** of a wiser state: guilloché
    texture, wax seal, serial numbers, the field in four "denominations · redeemable for".

### Round-4 verdict (Alex)
Liked the wild cards broadly ("these are awesome"). Asked for even more — wackier, conceptual, and
now with **animation / interactivity** welcome.

## Exploration round 5 — kinetic & interactive
**Gallery:** `docs/design/concepts/index.html` · **Screenshots:** `build-screens/concept-21..25.png`
(static frames only — the motion is the point; open them live)

The concept itself moves:

21. **Dialogue** (`21-dialogue.html`) — the site is a **conversation** with a wise AI (the refined
    robot): typewriter reveal, message bubbles, the field map delivered in-chat, the join form as
    the AI's final message.
22. **Murmuration** (`22-murmuration.html`) — a live **boids flocking** canvas across a dusk sky;
    coordination with no leader, made literal.
23. **The Mechanism** (`23-mechanism.html`) — working **clockwork**: interlocking brass gears that
    turn (CSS), each domain a cog with its sketch in the hub. (Gears use `currentColor` so the fills
    survive `<use>` shadow trees.)
24. **Broadcast 2035** (`24-broadcast.html`) — a **dispatch from a wiser future** with a live news
    **ticker** + chyron lower-thirds; framed clearly as aspirational, not claimed.
25. **Kinetic Manifesto** (`25-kinetic.html`) — Jenny-Holzer-style scrolling **LED truisms** on
    black (multiple counter-moving marquees); the manifesto as moving light.

---

## Direction switch — "Luminous" is now the live site (replaces Atelier)

Alex chose **Luminous** (concept 7) as the production direction. Re-skinned the real Next.js app in
`web/` **in place** (kept the content model, forms, `/funding`, SEO, a11y, responsive — only the
presentation layer changed). Ported from `docs/design/concepts/7-luminous.html`.

**Decisions:** light-only (theme toggle + dark mode removed) · editorial **marker list** for tools
(not the concept's pill chips, per the earlier steer away from chips) · **kept** the per-domain
Go-deeper research links (the concept had dropped them) · kept the locked `site.ts` copy.

**Changes**
- **Type:** Instrument Serif (display, italic accents) + Hanken Grotesk (body); Google Fonts
  `@import` replaces Fontshare.
- **Palette / atmosphere:** cream `#fff9f2`, coral primary, fixed radial "sky" blooms behind all
  content (replaces the paper-grain overlay). The four accent slots map to coral / teal / gold / rose.
- **Hero:** re-centred; big serif headline with italic-coral "wiser"; single light sketch on a radial
  glow (dropped the dual light/dark sketch logic).
- **Pillars:** frosted-glass cards with numbered colour dots.
- **Field map:** soft per-domain halos behind each sketch; marker list + Go-deeper kept.
- **Funders:** centred (dropped the side sketch, per the concept).
- **Call:** the dark anchor became a **light gradient panel** with the join form.
- **Theme system removed:** deleted `Providers.tsx` + `ThemeToggle.tsx`, unwired `next-themes` from
  `layout.tsx`, single light `themeColor`. New `src/lib/emphasis.tsx` renders the italic accent word
  from the `site.ts` copy.

**Verified:** `npm run build` clean (TypeScript + all routes static) · desktop + mobile render match
the concept. (Scroll-reveal kept; full-page screenshots need the reveal neutralised to show
below-fold sections.)

**Atelier** (CP0–CP7) remains recoverable at commit `bbded67` and as `docs/design/concepts/`.

## Polish batch — fixes 1–13 + experiments A–D (visual analysis round)

A comprehensive visual/copy/structure review produced 13 confirmed fixes and 4 approved
experiments, shipped together.

**Fixes**
- Nav "Resources" + footer "Resources library" pointed at the footer itself; now target the new
  resources section. Footer "Careers" (dead `#`) removed; "Contact" points at the join form.
- Cluster labels ("Angels on the shoulder →") are now real links to the Forethought pages
  (`clusterUrl` was in the data but unused). "Wide open… Get in touch →" links to `#join`.
- Pillar number chips: teal/honey/rose deepened (`--teal-deep #3f8d83`, `--honey-deep #b08220`,
  `--rose-deep #c26057`) so white numerals are legible.
- OG share image: 1200×630 card (sky blooms + headline + hero art) at
  `web/src/app/opengraph-image.png`, rendered from an HTML template via Playwright. Placeholder
  `metadataBase` (wisersocieties.org) removed — Next falls back to the Vercel production URL, so
  unfurls resolve on the live deployment; robots/sitemap use the same fallback via
  `src/lib/site-url.ts`.
- Forms now POST to `/api/submit`, which forwards to a Slack incoming webhook
  (`SUBMISSION_WEBHOOK_URL`); soft-success + server log until the env var is set. Join form
  "I am a…" is now required; sending/error states added.
- Favicon recoloured to Luminous (ink + terracotta diamonds on paper); default Next `favicon.ico`
  and starter SVGs deleted. Em-dashes removed from alt text and the funding page title (house
  style). `scroll-margin-top` keeps anchor targets clear of the sticky header. Nav links now
  visible down to 560px (hidden only on phones).

**Experiments**
- **A — Resources library:** new `#resources` section before the footer; the four domains'
  Go-deeper links grouped by domain.
- **B — Expandable tools:** each "Tools to build" item is a native `<details>` disclosure with a
  one-line concept description (new `Tool` type in `site.ts`); +/× affordance, no JS.
- **C — Paper grain:** faint SVG `feTurbulence` noise overlay (`body::after`, multiply, 5%) over
  the sky blooms.
- **D — Per-domain accents:** `--accent-deep` per `.d-*` class drives cluster label, tool markers
  and shipping dots (terracotta / teal / honey / rose per domain).

**Verified:** eslint + `next build` clean; desktop/mobile screenshots; join form E2E (confirm
state) and `/api/submit` 200 path.

## Typography pass + ambient experiments

- **Wrapping:** `text-wrap: balance` on headings/display lines, `text-wrap: pretty` on paragraphs.
- **Measure:** `.lede` capped at 62ch (the why-now/funders ledes were running 73–78 chars/line).
- **Punctuation:** typographic apostrophes throughout site copy.
- **Why-now rhythm:** body split into two paragraphs with "It’s possible *now*." pulled out as a
  serif display line (`.why-pullout`, accent on "now"); same words, reordered punchline.
- **Running-text accents:** hero subtitle carries serif italics on "think" / "cooperate"
  (`.lede em / .hero-lede em` style, inherit colour).
- **Dividers:** three-diamond separators (rose/terracotta/honey) between why→field and
  field→funders, echoing the favicon and tool markers.
- **Motion:** sky blooms drift very slowly (80s alternate, transform-only, oversized canvas);
  the "you" in "Which one will *you* build?" cycles through the four domain colours (14s).
  Both inside `prefers-reduced-motion: no-preference`.

## "The Masterplan" — local redesign exploration (parked, lives outside the repo)

A from-scratch redesign exploration (June 2026, Claude Fable 5) produced **"The Masterplan"**: the
field presented as a civic district plan. Four tinted districts on a figure-ground city map;
shipping tools as solid buildings, the fifteen unbuilt tools as dashed plots ("yours to build",
claiming one pre-fills the join form), the join section as the commons. Counts computed from
data so the plan cannot overstate.

Built as a complete standalone static site (no framework) and deliberately kept **out of this
repo**: it lives at `..\masterplan-site\` next to the repo, with a README covering the concept,
the bake-off decisions (what was rejected and why), and how to run it
(`python -m http.server 8123`). Parked for a future decision; porting path mirrors the Luminous
switch (presentation layer only, `site.ts` content model unchanged).

## Copy feedback round (11 June 2026)

External feedback batch worked through point by point, informed by two confidential strategy
memos + Lizka's notes (gitignored PDFs in `docs/`, never quote on-site) and a verbatim capture of
the five Forethought design-sketches pages (`docs/reference/forethought-sketches/`, public, the
copy-tone reference).

- **Hero subtitle** tightened to "AI can help us *think*, *decide*, and *cooperate*. Help us pull
  society toward a more sensible, abundant future."
- **Section 2 rewrite** ("this is weak, focus on what we're trying to build"): heading now
  "What a wiser civilisation runs on"; affirmative lead, productivity contrast demoted to a
  public-goods explanation ("the market won't supply them on its own"); para 2 ends "It waits
  for builders." Pillar lead-in cut.
- **Pillar cards cut entirely**: with the field map directly below, the grid was a thinner
  duplicate of the same four domains. Section 2 is now a pure text manifesto; the compound line
  moved to the field-map close (`.field-closing-lead` above "Which one will *you* build?").
  `pillarBlurb` removed from the content model.
- **Field-map framing** ("CTA reads as build-the-field, not build-the-tools"): heading now
  "These tools are waiting to be built"; the field is no longer the build object.
- **"Cognitive sovereignty" → "Wiser decisions"** (feedback: name didn't capture
  angels-on-the-shoulder): outcome-named like the other pillars; map blurb now the
  decisions-gap framing "from daily life to the situation room" (high-stakes span, not just
  consumer coaching). Renamed in site metadata + funding page too; internal id and sketch
  filename unchanged.

Open items for next round: Lizka-derived additions (open-opportunities links: MATS, FLF
fellowship, funding calls; expanded resources/writing list — Resources section still DRAFT),
tone pass on remaining card blurbs, larger visual changes (next session, design-before-build).

**Verified:** dev-server recompiles clean, manual localhost review of each change. Noted in dev:
Next flags the first field-map sketch as LCP; consider `loading="eager"` on it.

## Visual proof round (11 June 2026)

Spec: `docs/superpowers/specs/2026-06-11-visual-proof-design.md`. Plan:
`docs/superpowers/plans/2026-06-11-visual-proof-round.md`. Theme: replace asserted credibility
with shown credibility.

- **Hero**: commissioned panorama cut. In its place a proof strip ("With support and research
  from": Forethought + Longview Philanthropy, Future of Life Foundation, SAIF, Survival and
  Flourishing Fund) and a clickable band of four Forethought sketch thumbnails deep-linking to
  the field-map domains.
- **Field map**: the four commissioned domain images cut; cards now run Forethought's overview
  montages, and every tool with a published sketch shows it inside its expandable entry
  (14 of 15 tools). All sketches self-hosted in `web/public/sketches/forethought/` (downloaded
  from their Contentful CDN, large ones resized to w=1200) and credited "Design sketch ·
  Forethought" with a link to the cluster page. `shippingNow` upgraded from text to logo chips.
- **Proof wall**: "You won't be building alone" rebuilt: connective line, logo row (Halcyon
  Futures, MATS, Forethought, Longview), three quote cards, community strip (placeholder
  avatars + Slack mark + "120+ builders inside" placeholder count).
- **Quotes rule applied**: one real quote, verified verbatim against the live source (Vitalik
  Buterin on Community Notes, linked); two invented quotes are role-attributed only, never
  named. The Audrey Tang "broad listening" line was rejected after source-checking: her
  Substack post is written by her AI agent jdd-kami, not her.
- **Funder swap mid-round (Alex)**: Coefficient Giving out; Longview Philanthropy, SAIF
  (saif.vc) and Halcyon Futures (halcyonfutures.org, NOT halcyonventures.com) in.
- **Asset provenance**: org marks are favicons via Google's favicon service at 128px; fine as
  design placeholders, replace with proper logo files at the permissions pass. Found in
  passing: Open Philanthropy now brands as Coefficient Giving.
- **Permissions gate before any public launch**: `grep "placeholder" web/src/content/site.ts`
  is the ask-list: 6 funder/org marks, 2 quotes, 1 community count. Nothing unconfirmed ships
  without Alex clearing it.

**Verified:** `npm run build` clean; Playwright desktop (1280) + mobile (390) screenshots of
hero, expanded domain card, proof wall; sketch-band anchors land on all four domains; chips
and quote source links live; first domain image carries `priority` (new LCP candidate).

**Debugging note:** Turbopack's persistent dev cache (`web/.next/dev/cache/turbopack`) served
a stale `globals.css` compile that survived dev-server restarts; symptom was new CSS rules
present on disk but absent from the served stylesheet. Fix: stop server, delete
`.next/dev/cache`, restart. Check the served chunk, not just the source file.

**Same-day iteration (Alex's review of localhost):**
- Hero sketch band cut (strip alone carries the top-of-page credibility); Halcyon Futures
  promoted into the hero strip (now 6 marks), wall keeps MATS / Forethought / Longview.
- Shipping-now additions after a research pass, all verified live: Content Credentials (C2PA,
  shared reality), FutureSearch (clear sight), Talk to the City + Remesh (coordination).
  Wiser decisions deliberately stays "wide open": nothing squarely in-field is shipping, and
  the empty state is the CTA. Candidates rejected: Polymarket (off-tone), generic AI life
  coaches (not in-field).
- Resources library moved off the landing page to a placeholder `/resources` route (nav,
  footer, sitemap updated). Landing page now ends Hero → WhyNow → FieldMap → ProofWall → Join.

**Iteration 2 (same evening):**
- Community strip: real member photos (Alex Csaky via Gravatar; Max Dalton, Lizka Vaintrob,
  Owen Cotton-Barratt from Forethought's team page; Eli Lifland from his site; Oly Sourbut
  from his Substack). Member consent joins the pre-launch gate. "120+ builders inside" cut.
  Redundant eyebrow above the proof-wall heading cut.
- `/field` page (nav "The Field" now leads there; landing keeps its field-map section for the
  hero scroll CTA). Funding added to the header; funding page copy rewritten ("Get your work
  in front of funders", confident lede, "Tell us what you're building" button).
- Dismissible work-in-progress badge, bottom right on all pages (`demoNotice` in `site.ts`,
  set to null at launch).
- **Proof wall quotes are now all real**: agent-researched, every quote fetch-verified
  verbatim. Summerfield (Habermas Machine), Audrey Tang (genuine Reboot Democracy
  conversation, not the jdd-kami Substack), Vitalik, Tetlock (Edge.org 2012), Ralston (SAIF
  launch, TechCrunch). The two role-attributed placeholders are gone; the remaining
  placeholder ask-list is funder marks + member consent only.
- **`/resources` is a real library** built from a verified research pass: foundational
  reading (7), open opportunities with honest statuses as of 11 Jun 2026 (DeepMind/Schmidt
  multi-agent call open to 8 Aug 2026; Halcyon/SAIF/LTFF rolling; **MATS autumn cohort closed
  7 Jun; FLF fellowship currently has no open call, page 404s**), more shipping tools (6),
  communities (6). Omitted as unverifiable today: Longview Emerging Challenges Fund
  application route, Manifund (bot-blocked, HTTP 429): re-check manually before adding.

## Deep-review round (12 Jun 2026)

Full-site review (perf trace, Lighthouse, code read), then a scoped fix batch agreed with
Alex. Baseline was already strong: LCP 252 ms local, CLS 0.00, Lighthouse 96/100/100.

**Efficiency (all shipped):** unused `motion` dependency removed; `public/concepts/` gallery
(duplicate of `docs/design/concepts/`) and unused `sketches/spot/join.png` (2.2 MB) removed
from the deployment; OG image re-encoded 745 KB PNG → 122 KB JPEG (WhatsApp preview limit);
all sketch images now declare true aspect ratios via `src/lib/sketch-dims.ts` (no reflow as
lazy images land); `FieldMap` takes an `eager` prop so only `/field` preloads its first
sketch; `@media print` override added because scroll-driven `view()` reveals hold at opacity
0 when no scroll timeline exists (print/PDF came out blank).

**Aesthetics:** proof-wall quotes became a full-bleed auto-scrolling marquee (pure CSS, two
copies of the set, hover/focus pauses; touch + reduced-motion get a static swipeable strip).
First version used the `100vw` negative-margin breakout, which made the document 7 px wider
than the viewport (100vw includes the scrollbar) — restructured so the marquee renders
outside `.wrap.center` instead. Demo badge: one-line pill on mobile, dismissal persists via
sessionStorage (`useSyncExternalStore`; the new `react-hooks/set-state-in-effect` lint rule
rejects the setState-in-effect pattern). Tools-to-build rows animate open via
`interpolate-size` + `::details-content` (Chromium-only, graceful elsewhere).

**Copy:** duplicate closing question cut: "Which one will *you* build?" (field map) removed,
"What will *you* build?" (call panel) kept.

**Mobile:** header nav restored below 560 px: brand + CTA row, links wrap to a centred second
row (no hamburger, no JS); anchor scroll-margins adjusted.

**Footer rebuilt (editorial sign-off), then compressed twice on review:** serif sign-off
"Toward a *wiser*, more abundant civilisation." + arch doodle, one consolidated link row
(old Explore/More columns duplicated Funding and Resources twice), colophon "© 2026 Wiser
Societies · A work in progress, built in the open." Final height 174 px (was ~450 px).

**Deliberately skipped (Alex's call):** WCAG contrast fixes (terracotta eyebrows 3.12:1,
white-on-terracotta buttons 3.26:1, proof-strip marks 3.41:1); engagement items beyond
mobile nav. Next discussion: wiring the forms (Slack webhook env var, honeypot/length caps,
a low-commitment CTA tier alongside Request to join).

**Trap:** screenshots of the automation browser mislead — chrome-devtools MCP viewport
emulation (`resize_page`) persists on the page; a maximised window then renders scaled and
off-centre. Measure with getBoundingClientRect, not pixels in a screenshot.
