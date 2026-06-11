# Visual Proof Round Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace asserted credibility with shown credibility: hero proof strip + sketch band, real Forethought sketches and logo chips in the field map, and a proof wall in "You won't be building alone".

**Architecture:** All copy/content changes land in the single content model (`web/src/content/site.ts`); the three touched components (`Hero.tsx`, `FieldMap.tsx`, `Funders.tsx`) render from it; styles join the hand-rolled CSS system in `web/src/app/globals.css` (custom properties: `--terracotta`, `--ink`, `--ink-mid`, `--line`, `--card`, `--font-display`). Images are self-hosted under `web/public/`.

**Tech Stack:** Next.js (App Router) + custom CSS. No test infrastructure exists; verification is `npm run build` + visual review on localhost (matches every prior round in `docs/design/build-log.md`).

**Spec:** `docs/superpowers/specs/2026-06-11-visual-proof-design.md`

---

### Task 1: Download Forethought sketches

**Files:**
- Create: `web/public/sketches/forethought/*.png` (17 files)

- [ ] **Step 1: Download all sketches from the Contentful CDN**

URLs live in `docs/reference/forethought-sketches/*.md`. Download with this mapping (filename → URL path on `https://images.ctfassets.net/`):

| Local file | CDN path |
| --- | --- |
| `angels-overview.png` | `4owxfjx3z3if/6ZouNnuL1W3O2BNMAnXBIv/6fb560e520b41a3c89c970a5ac5dc753/angels-on-shoulder-sketches.png` |
| `guardian-angel.png` | `4owxfjx3z3if/Z0PBZYADbcZCnWg2sZDyH/2c2106c2664e5ac60fba79ff9413fd5b/guardian-angel-sketch.png` |
| `deep-briefing.png` | `4owxfjx3z3if/3hu8pJJ4to6qJKwQQF30H2/39e82610ad480c1058b6a2a60d957ae2/deep-briefing-sketch.png` |
| `reflection-scaffolding.png` | `4owxfjx3z3if/3oSe5j7y3ZXbQmarLm4RwR/5a62730faaafae4e4cd8d178a269c999/reflection-scaffolding-sketch.png` |
| `aligned-recommender.png` | `4owxfjx3z3if/21HTSZlt0DHGEcn6G9WgnP/b329632c7589cc5f7ec0ef62d2cca003/aligned-recommender-sketch.png` |
| `epistemics-overview.png` | `4owxfjx3z3if/5oyVl0Cswp8LoxshS5C5Xm/061677b3c3e636d36c25d3687517faa5/collective-epistemics-sketches.png` |
| `community-notes.png` | `4owxfjx3z3if/22B2sMGviFJBCj5uqSTAs/f614ec3f9dedbb7c3e830e0fc2c18048/community-notes-context-card.png` |
| `reliability-tracking.png` | `4owxfjx3z3if/x8fE2pdiCAIyoFVPRzDqF/39b7cc11ec8fa36922ecb8afa3face10/reliability-tracking-mobile-interface.png` |
| `provenance-tracing.png` | `4owxfjx3z3if/7roY8bfsZDYLSrpbVI2YQx/46bc403f8e084147a73957d7556e222b/provenance-tracing-system-diagram.png` |
| `epistemic-virtue-evals.png` | `4owxfjx3z3if/6ao6zXXibQISCV4BM46nJp/bb00438aa0aa91e7121fa7976efd7215/epistemic-virtue-evals-feedback-loop.png` |
| `strategic-awareness-overview.png` | `4owxfjx3z3if/5708lRCntlt6xX3HWjuW09/291f483632a8625725020775eb6dc51f/strategic-awareness-ai-sketch.png` |
| `ai-forecasting.png` | `4owxfjx3z3if/6Sr33Qs8czUF01EDdHFSYt/704a0bb6fdfaf9ee599a10e417e5b0fa/ai-forecasting-sketch.png` |
| `scenario-planning.png` | `4owxfjx3z3if/6UKjfBKCUUHICuMHraWYfb/b3c1e926e0fc96cdb6e4f4f570f7b9a6/ai-scenario-planning-map.png` |
| `automated-osint.png` | `4owxfjx3z3if/6dbG1mDRgTIhIcBG1NfKWe/97e54c83945f7000141f67e51f7f99a9/ai-automated-osint-sketch.png` |
| `coordination-overview.png` | `4owxfjx3z3if/6tYtIOMkE0uWD0uLINy4gi/56c9ec10c66887f03bf2b33df70abcd9/coordination-tech-cover-beige.png` |
| `automated-negotiation.png` | `4owxfjx3z3if/2ARaa86WEc6DrkZLPHgA0f/9c7d6048ba8bd05a286390e3b1985ee3/automated-negotiation.png` |
| `arbitration.png` | `4owxfjx3z3if/4kMDCzMIsHxnCn5xkMl2EV/a39a8996bfbcd08b43eb8915e39ea6e6/arbitrarily-easy-arbitration.png` |
| `fast-facilitation.png` | `4owxfjx3z3if/1Gsxp8XHYmfpJ7MSFob2qr/a25a289fd12237b73639bcc64e23f0b4/fast-facilitation.png` |

