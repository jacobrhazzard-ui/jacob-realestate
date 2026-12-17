import { Camera, Clapperboard, Rotate3d, Plane, Sparkles, Globe, Smartphone, Mail, DoorOpen, Printer, Users, LineChart } from 'lucide-react';

// "Everything included" marketing plan. Shown on /how-i-market and the Sell page.
// Keep each item to things Jacob actually provides on his listings.
const items = [
  { icon: Sparkles, t: 'Zillow Showcase', d: 'Premium Zillow listing with a full-screen photo and video gallery, interactive floor plan and 3D tour.' },
  { icon: Camera, t: 'Professional photography', d: 'Magazine-quality photos, including twilight shots that make a home stand out in search results.' },
  { icon: Clapperboard, t: 'Cinematic video tour', d: 'A professionally filmed walkthrough that tells the story of the home, used on Zillow, YouTube and social.' },
  { icon: Plane, t: 'Aerial drone footage', d: 'Shows the location, the views and how close the home is to the beach and town.' },
  { icon: Rotate3d, t: '3D tour & floor plan', d: 'Buyers can walk the home online and understand the layout before they ever visit.' },
  { icon: Smartphone, t: 'Social media video campaign', d: 'Short video tours on Instagram, Facebook, TikTok and YouTube, where my videos get over a million views a month.' },
  { icon: Globe, t: 'MLS & every major site', d: 'Listed on the MLS and syndicated to Zillow, Realtor.com, Homes.com, Redfin and hundreds of other sites.' },
  { icon: Users, t: 'Buyer & agent network', d: 'Direct outreach to my list of active buyers and to top local agents before and during the launch.' },
  { icon: Mail, t: 'Email marketing', d: 'Just-listed and open house emails to my database and to agents across South Orange County.' },
  { icon: DoorOpen, t: 'Open houses that draw a crowd', d: 'Launch-weekend open houses promoted online and in the neighborhood.' },
  { icon: Printer, t: 'Print & neighborhood marketing', d: 'Designed brochures, flyers and just-listed postcards to the surrounding neighborhood.' },
  { icon: LineChart, t: 'Weekly seller updates', d: 'A recap every week: views, saves, showings, feedback and what the market is doing.' },
];

export default function MarketingPlan() {
  return (
    <section id="marketing-plan" className="bg-[#f5f1e7] text-[#1e2a2e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#a8874c]">The full marketing plan</p>
        <h2 className="mt-3 lp-serif text-4xl sm:text-5xl font-light leading-[1.08] max-w-3xl">Everything included when I list your home.</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#3f4a4d] max-w-2xl">Here&apos;s what goes into launching your home, from the first photo to closing day.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12303d] text-[#f5f1e7]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <h3 className="font-semibold text-[17px]">{t}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#4a5558]">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
