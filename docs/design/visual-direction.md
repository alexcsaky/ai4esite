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

## Sketch style + prompts
Locked: **ink + selective watercolour wash**, **blended** subjects (people-led where it warms the
story, object/scene-led where conceptual). House style "The Working Sketchbook", fixed palette,
recurring motifs (sprout / warm light / insight sparks / dotted connectors / "unfinished" device),
and a paired human + **gpt-image-2** prompt for every sketch live in
[`sketch-style-bible.md`](./sketch-style-bible.md). Note: gpt-image-2 can't output transparent
backgrounds, so all sketches are flat off-white PNGs masked with `multiply` (validated in the sandbox).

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