Bash:

```bash
mkdir -p web/public/sketches/forethought && cd web/public/sketches/forethought
curl -fsSL -o angels-overview.png "https://images.ctfassets.net/4owxfjx3z3if/6ZouNnuL1W3O2BNMAnXBIv/6fb560e520b41a3c89c970a5ac5dc753/angels-on-shoulder-sketches.png"
# ... one curl per row of the table above, append "?w=1200" if files exceed ~1.5 MB
```

- [ ] **Step 2: Verify all 18 files exist and are non-trivial (> 10 KB each)**

Run: `ls -la web/public/sketches/forethought/` and confirm no zero-byte files. Open one in the Read tool to confirm it is a real image.

- [ ] **Step 3: Commit**

```bash
git add web/public/sketches/forethought && git commit -m "assets: self-host Forethought design sketches (credited on render)"
```

### Task 2: Source logo marks

**Files:**
- Create: `web/public/logos/*.png`

- [ ] **Step 1: Download marks via the Google favicon service**

```bash
mkdir -p web/public/logos && cd web/public/logos
for pair in "metaculus:metaculus.com" "manifold:manifold.markets" "polis:pol.is" "community-notes:communitynotes.x.com" "roastmypost:roastmypost.org" "forethought:forethought.org" "openphil:openphilanthropy.org" "flf:flf.org" "sff:survivalandflourishing.fund" "mats:matsprogram.org" "slack:slack.com"; do
  name="${pair%%:*}"; domain="${pair##*:}"
  curl -fsSL -o "$name.png" "https://www.google.com/s2/favicons?domain=$domain&sz=128" || echo "MISS: $name"
done
```

- [ ] **Step 2: Inspect each downloaded mark with the Read tool**

Any mark that failed, is a generic globe icon, or is illegible at small size: drop the file and leave that entry text-only in the content model (rule: no invented logos). Record which are real in the Task 3 content.

- [ ] **Step 3: Commit**

```bash
git add web/public/logos && git commit -m "assets: tool and funder marks for proof strip/chips (placeholders flagged in content)"
```

### Task 3: Content model changes (`site.ts`)

**Files:**
- Modify: `web/src/content/site.ts`

- [ ] **Step 1: Add hero proof + sketch band content**

After the `hero` export:

```ts
export type Mark = {
  name: string;
  logo?: string; // /logos/*.png; absent -> text wordmark
  href?: string;
  placeholder?: boolean; // true = NOT confirmed; must be cleared before public launch
};

export const heroProof: { label: string; marks: Mark[] } = {
  label: "With support and research from",
  marks: [
    { name: "Forethought", logo: "/logos/forethought.png", href: "https://www.forethought.org" },
    { name: "Open Philanthropy", logo: "/logos/openphil.png", href: "https://www.openphilanthropy.org", placeholder: true },
    { name: "Future of Life Foundation", logo: "/logos/flf.png", href: "https://www.flf.org", placeholder: true },
    { name: "Survival and Flourishing Fund", logo: "/logos/sff.png", href: "https://survivalandflourishing.fund", placeholder: true },
    { name: "MATS", logo: "/logos/mats.png", href: "https://www.matsprogram.org", placeholder: true },
  ],
};

export const sketchBand: { src: string; alt: string; domainId: string }[] = [
  { src: "/sketches/forethought/guardian-angel.png", alt: "Guardian Angel design sketch", domainId: "cognitive-sovereignty" },
  { src: "/sketches/forethought/community-notes.png", alt: "Community Notes context card sketch", domainId: "shared-reality" },
  { src: "/sketches/forethought/ai-forecasting.png", alt: "AI forecasting design sketch", domainId: "clear-sight" },
  { src: "/sketches/forethought/automated-negotiation.png", alt: "Automated negotiation design sketch", domainId: "coordination" },
];
```

