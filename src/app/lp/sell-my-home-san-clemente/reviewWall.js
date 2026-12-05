import { reviews, GOOGLE_RATING, GOOGLE_PROFILE_URL } from '../../reviews';

// Star rating summary + every client review, in the client's own words.
export function Stars({ className = '' }) {
  return <span className={`text-[#c9a96e] tracking-[0.12em] ${className}`} aria-hidden="true">★★★★★</span>;
}

export default function ReviewWall() {
  return (
    <section id="reviews" className="bg-[#ede7d9] text-[#1e2a2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="lp-serif text-4xl sm:text-5xl font-light leading-tight">What my clients say.</h2>
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="flex items-end gap-3" aria-label={`${GOOGLE_RATING.rating} out of 5 stars from ${GOOGLE_RATING.count} Google reviews`}>
            <span className="lp-serif text-5xl font-light leading-none text-[#12303d]">{GOOGLE_RATING.rating}</span>
            <span className="pb-0.5">
              <Stars className="block text-lg leading-none" />
              <span className="text-[13px] text-[#5b6466]">{GOOGLE_RATING.count} Google reviews</span>
            </span>
          </a>
        </div>
        <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin]">
          {reviews.map((r) => (
            <figure key={r.name} className="snap-start shrink-0 w-[82%] sm:w-[340px] rounded-lg bg-[#fbf8f1] p-6 flex flex-col">
              <Stars className="text-base" />
              <blockquote className="mt-3 text-[15px] leading-relaxed text-[#3f4a4d] flex-1">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 pt-4 border-t border-[#e4ddcc] flex items-center justify-between text-sm">
                <span className="font-semibold">{r.name}</span>
                <span className="text-[#8a8f8c]">{r.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
