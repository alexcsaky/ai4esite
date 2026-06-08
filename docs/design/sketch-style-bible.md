# Sketch Style Bible — Wiser Societies

> The single source for generating the site's hand-drawn sketch set: the house style, the
> gpt-image-2 workflow, the reusable prompt preamble, and a paired (human + model) prompt for every
> sketch. Pairs with `visual-direction.md` and the masking sandbox `sketch-sandbox.html`.

---

## 1. The house style — Architectural concept sketch  ✅ LOCKED

**Decided (bake-off winner).** Every sketch is a **confident architectural concept sketch** — the
assured hand of an experienced architect's vision drawing. Builder-y, aspirational, grown-up, warm.
Calibrate to *controlled and a little resolved*, **not** frantic scribble (the round-2 bridge sketch
is the reference for the right level of finish; the round-1 sphere was a touch too loose). Working
references live in `docs/design/style-tests/` and the first two real assets in
`assets/sketches/domains/`.

**Constants across every sketch (never vary these):**
- **Medium:** a confident architectural concept sketch — controlled, economical perspective linework
  with selective light watercolour-style washes. Builder-like, considered.
- **Line:** warm walnut-black ink `#2B2620`, assured and deliberate, with a few light construction /
  vanishing-line guides and a clear sense of structure, space and human scale. **Controlled, not
  frantic scribble; precise and grown-up, never cute, childish or storybook.** No heavy shading.
- **Colour:** sparse and intentional. Per image use the ink **plus at most two** washes from the
  fixed palette below; lots of empty space. Washes loose and granular, may spill past lines.
- **Background:** **transparent** (gpt-image-2 / the ChatGPT image UI can export transparent PNGs).
  No background fill, no scene, no border, no frame. The *page* supplies a subtle paper texture
  behind everything so the set still feels like one notebook.
- **Figures (when present):** **adult, realistic proportions, minimal facial detail, drawn with
  restraint and dignity** (not cartoonish), at a consistent human scale.
- **AI:** always drawn as **a small, refined, clearly mechanical robot** — characterful but never
  cute or baby-like. This is our consistent way of depicting AI across the whole set.
- **Mood:** sophisticated and quietly inspiring; **credible to engineers and builders** (the core
  audience skews male, engineer, AGI-pilled). Airy, gentle light, almost no shadow.
- **Subjects:** a *blend* — people-led where it warms the story, object/scene-led where it's more
  conceptual (chosen per sketch below).

**Fixed palette (name these exact values in prompts):**
| Role | Colour | Hex |
|---|---|---|
| Page paper (CSS, behind art) | off-white | `#FAF6EF` |
| Ink / line | warm walnut-black | `#2B2620` |
| Warm accent 1 | terracotta | `#BD6A3A` |
| Warm accent 2 | honey-ochre | `#D9A441` |
| Growth accent | sage-green | `#7E8B5A` |
| Clarity accent | dusty teal | `#3E7C84` (reserve for insight / sight / signal elements) |

**Recurring motifs threaded through the set (the glue):**
1. a **sprout / leaf** (growth, flourishing),
2. a **warm light source** — small sun, lantern, glow (insight / clarity),
3. **insight sparks** — tiny hand-drawn stars/dots,
4. **dotted connective lines / arrows** (connection, coordination),
5. the **"unfinished" device** — guide-lines or a half-drawn element in each; the hero runs a full
   sketch→colour gradient.

---

## 2. gpt-image-2 workflow

