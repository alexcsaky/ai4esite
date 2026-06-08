# Landing Page Implementation Roadmap

> **For agentic workers:** This is a phased roadmap, not a single TDD plan. Phase 1 (copy) is
> interactive content work done with the project owner. Phases 2–3 are gated milestones that get
> expanded into their own detailed plans once their inputs exist. Steps use checkbox (`- [ ]`)
> syntax for tracking.

**Goal:** Ship a v1 landing page that recruits builders into the "AI for epistemics & coordination"
community, leading with inspiring, abundance-framed copy.

**Architecture:** Copy-first. Lock the words → design the look → build the page. Each phase gates the
next: visual design needs final copy; the build needs final copy + design + a chosen stack.

**Tech Stack:** TBD in Phase 3 (bias: simple/fast — static site or lightweight framework).

**Source spec:** `docs/superpowers/specs/2026-06-08-landing-page-design.md`

---

## Phase 1 — Copy (READY NOW; interactive with owner)

Goal: a complete, owner-approved copy document for every section, saved to
`docs/copy/landing-page-copy.md`. This is the single source of truth the build will consume.

Working method: draft → owner reacts/rewrites (Alex shapes heavily, drawing on Forethought) →
lock. Draft 2–3 options for high-stakes lines (headline, CTA). Keep to the §3 voice spine in the
spec: abundance-led, "architects" summons, "not just productivity" contrast, honest/accurate.

- [ ] **Task 1.1 — Hero (Section 1).** Headline (lead direction A: "The architects of a more
  sensible future"), subtitle, primary CTA label. Deliver 2–3 headline + CTA options; lock one.
- [ ] **Task 1.2 — Top bar.** Site name/wordmark text, nav labels (Vision · The Field · Resources),
  and the persistent "Join the community" button label.
- [ ] **Task 1.3 — Why this, why now (Section 2).** The combined uplift + "not just productivity"
  copy, ending on the four value pillars (cognitive sovereignty · defense · new agreements →
  abundance). Section heading + body + pillar microcopy.
- [ ] **Task 1.4 — Field map (Section 3).** Section intro + the four cluster cards (name, one-line
  "what", 1–2 example tool sketches each, link text to the Forethought pieces). Decide which real
  orgs/tools (if any) appear in v1 vs. "early signals" placeholder copy.
- [ ] **Task 1.5 — Funders & broader push (Section 4).** Honest funder-interest copy (no implied
  commitments per spec §8) + the "what else we're pushing" / EOI framing.
- [ ] **Task 1.6 — The call + form (Section 5) and the join form itself.** Closing summons copy +
  form field labels/helper text + confirmation/thank-you message. Confirm final field list with
  owner (name, LinkedIn, "why interested", email, role selector).
- [ ] **Task 1.7 — Footer + microcopy.** Footer link labels (Contact · Funding · Expression of
  interest · Careers · writing library), plus any meta/SEO text (page title, meta description).
- [ ] **Task 1.8 — Assemble & lock.** Compile all sections into `docs/copy/landing-page-copy.md`;
  owner final read-through and approval. Commit.

**Phase 1 exit criteria:** owner has approved the full copy doc; it's committed.

---

## Phase 2 — Visual design (GATED on Phase 1; high priority per owner)

Goal: an agreed visual direction (the owner has stressed design matters a lot). Expand into its own
plan when Phase 1 is locked. Will use the `frontend-design` skill.

Likely shape (to be detailed later):
- [ ] Define visual identity: mood/tone, color, typography, imagery direction (abundance/flourishing,
  not generic-AI aesthetic).
- [ ] Mock up the chosen "Architects" arc; optionally also mock alternate arcs B and C (per spec §4)
  for comparison.
- [ ] Owner selects/approves a direction → becomes the design spec for the build.

**Phase 2 exit criteria:** owner-approved visual direction + component/layout decisions documented.

---

## Phase 3 — Build (GATED on Phases 1 & 2)

Goal: implement the page. Expand into a full TDD plan once copy + design + stack are fixed.

First decisions to make at the start of Phase 3 (currently undecided — would be placeholders now):
- [ ] Choose tech stack (static HTML/CSS vs. a framework e.g. Astro/Next), hosting, and the form
  backend (where applications land + reviewer workflow).
- [ ] Then write the detailed, TDD-style build plan: top bar + modal, each section, the join form
  (modal + inline), responsive/accessibility passes, deploy.

**Phase 3 exit criteria:** v1 page deployed; join form delivers applications to the owner.

---

## Out of scope (tracked elsewhere)
- Slack/Discord workspace setup; domain purchase; endorsement outreach; funder outreach. These feed
  the page's content but are separate workstreams.
