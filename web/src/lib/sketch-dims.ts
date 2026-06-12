// Intrinsic pixel sizes of the sketch PNGs in public/sketches. next/image
// reserves layout space from the declared width/height ratio; declaring the
// true ratio prevents reflow when each lazy-loaded image arrives.
const sketchDims: Record<string, { width: number; height: number }> = {
  "/sketches/forethought/ai-forecasting.png": { width: 2732, height: 1318 },
  "/sketches/forethought/aligned-recommender.png": { width: 1200, height: 828 },
  "/sketches/forethought/angels-overview.png": { width: 2172, height: 1476 },
  "/sketches/forethought/arbitration.png": { width: 2732, height: 2048 },
  "/sketches/forethought/automated-negotiation.png": { width: 1999, height: 1496 },
  "/sketches/forethought/automated-osint.png": { width: 2732, height: 1770 },
  "/sketches/forethought/community-notes.png": { width: 960, height: 720 },
  "/sketches/forethought/coordination-overview.png": { width: 1728, height: 1356 },
  "/sketches/forethought/deep-briefing.png": { width: 2643, height: 1788 },
  "/sketches/forethought/epistemic-virtue-evals.png": { width: 1003, height: 574 },
  "/sketches/forethought/epistemics-overview.png": { width: 2172, height: 1476 },
  "/sketches/forethought/fast-facilitation.png": { width: 1200, height: 769 },
  "/sketches/forethought/guardian-angel.png": { width: 1200, height: 943 },
  "/sketches/forethought/provenance-tracing.png": { width: 3219, height: 2083 },
  "/sketches/forethought/reflection-scaffolding.png": { width: 1200, height: 801 },
  "/sketches/forethought/reliability-tracking.png": { width: 1984, height: 1318 },
  "/sketches/forethought/scenario-planning.png": { width: 1444, height: 1304 },
  "/sketches/forethought/strategic-awareness-overview.png": { width: 2172, height: 1476 },
  "/sketches/spot/footer.png": { width: 1024, height: 1024 },
};

export function dims(src: string) {
  return sketchDims[src] ?? { width: 1024, height: 1024 };
}