- [ ] **Step 2: Extend `Tool` and `shippingNow` types; rewire domain sketches**

```ts
export type Tool = { name: string; desc: string; sketch?: string };
export type ShippingTool = { name: string; href?: string; logo?: string };
```

- Each `Domain.sketch` switches to its overview montage: `/sketches/forethought/angels-overview.png`, `epistemics-overview.png`, `strategic-awareness-overview.png`, `coordination-overview.png`.
- Add to `Domain`: `sketchCredit: string` (the cluster URL; rendered as "Design sketch · Forethought").
- Per-tool `sketch` values: Guardian Angels → `guardian-angel.png`, Deep Briefing → `deep-briefing.png`, Reflection Scaffolding → `reflection-scaffolding.png`, Aligned Recommenders → `aligned-recommender.png`, Community Notes for Everything → `community-notes.png`, Reliability Tracking → `reliability-tracking.png`, Provenance Tracing → `provenance-tracing.png`, Epistemic Virtue Evals → `epistemic-virtue-evals.png`, Ambient Superforecasting → `ai-forecasting.png`, Scenario Planning on Tap → `scenario-planning.png`, Automated OSINT → `automated-osint.png`, Automated Negotiation → `automated-negotiation.png`, Arbitrarily Easy Arbitration → `arbitration.png`, Fast Facilitation → `fast-facilitation.png`. AI Delegates: no sketch.
- `shippingNow` becomes `ShippingTool[]`:

```ts
shippingNow: [
  { name: "X Community Notes", href: "https://communitynotes.x.com", logo: "/logos/community-notes.png" },
  { name: "roastmypost", href: "https://roastmypost.org", logo: "/logos/roastmypost.png" },
],
// clear-sight:
shippingNow: [
  { name: "Metaculus", href: "https://www.metaculus.com", logo: "/logos/metaculus.png" },
  { name: "Manifold", href: "https://manifold.markets", logo: "/logos/manifold.png" },
],
// coordination:
shippingNow: [
  { name: "Polis", href: "https://pol.is", logo: "/logos/polis.png" },
  { name: "Habermas Machine" },
  { name: "Chord" },
],
```

(Drop `logo` keys for any mark rejected in Task 2 Step 2.)

- [ ] **Step 3: Replace `funders` with the proof wall content**

```ts
export type Quote = {
  text: string;
  attribution: string; // role-attributed unless a real public quote
  href?: string; // source link for real public quotes
  placeholder?: boolean;
};

export const funders = {
  heading: "You won’t be building alone",
  body: [
    "We exist to connect builders with the ideas, the collaborators, and the funding to make them real.",
  ],
  logosLabel: "The field’s backers and builders",
  logos: [/* Mark[]: the non-hero set, placeholders flagged; filled in Task 6 */] as Mark[],
  quotes: [/* Quote[]: filled by Task 7 */] as Quote[],
  community: {
    line: "Builders are already comparing notes in our Slack.",
    count: "120+ builders inside", // PLACEHOLDER count: confirm real number with Alex
    slackLogo: "/logos/slack.png",
    cta: "Join the community",
  },
};
```

- [ ] **Step 4: Verify compile**

Run: `cd web && npx tsc --noEmit` (or `npm run build`). Expected: type errors ONLY in components not yet updated (`FieldMap.tsx` reading `shippingNow` as strings). That is fine; they're fixed in Tasks 4-6. If building, defer this step to Task 6.

