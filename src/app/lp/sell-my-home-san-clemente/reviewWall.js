import { reviews, GOOGLE_RATING, GOOGLE_PROFILE_URL } from '../../reviews';

// Star rating summary + every client review, in the client's own words.
export function Stars({ className = '' }) {
  return <span className={`text-amber-400 tracking-[0.15em] ${className}`} aria-hidden="true">★★★★★</span>;
}

export function RatingBadge({ light = false }) {
  return (
    <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-sm ${light ? 'text-white/90' : 'text-gray-800'}`} aria-label={`${GOOGLE_RATING.rating} out of 5 stars from ${GOOGLE_RATING.count} Google reviews`}>
      <span className="f1 text-lg">{GOOGLE_RATING.rating}</span>
      <Stars className="text-base" />
      <span className={light ? 'text-white/70' : 'text-gray-500'}>{GOOGLE_RATING.count} Google reviews</span>
    </a>
  );
}

export default function ReviewWall() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#e2ded4]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="uppercase text-xs tracking-[0.3em] f2 mb-3 text-gray-600">Client reviews</p>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">You&apos;ll be in good hands</h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="f1 text-5xl sm:text-6xl font-light">{GOOGLE_RATING.rating}</p>
            <div>
              <Stars className="text-xl" />
              <p className="text-sm text-gray-600">{GOOGLE_RATING.count} Google reviews</p>
            </div>
          </div>
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {reviews.map((r) => (
            <figure key={r.name} className="bg-white p-6 sm:p-8 flex flex-col">
              <Stars className="text-lg" />
              <blockquote className="mt-3 text-gray-800 leading-relaxed text-[17px] flex-1">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm uppercase tracking-[0.16em] text-gray-500">{r.name} · {r.role}</figcaption>
            </figure>
          ))}
        </div>
        <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block text-sm uppercase tracking-[0.16em] underline underline-offset-4 text-gray-700">Read the reviews on Google</a>
      </div>
    </section>
  );
}
