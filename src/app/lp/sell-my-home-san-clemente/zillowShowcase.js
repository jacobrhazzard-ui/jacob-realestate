import { Check, Search, Mail, Images, LayoutGrid, MapPin, UserRound } from 'lucide-react';

// Zillow Showcase section. Every figure is Zillow's own published number, from
// https://grow.zillow.com/showcase/showcase-facts-seller (read Dec 4, 2026).
// Don't change a number without checking that page; keep the source note with it.
const SOURCE_URL = 'https://grow.zillow.com/showcase/showcase-facts-seller';

const results = [
  { v: '+79%', l: 'more page views' },
  { v: '+76%', l: 'more saves' },
  { v: '+91%', l: 'more shares' },
];

const gets = [
  { icon: Search, t: 'Priority placement', d: 'Shown higher in Zillow search results and in shoppers’ personalized results.' },
  { icon: MapPin, t: 'Map standout', d: 'A Showcase tag on the map and in search, so your home catches the eye.' },
  { icon: Images, t: 'Premium layout', d: 'A full-screen design with scrolling, high-resolution photos.' },
  { icon: LayoutGrid, t: 'Floor plan & tour', d: 'An interactive floor plan and virtual tour buyers can explore.' },
  { icon: Mail, t: 'Emailed to buyers', d: 'Dedicated emails to Zillow shoppers whose searches match your home.' },
  { icon: UserRound, t: 'Buyers reach me', d: 'My name and contact info featured right on your listing.' },
];

export default function ZillowShowcase() {
  return (
    <section id="zillow" className="bg-[#ede7d9] text-[#1e2a2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-start">
        {/* Left: what a Showcase listing includes */}
        <div className="rounded-lg bg-[#fbf8f1] p-6 sm:p-8 shadow-[0_25px_50px_-25px_rgba(0,0,0,0.35)] order-2 lg:order-1">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#a8874c]">What your listing gets</p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-6">
            {gets.map((g) => (
              <li key={g.t} className="flex gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12303d] text-[#f5f1e7]"><g.icon className="h-4 w-4" aria-hidden="true" /></span>
                <div>
                  <p className="font-semibold">{g.t}</p>
                  <p className="text-sm text-[#5b6466] leading-relaxed mt-0.5">{g.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7 pt-6 border-t border-[#dcd5c4] grid grid-cols-2 gap-4">
            <div>
              <p className="lp-serif text-4xl font-light text-[#12303d]">2%</p>
              <p className="text-sm text-[#5b6466]">higher sale price on average</p>
            </div>
            <div>
              <p className="lp-serif text-4xl font-light text-[#12303d]">Faster</p>
              <p className="text-sm text-[#5b6466]">more likely to go pending in the first 14 days</p>
            </div>
          </div>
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
          <div className="mt-6 flex flex-wrap gap-2">
            {['Map standout', 'Premium layout', 'Emailed to buyers', 'Buyers reach me'].map((c, i) => (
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
