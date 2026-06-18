// Generates the placeholder org monogram logos used in the two logo walls
// (Hero `heroProof.marks` and Funders `funders.logos`). These stand in for
// real organisations we have not yet confirmed, so each mark is also tagged
// `placeholder: true` in src/content/site.ts. Re-run with: node scripts/gen-placeholder-logos.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "logos");
const SIZE = 64; // exported at ~3x the 20-22px render box for retina crispness

// Tints tuned to the light "Luminous" palette (paper #fff9f2, ink #2a2118).
const MARKS = [
  { file: "northfield.png", letter: "N", bg: "#dff0ed", fg: "#3f8d83", border: "#bfe0da" }, // teal
  { file: "keel.png",       letter: "K", bg: "#f9e3d8", fg: "#c25a30", border: "#eecbb9" }, // terracotta
  { file: "continuity.png", letter: "C", bg: "#fbeecb", fg: "#8a6414", border: "#f0dca6" }, // honey
  { file: "meridian.png",   letter: "M", bg: "#f7dedb", fg: "#c26057", border: "#efc7c2" }, // rose
  { file: "lattice.png",    letter: "L", bg: "#efe7dd", fg: "#2a2118", border: "#e2d5c6" }, // ink
];

const r = 14;
const monogram = ({ letter, bg, fg, border }) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  <rect x="0.75" y="0.75" width="${SIZE - 1.5}" height="${SIZE - 1.5}" rx="${r}" ry="${r}" fill="${bg}" stroke="${border}" stroke-width="1.5"/>
  <text x="${SIZE / 2}" y="46" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700" fill="${fg}" text-anchor="middle">${letter}</text>
</svg>`;

await Promise.all(
  MARKS.map((m) =>
    sharp(Buffer.from(monogram(m))).png().toFile(join(OUT, m.file)).then(() => console.log("wrote", m.file)),
  ),
);
