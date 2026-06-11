# Landing Page Copy — AI for epistemics & coordination

> Single source of truth for the v1 landing page copy. Status per section: LOCKED / DRAFT / TODO.
> Style: British spelling; no em-dashes. Voice: abundance-led, "architects" summons, honest.
> Spec: `docs/superpowers/specs/2026-06-08-landing-page-design.md`.

---

## Section 1 — Hero  `LOCKED`

**Eyebrow:** AI for epistemics & coordination

**Headline:** Build a wiser civilisation

**Subtitle:** AI can help us think, decide, and cooperate. Help us pull society toward a more
sensible, abundant future.

**Primary CTA:** Join the community
**Secondary CTA:** See what needs building ↓

---

## Top bar  `LOCKED`

- **Wordmark:** Wiser Societies _(placeholder name — may change)_
- **Nav:** Vision · The Field · Resources
- **Button:** Join the community _(opens join-form modal)_

## Section 2 — Why this, why now  `REOPENED (June 2026 feedback round)`

**Heading:** What a wiser civilisation runs on

**Body (para 1):** AI could be helping us forecast more accurately, reason more clearly, and
coordinate across divides we have never been able to cross. That is the infrastructure a wiser
civilisation runs on, and almost nobody is building it. Speeding up work pays today; tools that
make society wiser are public goods, and the market won't supply them on its own.

**Pull-out line (serif display):** It's possible now.

**Body (para 2):** We think a wiser world is achievable, soon. It doesn't wait for
superintelligence. It waits for builders.

> Rewritten per feedback "focus on what we're trying to build instead": affirmative lead, the
> productivity contrast demoted to a public-goods explanation, para 2 flipped from disclaimer to
> summons. Tone follows the Forethought design-sketches register (short declaratives, honest
> "we think"). The pull-out keeps the italic accent on "now". The hero subtitle carries
> serif-italic accents on "think", "decide" and "cooperate". Site copy uses typographic
> apostrophes throughout.

**Pillar lead-in:** _Cut (June 2026): para 2 now ends on "It waits for builders." and hands
straight off to the pillar cards; the lead-in duplicated para 2's "We think" opening and competed
visually with the pull-out line._

**Pillar cards:** _Cut (June 2026): with the field map directly below covering the same four
domains in full, the pillar grid was a thinner duplicate. Section 2 now ends on "It waits for
builders." and hands straight to the field map's "These tools are waiting to be built". The
blurbs below are kept as reference copy only (no longer rendered):_
1. **Wiser decisions** - AI on the shoulder of anyone who has to decide: a proper briefing before
   the big call, a coach when you're stuck, a flag before a choice you'd regret. The same tools
   scale from everyday choices to the rooms where the highest-stakes decisions get made.
   _(Renamed from "Cognitive sovereignty" per June 2026 feedback: the old name and defensive
   framing didn't capture the angels-on-the-shoulder cluster, which is about supportive uplift
   across the stakes range, not just manipulation-resistance.)_
2. **A shared reality we can trust** - An information environment where truth travels faster than
   falsehood, where you can tell what's reliable and who to trust, and where bad actors find it
   harder to deceive.
3. **Clear sight** - Forecasting, scenario-planning and sense-making on tap, so we navigate the AI
   transition by foresight rather than by luck.
4. **Coordination that was impossible before** - Helping groups across society build trust, find
   agreement, and strike deals the old tools could never reach, built to favour defence over attack.

**Closing line:** _Moved (June 2026) to the end of Section 3, where "these" has its referent:
the reader has just seen all four domains in full._

## Section 3 — The field map  `REOPENED (June 2026 feedback round)`

**Heading:** These tools are waiting to be built

**Intro:** Four domains, what each one needs, and some of the people already building.

> Rewritten per feedback that the CTA read as "build the field" rather than "build the tools":
> the tools are now the thing waiting to be built, not the field.

**Closing lead (serif, above the invitation):** Get these right and they compound into a more
sensible world, and a new age of abundance. _(Moved here from Section 2 when the pillar cards
were cut.)_

**Closing invitation:** Which one will you build?