- [ ] **Step 5: Commit** (may fold into Task 4's commit if the type break makes an atomic commit dishonest; keep the tree compiling per commit by committing Tasks 3+4+5 together if needed)

### Task 4: Hero rebuild

**Files:**
- Modify: `web/src/components/Hero.tsx`
- Modify: `web/src/app/globals.css` (hero block, ~line 173)
- Delete: `web/public/sketches/hero/hero-light.png`

- [ ] **Step 1: Replace the hero art block in `Hero.tsx`**

```tsx
import Image from "next/image";
import { hero, heroProof, sketchBand } from "@/content/site";
import { emphasise } from "@/lib/emphasis";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-inner">
        <p className="eyebrow anim d1">{hero.eyebrow}</p>
        <h1 className="hero-title anim d2">{emphasise(hero.headline)}</h1>
        <p className="hero-lede anim d3">{emphasise(hero.subtitle)}</p>
        <div className="hero-cta anim d4">
          <a href="#join" className="btn btn-terra btn-big">{hero.primaryCta}</a>
          <a href="#field" className="ghost-link">{hero.secondaryCta} ↓</a>
        </div>
        <div className="proof-strip anim d5" aria-label={heroProof.label}>
          <span className="proof-label">{heroProof.label}</span>
          <ul>
            {heroProof.marks.map((m) => (
              <li key={m.name}>
                <a href={m.href} target="_blank" rel="noreferrer" className="proof-mark">
                  {m.logo && <Image src={m.logo} alt="" width={20} height={20} />}
                  <span>{m.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="sketch-band anim d5">
          {sketchBand.map((s) => (
            <a key={s.domainId} href={`#${s.domainId}`} className="sketch-thumb">
              <Image src={s.src} alt={s.alt} width={300} height={200} priority />
            </a>
          ))}
          <p className="sketch-band-credit">
            Design sketches by <a href="https://www.forethought.org/design-sketches" target="_blank" rel="noreferrer">Forethought</a>. Click one to see what it needs.
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: CSS — replace `.hero-art` rules with proof strip + sketch band**

In `globals.css`, delete `.hero-art`, `.hero-art::before`, `.hero-art img` and add:

```css
.proof-strip { margin-top: 40px; }
.proof-strip .proof-label { display: block; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 14px; }
.proof-strip ul { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 28px; padding: 0; margin: 0; }
.proof-mark { display: inline-flex; align-items: center; gap: 8px; color: var(--ink-mid); font-size: 0.95rem; text-decoration: none; filter: grayscale(1); opacity: 0.62; transition: filter 0.25s, opacity 0.25s; }
.proof-mark:hover { filter: grayscale(0); opacity: 1; }
.proof-mark img { border-radius: 4px; }
.sketch-band { margin: 44px auto 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; max-width: 860px; }
.sketch-thumb { display: block; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: var(--card); transition: transform 0.25s, box-shadow 0.25s; }
.sketch-thumb:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(42, 33, 24, 0.12); }
.sketch-thumb img { width: 100%; height: 150px; object-fit: cover; object-position: top; display: block; }
.sketch-band-credit { grid-column: 1 / -1; font-size: 0.85rem; color: var(--ink-soft); margin-top: 6px; }
.sketch-band-credit a { color: inherit; }
@media (max-width: 720px) { .sketch-band { grid-template-columns: repeat(2, 1fr); } }
```

- [ ] **Step 3: Delete the panorama**

```bash
git rm web/public/sketches/hero/hero-light.png
```

- [ ] **Step 4: Verify on dev server** — hero renders strip + band, band thumbnails deep-link to `#<domainId>` (anchors land in Task 5), no console errors.

- [ ] **Step 5: Commit** (with Task 3 if types were left broken there)

```bash
git add -A && git commit -m "site: hero proof strip + Forethought sketch band, panorama cut"
```

### Task 5: Field map rebuild

**Files:**
- Modify: `web/src/components/FieldMap.tsx`
- Modify: `web/src/app/globals.css` (field block, ~line 198)
- Delete: `web/public/sketches/domains/*.png` (4 files)

- [ ] **Step 1: Update `FieldMap.tsx`**

Changes to the existing component (keep everything else):

- Add `id={d.id}` to each `<article>` so the hero band can deep-link.
- Card-face image: `loading` stays default except the FIRST domain gets `priority` (it is the likely new LCP); add below it a credit line:

```tsx
<a className="sketch-credit" href={d.clusterUrl} target="_blank" rel="noreferrer">
  Design sketch · Forethought
</a>
```

- Per-tool sketches inside the `<details>`:

```tsx
<details>
  <summary>{t.name}</summary>
  <p>{t.desc}</p>
  {t.sketch && (
    <span className="tool-sketch">
      <Image src={t.sketch} alt={`Forethought design sketch: ${t.name}`} width={640} height={420} />
      <a href={d.clusterUrl} target="_blank" rel="noreferrer">Design sketch · Forethought</a>
    </span>
  )}
</details>
```

- Shipping chips:

```tsx
<div className="ship">
  {d.shippingNow.map((s) =>
    s.href ? (
      <a key={s.name} className="chip" href={s.href} target="_blank" rel="noreferrer">
        {s.logo && <Image src={s.logo} alt="" width={16} height={16} />}
        {s.name}
      </a>
    ) : (
      <span key={s.name} className="chip chip-flat">{s.name}</span>
    )
  )}
</div>
```

