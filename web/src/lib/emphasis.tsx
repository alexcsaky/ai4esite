import { Fragment } from "react";

// Wrap occurrences (case-insensitive) of `word` in an <em> for the Luminous
// serif-italic accent, leaving the rest of the copy intact. Keeps the headline
// copy itself in site.ts as the single source of truth.
export function emphasise(text: string, word: string) {
  const parts = text.split(new RegExp(`(${word})`, "i"));
  return parts.map((part, i) =>
    part.toLowerCase() === word.toLowerCase() ? (
      <em key={i}>{part}</em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}
