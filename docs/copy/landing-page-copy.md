# Landing Page Copy — AI for epistemics & coordination

> Single source of truth for the landing page copy, with the rationale and status behind each
> section. For a clean, verbatim, all-pages export (home, field, funding, resources) use
> `docs/copy/full-site-copy.md`. Last synced to the live site: 18 June 2026.
> Status per section: LOCKED / DRAFT / TODO.
> Style: British spelling; no em-dashes. Voice: abundance-led, "architects" summons, honest.
> Spec: `docs/superpowers/specs/2026-06-08-landing-page-design.md`.

---

## Section 1 — Hero  `LOCKED`

**Eyebrow:** AI for epistemics & coordination

**Headline:** Build a wiser civilisation

**Subtitle:** AI could help us think, decide, and cooperate. Help us pull society toward a more
sensible, abundant future.

**Primary CTA:** Join the community
**Secondary CTA:** See what needs building ↓

> "can" → "could" (18 June 2026, per Oly's note): it is not a default, and we don't want to imply
> we just want people to adopt existing AI apps.

---

## Top bar  `LOCKED`

- **Wordmark:** Wiser Societies _(placeholder name — may change)_
- **Nav:** Vision · The Field · Funding · Resources
- **Button:** Join the community

**Demo banner** _(temporary, while the site circulates for feedback; removed at launch)_
- **Full:** Work-in-progress demo. Funders, quotes and people shown are illustrative placeholders, not confirmed commitments.
- **Short (small screens):** Demo. Orgs, quotes and people are placeholders.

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
builders." and hands straight to the field map's "Here's what needs building". The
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

**Heading:** Here's what needs building

**Intro:** Four domains, what each one needs, and some of the people already building.

> Rewritten twice. First per feedback that the CTA read as "build the field" rather than "build
> the tools", so the tools became the thing waiting to be built. Then (18 June 2026) shortened to
> "Here's what needs building": noun-agnostic so it covers tools and infrastructure, and it pays
> off the hero's "See what needs building" button.

**Closing lead (serif, above the invitation):** Get these right and they compound into a more
sensible world, and a new age of abundance. _(Moved here from Section 2 when the pillar cards
were cut.)_

**Closing invitation:** _Not currently rendered: the field map ends on the closing lead above and
hands to the funders section. The "build" prompt now lives in Section 5 ("What will you build?")._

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
- **Shipping now:** X Community Notes · Content Credentials · roastmypost · Elicit · Fylo · Feynman
- **Go deeper:** Forethought, "Collective epistemics" · Forethought, "AI and epistemics: the good,
  the bad, and the ugly" · AI Resilience, "Resilient epistemic ecosystems"

### Card 3 — Clear sight · *Strategic awareness →*
Cheap, widely shared foresight, so we meet what's coming with eyes open.
- **Tools to build:** Ambient Superforecasting · Scenario Planning on Tap · Automated OSINT
- **Shipping now:** Metaculus · Manifold · FutureSearch · Deep Future
- **Go deeper:** Forethought, "Tools for strategic awareness"

### Card 4 — Coordination that was impossible before · *Defence-favoured coordination tech →*
Tools that help groups make and keep agreements, designed to favour cooperation over coercion.
- **Tools to build:** Automated Negotiation · Arbitrarily Easy Arbitration · Fast Facilitation ·
  AI Delegates
- **Shipping now:** Polis · Talk to the City · Remesh · Habermas Machine · Chord
- **Go deeper:** Forethought, "Defence-favoured coordination tech" · Forethought, "Moral public
  goods are a big deal"

## Section 4 — Funders & the broader push  `LOCKED`

**Heading:** You won't be building alone

**Body:** We exist to connect builders with the ideas, the collaborators, and the funding to make
them real.

> Shortened (18 June 2026) from the earlier three-paragraph version (kept in git history). The
> section now also carries the argument visually: a backers-and-builders logo row (label "The
> field's backers and builders"), a marquee of five real, verbatim quotes (Summerfield, Tang,
> Buterin, Tetlock, Ralston, each linked to its source), and a community strip ("Builders are
> already comparing notes in our Slack." with member avatars).

**Call to action:** Join the community

> Funders are approached directly/privately, not via a public CTA. Builders who want funding can
> register interest via the footer "Funding" link (an EOI for *receiving* funding; phase 2).
> Accuracy guardrail (spec §8): we say funders are "interested", never that money is committed; no
> funders named publicly until confirmed.

## Section 5 — The call + inline form  `LOCKED`

**Heading:** What will you build?

**Body:** The tools for a wiser civilisation won't build themselves. If you want to help, this is
your invitation. Tell us a little about who you are and why you're drawn to this. The door is open,
and there's real work to do.

**Inline form fields:** Name · Email · LinkedIn or site · I am a… (Builder / Founder · Researcher ·
Funder · Just interested) · Why are you interested?
**Button:** Request to join
**Confirmation message:** Thank you for registering your interest. We read every application
personally. If it's a fit, you'll hear from us soon with an invite to the community.

## Section 6 — Resources library  `DRAFT`

**Eyebrow:** Resources

**Heading:** The resources library

**Intro:** The research and writing this field map draws on, gathered in one place.

> Content (18 June 2026): now a full library on its own page (`/resources`), not just the
> go-deeper links. Four sections: Foundational reading, Open opportunities, More tools shipping
> now, and Communities and newsletters; followed by "Go deeper by domain". The itemised list
> (titles, status notes, descriptions and links) is in `docs/copy/full-site-copy.md`.

## Page — Funding (`/funding`)  `DRAFT`

**Eyebrow:** Funding

**Heading:** Get your work in front of funders

**Lede:** There is real money looking for the right people to back. If you're building tools for
wiser decisions, a shared reality we can trust, clear sight, or coordination that was impossible
before, tell us. When we see a fit, we make the introduction.

> Phase-2 page reached from the nav/footer "Funding" link. Carries an expression-of-interest form
> (not an application for committed funding). Full field-level form copy is in
> `docs/copy/full-site-copy.md`.

## Footer  `LOCKED`

- **Tagline:** Toward a wiser, more abundant civilisation.
- **Links:** Vision · The Field · Funding · Resources · Contact (→ join form)
  _(Careers removed until real; Contact points at the join form rather than an email.)_
- **Colophon:** © 2026 Wiser Societies · A work in progress, built in the open.