**Model:** `gpt-image-2` (snapshot `gpt-image-2-2026-04-21`, "ChatGPT Images 2.0"). Wants detailed
natural-language prompts and follows them literally. No negative-prompt param — exclusions go in the
prompt text (handled by the preamble's "Avoid:" line).

**Settings:**
- `output_format: "png"`, **`background: "transparent"`** (Alex's image UI supports it — sketches
  then sit on any section and the page provides the paper texture), `quality: "high"`.
- **Hero:** size `1536×1024` (or 2K `1792×1024` for crispness).
- **Domain / spot sketches:** `1024×1024` (`quality:"medium"` is usually enough; go `high` if fine
  lines look mushy).

**Consistency method (do this in order):**
1. **Generate a STYLE ANCHOR first.** Pick a *simple* sketch (recommend **Cognitive sovereignty**,
   not the complex hero) and iterate until the line/colour/paper feel is perfect.
2. **Reuse the anchor as a reference image** for every other sketch via the **edits endpoint**
   (up to 16 refs): *"Image 1: style reference — match its line weight, palette and paper texture
   exactly. Draw a NEW subject: [X]."*
3. **Prepend the style preamble (§3) byte-for-byte** to every prompt; only the subject clause changes.
4. **Curate ruthlessly** — generate several, keep only those that sit beside the anchor.
5. The page then applies `multiply` + optional unified grain (sandbox) to harmonise any residual drift.

**Transparency note:** export **transparent PNGs** (toggle in the image UI). They drop onto any
section, including the colour-rich hero and any dark panels, with no masking. `multiply` remains a
fallback only for any off-white scans Alex might hand-draw.

---

## 3. ⭐ Reusable style preamble (prepend verbatim to every prompt)

> **A confident architectural concept sketch in the assured hand of an experienced architect's vision
> drawing. CONTROLLED, economical perspective linework in warm black-walnut (#2B2620): deliberate
> confident strokes, NOT frantic scribble, with a few light construction and vanishing-line guides
> and a clear sense of structure, space and human scale. Restrained, considered, builder-like.
> Selective light watercolour-style washes drawn only from: terracotta #BD6A3A, honey-ochre #D9A441,
> sage-green #7E8B5A, dusty-teal #3E7C84 (teal for clarity/insight); used sparingly with lots of
> clean white space. Flat washes, NO heavy shading, NO 3D CGI, NO photographic rendering. Transparent
> background, no border, no frame, no full sky fill. Generous negative space, balanced composition.
> Any people are adult scale-figures drawn with restraint; any AI is a small, refined, clearly
> mechanical robot, never cute. Aspirational, visionary, grown-up, credible to engineers and
> builders. Avoid: frantic scribble, messy overlapping chaos, photorealism, glossy CGI, drop shadows,
> childish or storybook style, mascots, watermark, unwanted text. Subject for THIS image:**
> *[subject clause below]*

---

## 4. The sketches (paired prompts)

For each: **Where** it lives · **Human brief** (draw-it-yourself / hand-to-artist) · **gpt-image-2
subject clause** (append after the §3 preamble) · **size**.

### TIER 1 — showpieces (generate first; anchor = Cognitive sovereignty)

**A. Hero scene** — `1536×1024`
*Where:* hero, behind/around the headline. *Concept:* an abundant **city/civilisation rising**, not
a garden (the garden version read as solarpunk/hippie). Grand, optimistic, builder-y.
*Human brief:* a wide visionary architect's drawing of an abundant future city being built: graceful
towers, bridges, domes and infrastructure under construction, cranes and scaffolding, adults and
refined robots raising it together, a warm new-dawn sun behind the skyline. Warm terracotta/honey,
teal accents, minimal greenery. Upper third kept open for headline.
*gpt-image-2 subject clause:* "a wide, visionary architect's drawing of an abundant future
civilisation being built: an elegant, optimistic city rising, with graceful towers, bridges, domes
and public infrastructure under construction, cranes and light scaffolding, diverse adults and small
refined mechanical robots working together to raise it; a sense of grand ambition, progress and an
abundant, sensible civilisation taking shape; a warm low sun like a new dawn behind the skyline.
Mostly warm terracotta and honey washes with dusty-teal accents and only minimal greenery. Keep the
upper third open and uncluttered for headline text. Wide horizontal composition with generous clean
space."

**B. Cognitive sovereignty** *(ANCHOR — make this one first)* — `1024×1024`
*Where:* field-map card 1 / pillar 1. *Concept:* **deflecting manipulation**.
*Human brief:* a calm adult at the centre, in command of their own mind, inside a clean protective
boundary; a swarm of manipulation (hooks, megaphones, notification badges, clickbait, noisy
scribbles) deflects off the boundary; a small refined mechanical robot at their side helps turn the
noise away; the space around them is clear, with a quiet teal clarity; a small sprout at their feet.
*subject clause:* "a single adult person standing calm and clear-headed at the centre, fully
self-possessed and in command of their own mind, inside a clean protective boundary; a chaotic swarm
of manipulation is deflected off that boundary, tangled hooks, megaphones, notification badges,
clickbait shapes and noisy scribbles sliding away from them; a small refined mechanical robot aide
stands at the person's side, helping filter and turn the noise away; the space around the person is
calm and clear with a quiet dusty-teal clarity; a small sprout at their feet."

**C. A shared reality we can trust** — `1024×1024`
*Where:* field-map card 2 / pillar 2.
*Human brief:* a small circle of diverse people around a glowing shared map/table, haze clearing at
the edges to reveal it; dotted lines linking people to the map; a clear teal signal-light rising from
it.
*subject clause:* "a small circle of diverse people gathered around a glowing shared map on a table,
with haze clearing away at the edges to reveal it; dotted connective lines linking each person to the
map; a dusty-teal clear-signal light rising from the map; sparse terracotta wash on the figures, a
few loose guide-lines."

**D. Clear sight** — `1024×1024`
*Where:* field-map card 3 / pillar 3.
*Human brief:* a lone figure on a small rise looking through a hand-held spyglass toward a wide
horizon that branches into a few faint dotted possible paths; a low warm sun; a sprout at their feet.
*subject clause:* "a lone figure standing on a small rise, looking through a hand-held spyglass toward
a wide horizon that branches into three faint dotted possible paths; a low warm sun, a small sprout
by their feet, and dusty-teal used only on the spyglass sightline and the distant branching paths;
lots of open sky left as bare paper."

**E. Coordination that was impossible before** — `1024×1024`
*Where:* field-map card 4 / pillar 4.
*Human brief:* people on two sides of a gap building a simple bridge toward each other, shaking hands
where the planks meet; dotted connective lines and insight-sparks above; small plants growing at the
edges.
*subject clause:* "diverse people on two sides of a small gap building a simple wooden bridge toward
each other and shaking hands in the middle where the planks meet; dotted connective lines and a few
insight-spark stars above; warm terracotta and honey washes on the bridge, sage-green on small plants
growing at the edges; hopeful and collaborative."

### TIER 2 — section spots

**F. Building together** — `1024×1024` (or `1536×1024`)
*Where:* Section 4 ("You won't be building alone").
*Human brief:* a joyful barn-raising — many diverse people hoisting and assembling a large simple
wooden framework, passing tools, on light scaffolding; a sprout and warm sun; parts still in loose
uncoloured linework (still being built).
*subject clause:* "a joyful barn-raising: many diverse people together hoisting and assembling a large
simple wooden framework, passing tools, standing on light scaffolding; a foreground sprout and a warm
sun; a clear sense of momentum and welcome; some parts of the structure still drawn as loose
UNCOLOURED linework, as if still being built; selective honey and terracotta washes."

**G. The door is open** — `1024×1024`
*Where:* Section 5 (the join / call).
*Human brief:* a simple open door standing in bare paper, warm light spilling out, insight-sparks
drifting through; a welcoming empty stool or workbench just inside; a small sprout by the threshold.
*subject clause:* "a simple open door standing alone in bare paper, with warm honey light spilling
out and a few insight-spark stars drifting through it; a welcoming empty stool and a small workbench
just visible inside; a small sprout by the threshold; quiet and inviting."

**H. Footer emblem** — `1024×1024` (used small)
*Where:* footer.
*Human brief:* a small maker's-mark emblem — a single sprout, a few tiny insight-sparks, a faint
dotted arc.
*subject clause:* "a small simple maker's-mark emblem: a single growing sprout with a few tiny
insight-spark stars and one faint dotted arc around it; minimal, mostly ink with a single sage-green
and honey touch; centered with lots of bare paper."

### TIER 3 — connective tissue

**I. The "wide open" / build-here motif** — `1024×1024`
*Where:* every empty "Shipping now" slot (the "this space is yours" pun).
*Human brief:* a half-finished sketch of a generic tool/object in ghosted dotted outline with a
couple of construction guide-lines and an empty space, as if waiting to be completed.
*subject clause:* "a half-finished sketch of a generic small tool or object drawn ONLY in loose
dotted and ghosted outline with a couple of construction guide-lines and an obvious empty unfinished
area, as if waiting to be completed by hand; almost no colour, just a faint honey wash on one
guide-line; conveys 'yours to build'."

**J. Hand-drawn UI accent kit** — *author as SVG, not gpt-image*
Down-arrow ("see what needs building"), underline/circle highlights, asterisk-spark, section divider
squiggle, little directional arrows. → **Claude will hand-author these as SVG** for crispness and
guaranteed consistency (gpt-image is overkill for tiny UI marks).

**K. Wordmark mark** *(optional, later)* — defer to a mini-brainstorm. Candidate: the footer sprout
emblem (H) could double as the "Wiser Societies" mark. Avoid the obvious owl.

---

## 5. Production order
1. Generate **B (Cognitive sovereignty)** → curate the perfect ANCHOR.
2. Generate **C, D, E** using B as the reference image (style-lock the domain set).
3. Generate **A (hero)** referencing the anchor.
4. Generate **F, G, H, I**.
5. Claude hand-authors **J** (SVG accents) and harmonises everything on the page.

*Sources for the gpt-image-2 guidance: OpenAI API docs (gpt-image-2 model + image-generation guide),
OpenAI Cookbook image-gen prompting guide, fal.ai gpt-image-2 prompting guide. See research notes.*
