// Copy in site.ts marks accent words as *word*; render the markers as <em>
// (the Luminous serif-italic accent). Keeping the markers in the content
// means copy and emphasis change together in the one file that owns copy.
export function emphasise(text: string) {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

// Marker-free version for plain-text contexts (metadata, alt text).
export function plain(text: string) {
  return text.replace(/\*/g, "");
}
