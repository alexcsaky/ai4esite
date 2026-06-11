# Visual Proof Round — Landing Page Design

**Date:** 2026-06-11
**Owner:** Alex Csaky
**Status:** Approved design; implementation plan to follow

> This spec covers the June 2026 **visual feedback round**: replacing asserted credibility with
> shown credibility on the landing page. Copy is locked from the 11 June copy round and does not
> change except where a section is restructured (§5). New pages are out of scope (§7).

---

## 1. Context and intent

External feedback said the site *tells* people the field is real and backed, where it could
*show* them. Three landing-page changes follow that thread:

1. **Hero**: the commissioned panorama is not earning its place; visual credibility signals
   (funders, orgs, people) belong up top, alongside sketches that link to real work.
2. **Field map**: use Forethought's actual design sketches rather than our commissioned domain
   images, and show logos for the tools already shipping.
3. **"You won't be building alone"**: replace the "funders are very interested" assertion with
   the evidence itself: logos, quotes, and a visible community.

Chosen shape (option C of three considered): a slim proof strip up top, real sketches through
the field map, and a full proof wall at the bottom. Logos repeat minimally between strip and
wall.

## 2. Asset reality and honesty guardrails

- **Backing status is "real but unconfirmed"**: funders and people are genuinely engaged (per
  the confidential memos) but nobody has formally agreed to appear publicly.
- Because the site is still a design-stage artefact, **placeholder logos and names are
  acceptable now**, with a mandatory permissions pass before any real launch.
- Every unconfirmed mark carries `placeholder: true` in the content model so the pre-launch
  sweep is a grep, not archaeology.
- **Quote tiering** (strictest honest form available, in order of preference):
  1. Real public quotes (talks, posts, articles), attributed and linked.
  2. Real name with a visible "[quote to come]" marker.
  3. Role-attributed placeholder ("Programme officer, major AI philanthropy").
  Never a realistic invented quote under a real name. Never quote the confidential memos.
- **Forethought**: close relationship, reuse of their sketch images is fine. Always credited
  ("Design sketch · Forethought") and linked to the source page; images self-hosted, not
  hotlinked.

## 3. Hero

- **Cut**: `web/public/sketches/hero/hero-light.png` and its block in `Hero.tsx`.
- **Keep**: eyebrow, headline, subtitle, both CTAs (copy locked).
- **Add, below the CTAs**:
  - **Proof strip**: one row of 5 or 6 greyscale, low-opacity logo marks that sharpen on hover;
    wraps to two rows on mobile. Label in small caps: **"With support and research from"**
    ("Backed by" is a claim we cannot yet make; revisit wording at the permissions pass).
    Day-one marks: Forethought (cleared), then placeholders: Open Philanthropy, Future of Life
    Foundation, Survival and Flourishing Fund, plus 1 or 2 more Alex confirms from the memos.
  - **Sketch band**: a low horizontal band of 4 or 5 Forethought sketch thumbnails, each
    clickable, deep-linking to its domain card in the field map. This carries the "sketches and
    links to prototypes" intent of the feedback and replaces the panorama as the hero's visual
    interest.

## 4. Field map

- **Sketches**: the four commissioned domain images (`web/public/sketches/domains/*.png`) are
  replaced by real Forethought sketches, downloaded from their CDN into
  `web/public/sketches/forethought/` (the captured pages in
  `docs/reference/forethought-sketches/` hold the image URLs).
  - **Depth: per-tool.** Each card face gets one representative sketch; each tool in the
    expanded "what to build" list shows its own Forethought sketch where one exists (e.g.
    Guardian Angels, Deep Briefing, Reflection Scaffolding, Aligned Recommenders all have
    sketches). Tools without a sketch render as today.
  - Credit caption on every sketch, linked to its cluster page.
- **Logo chips**: `shippingNow` upgrades from a text list to small chips (mark + name, linking
  out): Metaculus, Manifold, Polis, X Community Notes, roastmypost, Chord. Where no usable mark
  exists (e.g. Habermas Machine, a research artefact), the chip stays text-only; no invented
  logos. The "wide open" empty state on Wiser decisions stays.
- Content model: `Tool` gains optional `sketch` and `sketchCredit` fields; `shippingNow`
  entries gain optional `logo` + `href`.

## 5. "You won't be building alone" becomes the proof wall

- Prose shrinks to one connective line; the "we exist to connect builders with support"
  sentence survives, the "funders are very interested in backing" assertion is replaced by the
  evidence below it.
- **Row 1, logo row**: the fuller funder and org set (the hero strip holds the top 5 or 6; the
  rest live here; minimal repetition between the two).
- **Row 2, quote cards**: 2 or 3 cards under the §2 quote tiering.
- **Row 3, community strip**: overlapping avatar cluster, Slack mark, a line like "N builders
  already inside" (real count from Alex), and the existing "Join the community" CTA. Ships
  with generic placeholder avatars; layout accommodates real member photos once people opt in.

## 6. Cut list and keep list

| Asset | Decision |
| --- | --- |
| `sketches/hero/hero-light.png` (panorama) | Cut |
| `sketches/domains/*.png` (4 commissioned domain images) | Cut, replaced by Forethought sketches |
| `sketches/spot/join.png`, `sketches/spot/footer.png` | **Keep** (explicit decision) |

## 7. Out of scope, logged for the next round

- **Design Sketches page** and an **ecosystem page** (orgs, prototypes, funding). The hero
  sketch band and the proof wall are designed to grow links to these pages when they exist.
- Lizka-derived copy additions (opportunity links, resources expansion) remain open from the
  copy round; unaffected here.

## 8. Alex's asset shopping list

1. Confirmed funder list and permission to show each logo (turns placeholders real).
2. Two or three quotes, or permission to request them (per §2 tiering).
3. Slack member count, and eventually opt-in member photos for the community strip.
4. Any org marks not publicly sourceable. (Prototype-tool marks: Claude sources from public
   favicons and press kits at build time.)

## 9. Verification

- Manual localhost review of all three sections at desktop and mobile widths.
- Grep for `placeholder: true` returns exactly the set of unconfirmed marks.
- Every Forethought image self-hosted, credited, and linked; no CDN hotlinks.
- Lighthouse/LCP sanity check after the hero change (the panorama was the previous LCP
  candidate; the first field-map sketch may inherit that role, consider `loading="eager"`).
