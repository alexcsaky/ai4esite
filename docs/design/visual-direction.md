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

## ⏸ Status & next step (paused to define direction)
**All 9 sketches generated** and filed in `assets/sketches/` (+ mirrored to `web/public/sketches/`).
Hero exists in two variants: `hero-dark.png` (dramatic dark sky) and `hero-light.png` (transparent
city). Note: hero images are `1024×1536` portrait — too low-res for a full-bleed banner, so a
**contained** hero (text + crisp illustration on warm paper) is the chosen treatment; Alex liked the
soft edges blending into the page.

**Build foundation exists** in `web/` (Next.js 16 App Router + TS + Tailwind v4 + motion). Tokens =
the palette above; provisional fonts Bricolage Grotesque (display) + Hanken Grotesk (body). Only the
header + contained light hero are built so far.

**Decision (Alex):** we jumped into coding too early. **Pause building.** Next session = a proper
**visual design direction** exploration for the WHOLE page before adding more components: mood/
references, layout system & grid, type system (fonts still open), colour usage per section, motion
language, and the section-by-section visual treatment (how sketches integrate, soft-edge blending,
backgrounds/atmosphere). Produce a written direction (and ideally 1-2 full-page mockups) → then build
from it. See memory [[ai4e-design-before-build]]. Uses the `frontend-design` skill.