- [ ] **Step 2: CSS additions**

```css
.sketch-credit { display: inline-block; margin-top: 10px; font-size: 0.8rem; letter-spacing: 0.06em; color: var(--ink-soft); text-decoration: none; }
.sketch-credit:hover { color: var(--ink-mid); }
.tool-sketch { display: block; margin: 12px 0 4px; }
.tool-sketch img { width: 100%; max-width: 480px; height: auto; border: 1px solid var(--line); border-radius: 8px; background: #fff; }
.tool-sketch a { display: block; font-size: 0.78rem; color: var(--ink-soft); margin-top: 6px; text-decoration: none; }
.chip { display: inline-flex; align-items: center; gap: 7px; font-size: 0.92rem; color: var(--ink); text-decoration: none; border: 1px solid var(--line); border-radius: 999px; padding: 5px 14px; background: var(--card); transition: border-color 0.2s; }
.chip:hover { border-color: var(--accent-deep, var(--terracotta)); }
.chip img { border-radius: 3px; }
.chip-flat { opacity: 0.8; }
```

Remove the old `.ship .s` dot rules if nothing else uses them.

- [ ] **Step 3: Delete old domain images**

```bash
git rm web/public/sketches/domains/clear-sight.png web/public/sketches/domains/cognitive-sovereignty.png web/public/sketches/domains/coordination.png web/public/sketches/domains/shared-reality.png
```

- [ ] **Step 4: Verify** — `npx tsc --noEmit` clean; on localhost: anchors work from hero band, every expanded tool with a sketch shows it credited, chips link out, "wide open" state intact on Wiser decisions.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "site: field map runs real Forethought sketches + shipping-now logo chips"
```

### Task 6: Proof wall

**Files:**
- Modify: `web/src/components/Funders.tsx`
- Modify: `web/src/app/globals.css` (funders block, ~line 263)
- Modify: `web/src/content/site.ts` (fill `funders.logos`)

- [ ] **Step 1: Fill `funders.logos`** (placeholders, minimal overlap with hero strip)

```ts
logos: [
  { name: "Open Philanthropy", logo: "/logos/openphil.png", href: "https://www.openphilanthropy.org", placeholder: true },
  { name: "Future of Life Foundation", logo: "/logos/flf.png", href: "https://www.flf.org", placeholder: true },
  { name: "Survival and Flourishing Fund", logo: "/logos/sff.png", href: "https://survivalandflourishing.fund", placeholder: true },
  { name: "Forethought", logo: "/logos/forethought.png", href: "https://www.forethought.org" },
  { name: "MATS", logo: "/logos/mats.png", href: "https://www.matsprogram.org", placeholder: true },
],
```

- [ ] **Step 2: Rebuild `Funders.tsx`**

```tsx
import Image from "next/image";
import { funders } from "@/content/site";

const AVATARS = ["AK", "JM", "SR", "TN", "LP", "EW", "DC"]; // placeholder initials until members opt in