> Card structure: each domain shows **Tools to build** (the sketch concepts — the menu),
> **Shipping now** (real, usable tools/deployments today — the proof), and **Go deeper** (reading:
> design sketches, concepts, essays). Each "Tools to build" item expands on click to a one-line
> concept description; those one-liners live in `web/src/content/site.ts` (the `build` arrays) and
> are DRAFT copy. The cluster label above each card title links to the matching Forethought
> design-sketches page.

### Card 1 — Wiser decisions · *Angels on the shoulder →*
Tools that close the gap between the decisions we could make and the ones we actually make, from
daily life to the situation room.
- **Tools to build:** Guardian Angels · Deep Briefing (an AI chief of staff) · Reflection
  Scaffolding · Aligned Recommenders
- **Shipping now:** _Wide open. Building here? Get in touch →_  (empty-as-invitation; reuse this
  nudge for any sparse "Shipping now" slot)
- **Go deeper:** Forethought, "Angels on the shoulder" · Forethought, "AI for decision advice" ·
  Gwern, "Guardian Angels"

### Card 2 — A shared reality we can trust · *Collective epistemics →*
Repairing the information commons so honesty out-competes noise and manipulation.
- **Tools to build:** Community Notes for Everything · Reliability Tracking · Provenance Tracing ·
  Epistemic Virtue Evals
- **Shipping now:** X Community Notes · roastmypost
- **Go deeper:** Forethought, "Collective epistemics" · Forethought, "AI and epistemics: the good,
  the bad, and the ugly" · AI Resilience, "Resilient epistemic ecosystems"

### Card 3 — Clear sight · *Strategic awareness →*
Cheap, widely shared foresight, so we meet what's coming with eyes open.
- **Tools to build:** Ambient Superforecasting · Scenario Planning on Tap · Automated OSINT
- **Shipping now:** Metaculus · Manifold / prediction markets
- **Go deeper:** Forethought, "Tools for strategic awareness"

### Card 4 — Coordination that was impossible before · *Defence-favoured coordination tech →*
Tools that help groups make and keep agreements, designed to favour cooperation over coercion.
- **Tools to build:** Automated Negotiation · Arbitrarily Easy Arbitration · Fast Facilitation ·
  AI Delegates
- **Shipping now:** Polis · Habermas Machine · Chord
- **Go deeper:** Forethought, "Defence-favoured coordination tech" · Forethought, "Moral public
  goods are a big deal"

## Section 4 — Funders & the broader push  `LOCKED`

**Heading:** You won't be building alone

**Body:** This is a field with real momentum behind it. Funders across philanthropy and venture are
very interested in backing people who work here. Researchers are mapping the open problems. A
community is forming around the people who build.

We exist to connect them: the builders with the ideas, and the support to make them real. If you're
building something in this space, we want to help you find your collaborators, your first users, and
your funding.

**Call to action:** Builders & researchers → Join the community

> Funders are approached directly/privately, not via a public CTA. Builders who want funding can
> register interest via the footer "Funding" link (an EOI for *receiving* funding; phase 2).
> Accuracy guardrail (spec §8): we say funders are "interested", never that money is committed; no
> funders named publicly until confirmed.

## Section 5 — The call + inline form  `LOCKED`

**Heading:** What will you build?

**Body:** The tools for a wiser civilisation won't build themselves. If you want to help, this is
your invitation. Tell us a little about who you are and why you're drawn to this. The door is open,
and there's real work to do.

**Inline form fields:** Name · Email · LinkedIn (or site) · I am a… (Builder / Founder · Researcher ·
Funder · Just interested) · Why are you interested?
**Button:** Request to join
**Confirmation message:** Thank you for registering your interest. We read every application
personally. If it's a fit, you'll hear from us soon with an invite to the community.

## Section 6 — Resources library  `DRAFT`

**Eyebrow:** Resources

**Heading:** The resources library

**Intro:** The research and writing this field map draws on, gathered in one place.

> Content: the four domains' "Go deeper" links, grouped under each domain name. This section is
> the target of the nav "Resources" link and the footer "Resources library" link (`#resources`).

## Footer  `LOCKED`

- **Tagline:** Building a wiser civilisation.
- **Links:** Contact (→ join form) · Funding · Resources library
  _(Careers removed until real; Contact points at the join form rather than an email.)_