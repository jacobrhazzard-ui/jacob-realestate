import { Check } from 'lucide-react';
import ShowcasePreview from './showcasePreview';

// Zillow Showcase section. Every figure is Zillow's own published number, from
// https://grow.zillow.com/showcase/showcase-facts-seller (read Dec 4, 2026).
// Don't change a number without checking that page; keep the source note with it.
const SOURCE_URL = 'https://grow.zillow.com/showcase/showcase-facts-seller';

const results = [
  { v: '+79%', l: 'more page views' },
  { v: '+76%', l: 'more saves' },
  { v: '+91%', l: 'more shares' },
];


export default function ZillowShowcase() {
  return (
    <section id="zillow" className="bg-[#ede7d9] text-[#1e2a2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-start">
        {/* Left: Showcase-style preview of Jacob's listing */}
        <div className="order-2 lg:order-1">
          <ShowcasePreview />
        </div>

        {/* Right: headline + results */}
        <div className="order-1 lg:order-2">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#a8874c]">Zillow Showcase</p>
          <h2 className="mt-3 lp-serif text-4xl sm:text-5xl font-light leading-[1.08]">Most homes just get listed on Zillow. Yours gets <em className="text-[#1d5a70]">showcased</em>.</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#3f4a4d]">
            Zillow is where buyers start, and Showcase is its premium listing, used on fewer than 1% of Zillow listings. <strong className="text-[#1e2a2e]">As a Zillow Showcase agent, I can list your home in it.</strong>
          </p>
          <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#5b6466]">The results</p>
          <div className="mt-3 grid grid-cols-3 rounded-lg bg-[#fbf8f1] divide-x divide-[#dcd5c4] border border-[#dcd5c4]">
            {results.map((r) => (
              <div key={r.l} className="p-4 sm:p-5 text-center">
                <p className="lp-serif text-3xl sm:text-[2.6rem] font-light text-[#12303d]">{r.v}</p>
                <p className="mt-1 text-sm text-[#3f4a4d]">{r.l}</p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[13px] text-[#5b6466]">Showcase listings vs. similar nearby listings, first 14 days. Source: Zillow.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#12303d] text-[#f5f1e7] p-4">
              <p className="lp-serif text-3xl font-light">2%</p>
              <p className="text-sm text-[#d3dee2]">higher sale price on average</p>
            </div>
            <div className="rounded-lg bg-[#12303d] text-[#f5f1e7] p-4">
              <p className="lp-serif text-3xl font-light">Faster</p>
              <p className="text-sm text-[#d3dee2]">more likely to go pending in the first 14 days</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Top of search', 'Stands out on the map', 'Full-screen photos', 'Floor plan & tour', 'Sent to matching buyers', 'My contact info on it'].map((c, i) => (
              <span key={c} className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold ${i === 0 ? 'bg-[#12303d] text-[#f5f1e7]' : 'bg-[#fbf8f1] border border-[#dcd5c4]'}`}>
                <Check className="h-3.5 w-3.5 text-[#c9a96e]" aria-hidden="true" />{c}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 text-[11px] leading-relaxed text-[#6b7275]">
        Source: Zillow, <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline">Showcase facts</a>. Views, saves and shares: Showcase listings vs. similar nearby For Sale By Agent listings on Zillow during the first 14 days active (or until pending), 12-month average through April 20, 2025. Sale price: vs. similar non-Showcase listings in the same metro area, sold on or before April 2025. Pending: Showcase listings are more likely to go pending in the first 14 days. Averages with top and bottom 5% excluded; results for any one home will vary and are not guaranteed. Zillow and Showcase are trademarks of Zillow, Inc.; this page is not affiliated with or endorsed by Zillow.
      </p>
    </section>
  );
}
