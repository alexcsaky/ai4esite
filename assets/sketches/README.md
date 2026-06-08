# Sketch assets

Hand-drawn sketches are the signature visual motif of the site (see
`docs/design/references/` for the AI Resilience + Forethought inspiration). This folder is where
finished artwork lives. Drop files in, and the site picks them up.

## Your workflow → here
1. Sketch by hand.
2. Tidy / colour with an AI image model.
3. Export (see formats below).
4. Drop into the right subfolder using the naming convention.

## Folder structure & naming
```
assets/sketches/
  hero/        hero.<png|svg>                         ← the signature wide showpiece scene
  domains/     cognitive-sovereignty.<png|svg>        ← one per field-map card
               shared-reality.<png|svg>
               clear-sight.<png|svg>
               coordination.<png|svg>
  spot/        pillar-cognitive-sovereignty.<png|svg> ← small marginal doodles (optional)
               pillar-shared-reality.<png|svg>
               pillar-clear-sight.<png|svg>
               pillar-coordination.<png|svg>
               join.<png|svg>  footer.<png|svg>
  _samples/    (placeholder art for the blend sandbox — not used on the real site)
```

## Export formats (decided: static sketches, blended in)
- **Ink line-art on white paper** → export as-is (PNG/JPG is fine). On the page we use
  `mix-blend-mode: multiply` so the white paper disappears against the warm background. No masking
  needed from you. (Note: multiply *darkens* colours, so this is best for mostly-ink sketches.)
- **Colour-heavy art** (like a full hero scene) → export a **transparent PNG** (no white box), so it
  can sit on any background. If your tool can't, hand me the white-background version and I'll remove
  the background for the hero piece.
- **SVG** is welcome if your tool exports it (crisp at any size, tiny files), but not required.

## Test it
Open `docs/design/sketch-sandbox.html` to see how a sketch behaves on warm / tinted / dark
backgrounds with the masking treatment. Replace the sample with your real art to preview it instantly.
