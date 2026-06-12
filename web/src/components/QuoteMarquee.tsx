import type { Quote } from "@/content/site";

function QuoteSet({ quotes, hidden }: { quotes: Quote[]; hidden?: boolean }) {
  return (
    <div className="quote-set" aria-hidden={hidden}>
      {quotes.map((q) => (
        <figure className="quote-card" key={q.attribution}>
          <blockquote>{q.text}</blockquote>
          <figcaption>
            {q.href ? (
              <a href={q.href} target="_blank" rel="noreferrer" tabIndex={hidden ? -1 : undefined}>
                {q.attribution}
              </a>
            ) : (
              q.attribution
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// Auto-scrolling marquee, pure CSS: the track holds two copies of the quote
// set and translates by exactly one copy, so the loop is seamless. Hover or
// focus pauses it; touch and reduced-motion users get a static, manually
// scrollable strip instead (see globals.css).
export default function QuoteMarquee({ quotes }: { quotes: Quote[] }) {
  return (
    <div className="quote-marquee">
      <div className="quote-track">
        <QuoteSet quotes={quotes} />
        <QuoteSet quotes={quotes} hidden />
      </div>
    </div>
  );
}
