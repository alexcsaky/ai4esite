# Landing Page Design — AI for Epistemics & Coordination

**Date:** 2026-06-08
**Owner:** Alex Csaky
**Status:** Approved structure; copy to be drafted

> This spec covers the **copy and structure** of the v1 landing page. Visual design and tech
> stack are deliberately deferred (see §9). Source context lives in `StartingContext/`
> (`CONTEXT_SYNTHESIS.md` + 12 article briefs).

---

## 1. Purpose & goals

A field-building landing page for the "AI for Epistemics / AI for coordination" space, led by
Alex Csaky with Max Dalton (Forethought). The page exists to:

1. **Recruit builders** — the primary action is to **join the community** (Slack/Discord) via a
   light-touch application form.
2. **Inspire** — make brilliant founders, researchers, and motivated people feel summoned to build
   the tools for a more sensible, abundant future.
3. **Make the field legible** — show that this is a real, moving space (a map of domains, orgs, and
   shipping tools) backed by interested funders.

**Success = the right people apply to join.**

## 2. Audience & positioning

- **Primary audience:** builders/founders ("the architects of the future"), then researchers, then
  anyone genuinely motivated to push the agenda forward. Funders are a secondary audience addressed
  in §6's funders section.
- **Positioning:** *Open door, inner rooms.* Broadly welcoming to anyone motivated, while signaling
  that curated sub-spaces/events exist for the highest-signal people. The form is a light on-ramp,
  not a hard gate.

## 3. Voice & messaging spine

- **Emotional spine:** Abundance & inspiration. Lead hopeful and ambitious; urgency ("pivotal
  moment, build now") and resilience/defense are the supporting current, not the headline.
- **Top-line identity:** Abundance/flourishing banner, with **"AI for epistemics & coordination"**
  as the precise subtitle (credibility + in-group recognition).
- **Core contrast (the emotional punch):** *not just corporate productivity* → **cognitive
  sovereignty · defense against those who'd damage society · agreements that weren't possible
  before · → a new age of abundance.**
- **Founder's framing (use their words):** "We're careening toward an uncertain, tumultuous future
  and need to build the tools to navigate it. Near-term AI already gives uplift to how we reason,
  forecast, and coordinate. The ideas exist; what's missing is the founders willing to build them.
  We need the architects of the future willing to pull society forward into this transformative new
  age of AI."
- **Tone guardrails:** Inspiring and positive, not fearful. Honest/accurate (the field is *about*
  good epistemics, so the site must model them — no overstated funding/endorsement claims).

## 4. Narrative arc

**Chosen: Approach A — "The Architects"** (recruitment-manifesto arc). Absorbs the strengths of the
two alternates: a vivid future-world in the hero (from B) and "the uplift is already real" evidence
(from C).

**Alternates kept on file** for possible mockups later:
- **B — "A More Sensible Future"** (vision-essay arc).
- **C — "The Uplift Is Already Here"** (evidence-to-ambition arc).

## 5. Page structure

### Persistent top bar (header)
- Name/logo (left) · light nav: Vision · The Field · Resources · **[ Join the community ]** button
  (right).
- The button opens the **join form as a modal** — joinable from anywhere without scrolling.

### Section 1 — Hero (above the fold)
- **Headline direction (chosen):** *"The architects of a more sensible future."*
- **Subtitle:** near-term AI can help humanity reason, forecast, and coordinate through the most
  consequential decades ahead; the tools to build that future don't exist yet; we're looking for the
  people who'll build them. (Includes the "AI for epistemics & coordination" handle.)
- **Primary CTA:** Join the community (opens the same modal).
- Self-contained above the fold; abundance/flourishing tone.

### Section 2 — Why this, why now *(combines old uplift + not-just-productivity)*
- One flowing section: **the uplift is already here** (AI already improves how we reason, forecast,
  coordinate — real, buildable, not sci-fi) → **and it's not just productivity** → the value pillars:
  cognitive sovereignty · defense against bad actors · new agreements across society · **→ abundance.**

### Section 3 — The field map *(organized BY the four clusters)*
- The map of the space, structured by the four Forethought domains:
  1. **Collective Epistemics** — fixing the shared information environment.
  2. **Angels on the Shoulder** — helping individuals act on their considered values.
  3. **Tools for Strategic Awareness** — seeing the board clearly.
  4. **Defense-Favoured Coordination Tech** — helping groups make & keep agreements.
- Each cluster shows **both**: (a) the *tools to build* (Forethought design sketches, linked) and
  (b) *who's already working on it* (orgs/projects/shipping tools). Doubles as the build-menu that
  makes a founder think "I could build that," and as the legible field map.

### Section 4 — Funders & the broader push
- Honest signal that funders (non-profit and for-profit) are interested in this area.
- "What else we're pushing forward": the agenda, the call for tools to ship, and an expression-of-
  interest path for funders. Conveys momentum and backing without overstating commitments.

### Section 5 — The call + inline form
- Restate the summons ("architects of the future") and present a **second, inline copy of the join
  form** complementing the top-bar modal.

### Footer
- Standard resource links: **Contact · Funding · Expression of interest · Careers**, plus the
  writing library (the design sketches / context articles).

## 6. The join form (CTA)

- **Two entry points, one form:** (a) modal triggered by the persistent top-bar button and the hero
  CTA; (b) inline instance in Section 5.
- **Fields (light-touch):** name, LinkedIn (or similar), "why are you interested?" — plus likely
  email and role/builder-researcher-funder selector. Final fields TBD with Alex.
- **Submission handling:** TBD (where applications land + who reviews). Alex reviews entries.

## 7. v1 scope

**Ship in v1:** top bar + modal, Hero, Why-this-why-now, Field map (linking to Forethought
sketches), Funders & broader push, Call + inline form, footer.

**Start lean / expand later:**
- Field map begins with the four clusters + Forethought sketches + a small set of real orgs/tools;
  grows into a fuller directory over time.
- Shipping-tools showcase begins as an "early signals" strip rather than a full gallery.
- **Endorsements:** only displayed once actually secured (aspirational targets: Vitalik Buterin,
  Matt Clifford, Geoff Ralston, Anders Sandberg). Not in v1 unless real.
- **Funding EOI form:** phase 2 (footer link can point to a simple interim form/contact).

## 8. Accuracy constraints (non-negotiable)

- Do **not** imply funders are committed. The Forethought articles name no funders; the internal
  funder list (Ought, Longview, FLF, Bluedot, Macroscopic, cG, SAIF) is for outreach, not
  public display, until confirmed.
- Do **not** display endorsements until secured.
- Be accurate about how much each named person/org endorses the effort.

## 9. Non-goals / deferred decisions

- **Visual design** (color, type, layout polish, imagery): deferred. Copy leads; design follows.
  Alternate arcs B and C may be mocked up at the design stage.
- **Tech stack / framework:** to be decided in the implementation plan. Bias toward something simple
  and fast to ship (static site or lightweight framework) given the "fast and imperfect" ethos.
- **Slack/Discord setup, form backend, hosting/domain:** out of scope for this page-copy spec;
  tracked separately.

## 10. Open items (input coming from Alex)

- Final hero copy + section copy wording (Alex will heavily shape; draws on Forethought).
- Real field-map data (which orgs/tools to list, with accurate descriptions).
- Confirmed endorsers and funder-signal language.
- Form fields + where submissions go.
- Domain/name and any branding constraints.