export default function Funders() {
  return (
    <section className="funders">
      <div className="wrap center">
        <span className="eyebrow">You won&apos;t be alone</span>
        <h2 className="section-title">{funders.heading}</h2>
        {funders.body.map((p, i) => (
          <p className="lede" key={i}>{p}</p>
        ))}

        <div className="wall-logos" aria-label={funders.logosLabel}>
          {funders.logos.map((m) => (
            <a key={m.name} className="proof-mark" href={m.href} target="_blank" rel="noreferrer">
              {m.logo && <Image src={m.logo} alt="" width={22} height={22} />}
              <span>{m.name}</span>
            </a>
          ))}
        </div>

        <div className="wall-quotes">
          {funders.quotes.map((q) => (
            <figure className="quote-card" key={q.attribution}>
              <blockquote>{q.text}</blockquote>
              <figcaption>
                {q.href ? <a href={q.href} target="_blank" rel="noreferrer">{q.attribution}</a> : q.attribution}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="wall-community">
          <span className="avatars" aria-hidden>
            {AVATARS.map((a, i) => (
              <span className={`avatar av${i % 4}`} key={a}>{a}</span>
            ))}
          </span>
          <Image src={funders.community.slackLogo} alt="Slack" width={22} height={22} />
          <span className="community-line">
            {funders.community.line} <strong>{funders.community.count}</strong>
          </span>
        </div>

        <div className="funders-cta">
          <a href="#join" className="btn btn-terra btn-big">{funders.community.cta}</a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: CSS additions**

```css
.wall-logos { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 30px; margin: 34px auto 8px; }
.wall-quotes { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; max-width: 920px; margin: 30px auto 0; text-align: left; }
.quote-card { margin: 0; padding: 22px 24px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; }
.quote-card blockquote { margin: 0; font-family: var(--font-display); font-size: 1.08rem; line-height: 1.45; color: var(--ink); }
.quote-card figcaption { margin-top: 12px; font-size: 0.85rem; color: var(--ink-soft); }
.quote-card figcaption a { color: inherit; }
.wall-community { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 34px; flex-wrap: wrap; }
.avatars { display: inline-flex; }
.avatar { width: 34px; height: 34px; border-radius: 50%; border: 2px solid var(--paper); display: inline-flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 600; color: #fff; margin-left: -8px; }
.avatar:first-child { margin-left: 0; }
.av0 { background: var(--terracotta); } .av1 { background: var(--teal-deep); } .av2 { background: var(--honey-deep); } .av3 { background: var(--rose-deep); }
.community-line { color: var(--ink-mid); font-size: 0.98rem; }
```

- [ ] **Step 4: Verify** — `npx tsc --noEmit` clean (this closes the Task 3 type break if any); visual check.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "site: 'You won't be building alone' becomes the proof wall"
```

### Task 7: Quotes (source real, fall back to role-attributed)

**Files:**
- Modify: `web/src/content/site.ts` (`funders.quotes`)

- [ ] **Step 1: Try to source 2-3 REAL public quotes** (tier 1 of the spec rule). Search:
  - Vitalik Buterin's 2023 post on Community Notes ("What do I think about Community Notes?") — verify exact wording + URL before use.
  - Audrey Tang on bridging systems / broad listening.
  - DeepMind's Habermas Machine coverage (Science, Oct 2024) for a quotable line from the authors.

  A quote is usable ONLY if the exact wording is verified at a live URL. Attribute + link.

- [ ] **Step 2: Fill gaps with role-attributed placeholders** (tier 3; user-approved invention; NEVER a real name):

```ts
quotes: [
  {
    text: "The bottleneck in this field isn’t money or ideas. It’s builders. Every serious attempt gets attention.",
    attribution: "Programme officer, AI philanthropy",
    placeholder: true,
  },
  {
    text: "The design sketches are public. The research is mapped. Someone just has to build the things.",
    attribution: "Research lead, epistemics organisation",
    placeholder: true,
  },
],
```

- [ ] **Step 3: Commit**

```bash
git add web/src/content/site.ts && git commit -m "site: proof wall quotes (verified public where found, role placeholders otherwise)"
```

### Task 8: Full verification pass

- [ ] **Step 1:** `cd web && npm run build` — expected: clean production build, zero type errors.
- [ ] **Step 2:** Dev server + browser screenshots (Playwright or chrome-devtools MCP) at desktop (1280w) and mobile (390w): hero, one expanded field-map tool, proof wall.
- [ ] **Step 3:** Click-test: sketch band → domain anchors; chips → external sites; quote source links live.
- [ ] **Step 4:** `grep -n "placeholder: true" web/src/content/site.ts` — output IS the permissions ask-list; confirm it matches spec §8.
- [ ] **Step 5:** Show screenshots to Alex for visual sign-off.

### Task 9: Documentation

- [ ] **Step 1:** Build-log entry in `docs/design/build-log.md` ("Visual proof round"): what changed, asset provenance, the placeholder/permissions list, verification notes.
- [ ] **Step 2:** Update memory: feedback-round memory's "larger visual changes" item moves to done; record the placeholder-permissions pass as the new open gate.
- [ ] **Step 3:** Commit docs.

---

## Self-review notes

- Spec coverage: §3 hero → Task 4; §4 field map → Tasks 1, 3, 5; §5 proof wall → Tasks 2, 3, 6, 7; §2 guardrails → `placeholder` flags (Tasks 3, 6, 7) + grep in Task 8; §6 cut list → Tasks 4, 5 (spot illustrations untouched); §9 verification → Task 8 (LCP: `priority` on first domain image, Task 5).
- Type consistency: `Mark` (Task 3) used by hero strip + `funders.logos`; `ShippingTool` matches Task 5's chip render; `Quote` matches Task 6's quote cards.
- Known risk: favicon downloads may fail or be ugly — explicit fallback to text wordmarks is built into Task 2 Step 2 and the optional `logo` field.
