# Visual Direction — Wiser Societies (Phase 2)

> Living notes for the visual design. Pairs with the locked copy
> (`docs/copy/landing-page-copy.md`) and the references in `docs/design/references/`.

## Aesthetic decision: sketch-led, "ideas becoming real"
Hand-drawn sketches are the **signature visual motif** of the whole site. The art carries the
thesis: a field "waiting to be built", "blank spaces are yours to fill", "architects". It is also
what makes the site **un-templatable** — bespoke hand artwork is the antidote to generic
AI-generated frontends.

**Deliberately NOT:**
- Warm-parchment academic manifesto — it has become a visual cliché in AI safety; would read as
  "another one of these" to the audience we want.
- Blueprint / technical-grid — risks looking tacky or hackathon-ish.

**Instead:** illustrative and colour-forward (closer in spirit to the AI Resilience hero's lush,
hopeful world), warm but fresh, with our own palette pulled from Alex's artwork.

## References (mood board in `docs/design/references/`)
- **AI Resilience** — full-bleed hand-drawn hero that transitions from a line *sketch* into a fully
  painted abundant world ("a sketch becoming real"); looser line-sketches in the body. Elegant serif
  headline over illustration.
- **Forethought** — restrained: warm-white, refined serif, a single coral line-sketch motif. We go
  more colourful/illustrative than this.

## Sketch treatment (decided)
- **Static sketches, blended in** (no animation for v1; line→colour reveal is a later upgrade).
- **Ink line-art on white** → `mix-blend-mode: multiply` drops the paper; Alex can drop in raw scans.
- **Colour-heavy / hero / dark backgrounds** → transparent PNG (Claude handles background removal if
  needed).
- Validated in `docs/design/sketch-sandbox.html`.

## Sketch inventory (Alex producing all three)
1. **Hero showpiece** — one signature wide scene of a wiser, abundant future.
2. **Four domain sketches** — one per field-map card (cognitive sovereignty, shared reality, clear
   sight, coordination).
3. **Spot doodles** — small accents for pillars / join / footer (grow over time).

Workflow: Alex sketches → AI image model tidies/colours → drops into `assets/sketches/` (see that
folder's README) → site picks them up.

## Sketch style + prompts  ✅ house style LOCKED
**House style = architectural concept sketch** (bake-off winner over technical/patent, mid-century,
risograph, ligne-claire, constructivist). Confident builder-y vision-drawing line + selective light
washes; calibrate to *controlled, a little resolved*, not frantic scribble. Fixed palette
(terracotta/honey/sage/teal + walnut ink), AI always drawn as a small refined robot, transparent
PNGs (Alex's UI supports it; page supplies paper texture). Full spec + the gpt-image-2 preamble +
per-sketch prompts in [`sketch-style-bible.md`](./sketch-style-bible.md); bake-off history in
`style-tests.md` / `style-tests-round2.md`.

**Done so far:** 2 of 4 domain sketches generated and promoted to `assets/sketches/domains/`
(cognitive-sovereignty, coordination). Remaining: shared-reality, clear-sight, hero, spots.

## Open / to-derive
- **Palette:** provisional warm tones (now also the bible palette); confirm/adjust against Alex's
  first real artwork.
- **Typography:** sandbox uses Fraunces + Hanken Grotesk as placeholders; choose a fresh, non-cliché
  pairing once the art sets the tone (avoid the overused AI-safety serif look).
- **Layout/build:** start with one real section once the first sketch lands, then expand.

## Pipeline scaffolded
- `assets/sketches/` folder structure + README (naming, export formats).
- `docs/design/sketch-sandbox.html` — blend/masking sandbox.
- Local preview: `python -m http.server` from repo root, then open the file over `http://localhost`.

## ✅ LOCKED — whole-page visual direction (v1)
Resolved 2026-06-08 via a full-page mockup bake-off in `docs/design/mockups/`. **Winner: "Atelier"
(`a-atelier.html`)** — this is the spec the `web/` build follows. Runner-up "Drafting Table"
(`b-drafting-table.html`, dark cinematic hero) kept for reference. Field-map exploration recorded in
`field-map-options.html`.

User-chosen framing: **light with dark anchors · confident modern grotesque · hybrid layout.**

### Atmosphere & rhythm
Light-dominant warm paper throughout, with **dark "anchor" section(s)** for gravity at the emotional
peaks: the closing call ("What will you build?") is deep night (`#1c1610`). The hero stays
light/airy. Paper grain overlays the whole page so every sketch feels like one notebook.

### Type system  (replaces provisional Bricolage/Hanken)
- **Display:** Clash Display (Fontshare), weights 500/600/700 — h1–h4, pillar & tool names, closing
  line. Tight tracking (−0.02em).
- **Body:** Switzer (Fontshare), 400/500/600.
- **Eyebrows/labels:** Switzer 600, uppercase, .16–.18em tracking, terracotta (honey on dark).

### Palette per section
Base paper `#faf6ef`; deep paper `#f1e8d6` (funders band); ink `#2b2620`; ink-soft `#6f6555`; line
`#e2d8c4`; night `#1c1610`. Accents: terracotta `#bd6a3a` (primary/CTA), honey `#d9a441`, sage
`#7e8b5a`, teal `#3e7c84`. **Domain accent map:** cognitive-sovereignty = terracotta, shared-reality
= teal, clear-sight = honey (`#b9851f` for text), coordination = sage. Accent drives each domain's
cluster label, sketch wash, tool markers and shipping dots.

### Layout & spacing
Hybrid: structured section rhythm + grid-breaking hero. Max width ~1180px, 32px gutters. Section
padding kept tight (~52–72px) to avoid big gaps. Hero = contained split (text 0.9fr / illustration
1.1fr), sketch large and bleeding slightly right over a warm radial wash.

### Sketch treatment
Sketches sit on paper at natural scale (NO full-bleed upscaling — that caused the earlier grain).
Soft elliptical accent wash behind each (blur ~38px, opacity ~.36) grounds it without a halo.

### Field map (reworked)
Four domains **stacked vertically, sitting naturally on the page — no cards, no tabs**, with
**alternating image side** (left, right, left, right) and a hairline rule between. Each row: sketch +
[cluster → title → blurb → Tools to build → Shipping now → Go deeper].
- **Tools to build** = editorial marker list (Clash Display, small rotated-square accent bullet,
  dividers). **Explicitly NOT chips/tags** — chips read as generic AI vibe-coding (Alex's call).
- **Shipping now** = quiet dotted inline line; empty slots use the italic invite
  "Wide open. Building here? Get in touch →".
- **Go deeper** = ↗ text links. Closing: "Which one will *you* build?" centred, "you" in terracotta.

### Other sections
- **Header:** absolute; wordmark "Wiser Societies" + nav (Vision · The Field · Resources) left, dark
  pill "Join the community" right (hover → terracotta).
- **Why-now:** heading + body + lead-in, then 4 pillars in a ruled 4-column row, then compound line.
- **Funders:** deep-paper band; text + `building-together` spot; single CTA "Just join the community".
- **Call (dark anchor):** heading + body + inline form (Name / Email / LinkedIn / role select / why →
  "Request to join"); `build-here` spot; honey radial glow.
- **Footer:** narrower (~1000px), populated — brand + tagline, Explore + More link columns, footer
  spot doodle, small print "A field-building project by Proferra and Forethought".

### Motion
Hero staggered rise-in on load (opacity + translateY, ease `[0.22,0.7,0.25,1]`). Restrained
elsewhere; hover transitions on links/buttons/tool rows.
