import { Check, ArrowRight } from 'lucide-react';

// Zillow Showcase section. Every figure here is Zillow's own published number,
// from https://grow.zillow.com/showcase/showcase-facts-seller (read Dec 4, 2026).
// Don't change a number without checking that page; keep the source note with it.
const SOURCE_URL = 'https://grow.zillow.com/showcase/showcase-facts-seller';

const lift = [
  { label: 'Page views', pct: 79 },
  { label: 'Saves', pct: 76 },
  { label: 'Shares', pct: 91 },
];

const features = [
  'Priority placement in Zillow search results',
  'Showcase tags on the map and in search, so your home stands out',
  'Dedicated emails to Zillow shoppers whose searches match your home',
  'A full-screen design with scrolling, high-resolution photos',
  'An interactive floor plan and virtual tour',
  'My name and contact info featured on your listing',
];

export default function ZillowShowcase({ onCta }) {
  return (
    <section className="bg-[#f5f3ee] py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <p className="uppercase text-xs tracking-[0.3em] f2 mb-3 text-gray-500">Zillow Showcase</p>
          <h2 className="f1 text-3xl sm:text-5xl font-light leading-tight">The premium way to list on Zillow</h2>
          <p className="mt-5 text-gray-700 leading-relaxed text-lg">
            Most homes on Zillow look the same. As a Zillow Showcase agent, I can list your home in Zillow&apos;s upgraded format, which fewer than 1% of Zillow listings get. Here&apos;s what Zillow&apos;s own data says it does.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.25fr_1fr] gap-8">
          {/* Engagement comparison */}
          <div className="bg-white p-6 sm:p-9">
            <p className="f1 text-xl">In a listing&apos;s first 14 days on Zillow</p>
            <p className="text-sm text-gray-500 mt-1">Showcase listings vs. similar nearby listings without Showcase</p>
            <div className="mt-8 space-y-7">
              {lift.map((r) => (
                <div key={r.label}>
                  <div className="flex items-baseline justify-between mb-2">
                    <p className="text-sm uppercase tracking-[0.16em] text-gray-700">{r.label}</p>
                    <p className="f1 text-2xl sm:text-3xl">+{r.pct}%</p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <div className="h-3 bg-gray-300" style={{ width: `${(100 / (100 + r.pct)) * 100}%` }} />
                      <span className="text-[11px] text-gray-500 whitespace-nowrap">Standard</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-3 bg-gray-900" style={{ width: '100%' }} />
                    </div>
                    <p className="text-[11px] text-gray-900">Showcase</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price + speed */}
          <div className="grid gap-8">
            <div className="bg-gray-900 text-white p-6 sm:p-9">
              <p className="f1 text-5xl sm:text-6xl font-light">2%</p>
              <p className="mt-2 text-lg">higher sale price on average</p>
              <p className="mt-2 text-sm text-white/60">Showcase homes vs. similar homes without Showcase in the same metro area.</p>
            </div>
            <div className="bg-white p-6 sm:p-9">
              <p className="f1 text-2xl sm:text-3xl font-light leading-snug">More likely to go pending in the first 14 days</p>
              <p className="mt-2 text-sm text-gray-500">Compared with similar nearby listings without Showcase.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <div>
            <h3 className="f1 text-2xl font-light">What your listing gets</h3>
            <a href="#get-value" onClick={onCta} className="mt-6 hidden md:inline-flex items-center gap-2 bg-gray-900 text-white px-7 py-4 uppercase tracking-[0.15em] text-sm hover:bg-gray-700 transition">
              Talk to me about listing <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-gray-800 leading-relaxed">
                <Check className="h-4 w-4 mt-1.5 shrink-0" aria-hidden="true" />{f}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 text-xs text-gray-500 leading-relaxed">
          Source: Zillow, <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline">Showcase facts</a>. Views, saves and shares: Showcase listings vs. similar nearby For Sale By Agent listings on Zillow during the first 14 days active (or until pending), 12-month average through April 20, 2025. Sale price: Showcase listings vs. similar non-Showcase listings in the same metro area, sold on or before April 2025. Averages; top and bottom 5% excluded. Showcase listings are under 1% of Zillow listings. Results for any one home will vary and are not guaranteed. Zillow and Showcase are trademarks of Zillow, Inc.; this page is not affiliated with or endorsed by Zillow.
        </p>
      </div>
    </section>
  );
}
