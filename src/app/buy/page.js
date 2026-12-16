import Image from 'next/image';
import Link from 'next/link';
import PageVideoHero from '../home/pageVideoHero';
import IdxCarousel, { IDX_SEARCH_URL } from '../home/idxCarousel';
import SalesCarousel from '../home/salesCarousel';
import Reveal from '../reveal';
import ReviewQuote from '../reviewQuote';
import Footer from '../footer';
import ScrollTarget from '../scrollTarget';
import BuyerGuide from './buyerGuide';
import BuyerCalc from './buyerCalc';
import BuyerForm from './buyerForm';
import { getHomepageSales } from '../listingsData';
import { getSanClementeNeighborhoods, guideHref } from '../san-clemente-neighborhoods/neighborhoods';
import { JsonLd, SITE, agent, breadcrumbs } from '../jsonld';

// Current rate shown in the calculator. Update with the weekly Market Notes.
const RATES = { rate30: 7.23, rate15: 6.51, source: 'the Freddie Mac weekly averages from December 10, 2026' };

const steps = [
  {
    title: 'Get pre-approved and know your numbers',
    summary: 'A real pre-approval, not a quick pre-qual, so sellers take your offer seriously and you know your true monthly cost.',
    items: [
      { title: 'Talk to a local lender', text: 'Local lenders know how to close on time in South County. I can introduce you to lenders my clients have trusted.' },
      { title: 'Gather your documents', text: 'Pay stubs, two years of tax returns, bank statements and anything showing other income.' },
      { title: 'Compare loan types', text: 'Conventional, jumbo, FHA and VA all work differently. Many San Clemente purchases call for a jumbo loan.' },
      { title: 'Budget the full payment', text: 'Property tax, insurance, HOA dues and Mello-Roos can add a lot. Try the calculator below.' },
    ],
    link: { href: '#mortgage-calculator', label: 'Open the mortgage calculator' },
  },
  {
    title: 'Pick the right neighborhood',
    summary: 'Walk-to-the-beach, newer gated communities, ocean views or trails and schools. Each part of town lives differently.',
    items: [
      { title: 'Coastal and walkable', text: 'The Pier Bowl, Southwest and Southeast San Clemente put you near the beach, Avenida Del Mar and the trail.' },
      { title: 'Master-planned and newer', text: 'Talega, Forster Ranch and Rancho San Clemente offer newer homes, parks and trails, often with HOA and Mello-Roos.' },
      { title: 'Gated and ocean-view', text: 'Cyprus Shore, Sea Pointe Estates and Shorecliffs offer privacy, views and golf.' },
      { title: 'Historic character', text: 'Original Ole Hanson Spanish homes, and some with Mills Act contracts that can lower property taxes.' },
    ],
    link: { href: '/san-clemente-neighborhoods', label: 'Compare San Clemente neighborhoods' },
  },
  {
    title: 'Tour homes, including off-market ones',
    summary: 'Get new listings the moment they hit, plus access to homes that never make it to Zillow.',
    items: [
      { title: 'Instant MLS alerts', text: 'A custom search that sends new matches the moment they list.' },
      { title: 'Off-market and coming soon', text: 'Many of the best homes sell quietly. I keep a list of buyers for homes before they go public.' },
      { title: 'A local walkthrough', text: 'I’ll point out what matters: views that could be blocked, street noise, bluff setbacks, slope and parking.' },
      { title: 'Know what updates cost', text: 'My hands-on renovation experience helps you weigh what a home will really need after you move in.' },
    ],
  },
  {
    title: 'Write an offer that wins',
    summary: 'Price, terms and timing built on the sales that truly compare, not the citywide average.',
    items: [
      { title: 'Pricing from real comps', text: 'I pull the closed and pending sales that actually compare, street by street.' },
      { title: 'Terms that matter to the seller', text: 'Close date, rent-back, deposit size and contingency periods can beat a higher price.' },
      { title: 'Protect yourself', text: 'Know which contingencies to keep. I’ll walk you through the tradeoffs before you sign.' },
      { title: 'A strong first impression', text: 'Your pre-approval, a clean offer package and a call to the listing agent all count.' },
    ],
  },
  {
    title: 'Inspect, close and get the keys',
    summary: 'Coastal homes have their own checklist. I manage the details through escrow so closing day is easy.',
    items: [
      { title: 'Coastal inspections', text: 'General, termite, roof, sewer line and, for bluff-top homes, geology. Salt air is hard on metal and windows.' },
      { title: 'HOA and disclosures', text: 'Review HOA documents, budgets, rules and any special assessments before you remove contingencies.' },
      { title: 'Insurance early', text: 'Get insurance quotes in the first days of escrow, so there are no surprises.' },
      { title: 'Final walkthrough', text: 'Confirm repairs and the home’s condition, then sign, fund and celebrate.' },
    ],
    link: { href: '/guides/buying-a-home-in-san-clemente', label: 'Read the full San Clemente buying guide' },
  },
];

const faqs = [
  { q: 'Do I need a buyer’s agent to buy a home in San Clemente?', a: 'You are not required to have one, but a local agent helps with pricing, neighborhood details like HOA and Mello-Roos, coastal inspections and negotiation. In California, buyers sign a written agreement with their agent that spells out the services and how the agent is paid, and that compensation is negotiable.' },
  { q: 'Can I see homes before they hit the market?', a: 'Yes. Jacob keeps a list of buyers for coming-soon and off-market homes in San Clemente and South Orange County. Share what you are looking for and he will reach out when something fits.' },
  { q: 'What is Mello-Roos?', a: 'Mello-Roos is a special tax that funds infrastructure in some newer communities. It shows up on the property tax bill on top of the base tax, so always check the actual tax bill for any home you are considering.' },
  { q: 'What is the Mills Act?', a: 'The Mills Act is a California program that can lower property taxes on qualifying historic homes in exchange for preserving them. San Clemente has a number of original Ole Hanson-era homes, and some carry Mills Act contracts that transfer to the buyer.' },
  { q: 'How much do I need for a down payment?', a: 'It depends on the loan. Some conventional loans allow less than 20% down, while jumbo loans, common in San Clemente, often require more. A lender can tell you exactly what you qualify for.' },
  { q: 'How do I contact Jacob Hazzard?', a: 'Call or text (949) 291-9395, email jacob@hazzardestates.com, or visit the Luxre Realty office at 222 Avenida Del Mar, San Clemente.' },
];

const quickLinks = [
  { href: '#homes-for-sale', label: 'Homes for sale' },
  { href: '#buyers-guide', label: 'Buyer’s guide' },
  { href: '#mortgage-calculator', label: 'Mortgage calculator' },
  { href: '#neighborhoods', label: 'Neighborhoods' },
  { href: '#buy-listings', label: 'Recent sales' },
  { href: '#talk-to-jacob', label: 'Talk to Jacob' },
];

const btnLight = 'f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-8 py-4 text-center hover:bg-white/85 transition';
const btnGhost = 'f2 text-sm uppercase tracking-[0.2em] border border-white/80 px-8 py-4 text-center hover:bg-white hover:text-black transition';

export default function BuyPage() {
  const sales = getHomepageSales();
  const featured = ['pier-bowl', 'talega', 'southeast-san-clemente', 'forster-ranch', 'cyprus-shore', 'shorecliffs'];
  const hoods = getSanClementeNeighborhoods()
    .filter((n) => featured.includes(n.slug))
    .sort((a, b) => featured.indexOf(a.slug) - featured.indexOf(b.slug));

  return (
    <main className="text-gray-800 bg-[#faf8f4]">
      <ScrollTarget />
      <JsonLd
        data={[
          {
            '@type': 'WebPage',
            '@id': `${SITE}/buy#page`,
            name: 'Buy a Home in San Clemente & Orange County',
            url: `${SITE}/buy`,
            about: { '@type': 'City', name: 'San Clemente, CA' },
            provider: agent,
          },
          {
            '@type': 'HowTo',
            name: 'How to buy a home in San Clemente, CA',
            step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.summary })),
          },
          { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Buy', path: '/buy' },
          ]),
        ]}
      />

      <PageVideoHero
        eyebrow="Buying in San Clemente & Orange County"
        title={<>Find your place<br />by the coast.</>}
        subtitle="Local guidance from a San Clemente native, first access to new and off-market homes, and a clear plan from pre-approval to keys."
      >
        <a href={IDX_SEARCH_URL} className={btnLight}>Search homes</a>
        <a href="#buyers-guide" className={btnGhost}>Buyer&apos;s guide</a>
        <a href="#mortgage-calculator" className={btnGhost}>Mortgage calculator</a>
      </PageVideoHero>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {quickLinks.map((l) => (
            <a key={l.href} href={l.href} className="shrink-0 py-4 f2 text-[11px] uppercase tracking-[0.25em] text-gray-600 hover:text-black border-b-2 border-transparent hover:border-black transition">
              {l.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Live IDX listings */}
      <section id="homes-for-sale" className="scroll-mt-16 py-24 md:px-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal className="px-6 md:px-0 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">On the market now</p>
              <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl text-black">San Clemente Homes for Sale</h2>
              <p className="f2 text-lg text-gray-600 mt-4 max-w-2xl">The newest listings, updated automatically from the MLS. Tap any home for photos and details.</p>
            </div>
            <a href={IDX_SEARCH_URL} className="shrink-0 inline-block f2 text-sm uppercase tracking-[0.2em] bg-black text-white px-8 py-4 hover:bg-gray-800 transition">Search all homes</a>
          </Reveal>
          <div className="px-6 md:px-0"><IdxCarousel /></div>
        </div>
      </section>

      {/* Why buy with Jacob */}
      <section className="grid lg:grid-cols-2 bg-[#faf8f4]">
        <div className="relative h-[60vh] lg:h-auto lg:min-h-[720px]">
          <Image src="/headshot1.jpg" alt="Jacob Hazzard, San Clemente REALTOR® with Luxre Realty" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[center_20%]" />
        </div>
        <div className="flex items-center px-6 py-20 md:px-16 lg:px-20">
          <Reveal className="max-w-lg">
            <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-6">Your hometown advantage</p>
            <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl leading-tight text-black mb-8">
              Buy like a local.
            </h2>
            <div className="space-y-6 f2 text-lg text-gray-700 leading-relaxed">
              <p>I was born and raised here, grew up in Forster Ranch and live in the Pier Bowl. I know which streets catch the sunset, which hold their value, and which homes are about to come up for sale.</p>
            </div>
            <ul className="mt-10 space-y-5">
              {[
                ['First access', 'Coming-soon and off-market homes, before they hit Zillow.'],
                ['Honest guidance', 'Practical advice on what a home will need, from someone who has been through updates firsthand.'],
                ['Strong negotiation', 'Offers built on the sales that truly compare, not the citywide average.'],
              ].map(([t, d]) => (
                <li key={t} className="border-l border-black pl-5">
                  <p className="f1 text-lg text-black">{t}</p>
                  <p className="f2 text-base text-gray-600">{d}</p>
                </li>
              ))}
            </ul>
            <a href="#talk-to-jacob" className="inline-block mt-10 f2 text-sm uppercase tracking-[0.2em] border border-black px-10 py-4 hover:bg-black hover:text-white transition">Start my search</a>
          </Reveal>
        </div>
      </section>

      {/* Buyer's guide */}
      <section id="buyers-guide" className="scroll-mt-16 bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center mb-14">
            <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">Buyer&apos;s guide</p>
            <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl text-black">Five steps to your San Clemente home</h2>
            <p className="f2 text-lg text-gray-600 mt-6 max-w-2xl mx-auto">From first conversation to closing day. Tap a step for the details.</p>
          </Reveal>
          <BuyerGuide steps={steps} />
        </div>
      </section>

      {/* Lifestyle band */}
      <section className="relative min-h-[70vh] flex items-end text-white">
        <Image src="/photos/san-clemente/pier-bowl-aerial-golden-hour.jpg" alt="San Clemente coastline and pier at golden hour" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <Reveal className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-16 pb-16 md:pb-24">
          <p className="f2 text-xs uppercase tracking-[0.35em] text-white/70 mb-4">The Spanish Village by the Sea</p>
          <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-6xl max-w-3xl">Morning surf at T-Street. Sunset on the pier.</h2>
          <p className="f2 text-lg text-white/80 mt-6 max-w-2xl">Walkable Avenida Del Mar, the beach trail, Trestles and Capistrano Unified schools. It&apos;s easy to see why people move here and stay.</p>
        </Reveal>
      </section>

      {/* Mortgage calculator */}
      <section id="mortgage-calculator" className="scroll-mt-16 py-24 px-6 bg-[#f1ede4]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-12 max-w-3xl">
            <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">Mortgage calculator</p>
            <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl text-black">What would your payment be?</h2>
            <p className="f2 text-lg text-gray-600 mt-6">The full monthly picture: principal and interest plus property tax, insurance, HOA and Mello-Roos. Slide the price and down payment to see it change.</p>
          </Reveal>
          <BuyerCalc rate30={RATES.rate30} rate15={RATES.rate15} rateSource={RATES.source} />
        </div>
      </section>

      {/* Neighborhoods */}
      <section id="neighborhoods" className="scroll-mt-16 py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">Where to live</p>
              <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl text-black">San Clemente Neighborhoods</h2>
            </div>
            <Link href="/san-clemente-neighborhoods" className="f2 text-sm uppercase tracking-[0.2em] underline underline-offset-8">All neighborhood guides</Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hoods.map((n, i) => (
              <Reveal key={n.slug} delay={(i % 3) * 120}>
                <Link href={guideHref(n)} className="group relative block h-80 overflow-hidden text-white">
                  <Image src={n.image} alt={n.imageAlt || n.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="f1 font-extralight uppercase tracking-[0.1em] text-2xl">{n.name}</h3>
                    <p className="f2 text-sm text-white/80 mt-2 line-clamp-2">{n.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              { href: '/orange-county-cities', t: 'Orange County Cities', d: 'Dana Point, San Juan Capistrano, the Lagunas and more.' },
              { href: '/oc-relocation-guide', t: 'Relocating to Orange County?', d: 'South, Central, North and East OC compared.' },
              { href: '/guides', t: 'Buyer & Seller Guides', d: 'Costs, comparisons and answers to common questions.' },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="block bg-[#faf8f4] p-8 hover:shadow-md transition">
                <h3 className="f1 text-xl text-gray-900 mb-2">{c.t}</h3>
                <p className="f2 text-sm text-gray-600">{c.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent sales */}
      <section id="buy-listings" className="scroll-mt-16 py-24 md:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal className="px-6 md:px-0 mb-4">
            <p className="f2 text-xs uppercase tracking-[0.35em] text-gray-500 mb-4">Proven results</p>
            <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl text-black">Recent Sales</h2>
            <p className="f2 text-lg text-gray-600 mt-4 max-w-2xl">Closed sales from both the buyer and listing side.</p>
          </Reveal>
          <SalesCarousel sales={sales} />
          <div className="px-6 md:px-0 mt-8">
            <Link href="/listings" className="f2 text-sm uppercase tracking-[0.2em] underline underline-offset-8 hover:text-black">View all sales &amp; listings</Link>
          </div>
        </div>
      </section>

      <ReviewQuote index={1} />

      {/* Buyer form */}
      <section id="talk-to-jacob" className="scroll-mt-16 relative py-24 px-6 text-white overflow-hidden">
        <Image src="/photos/san-clemente/pier-sunset-palms.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#0d1f2d]/85" />
        <div className="relative z-10 max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
          <Reveal className="lg:col-span-2">
            <p className="f2 text-xs uppercase tracking-[0.35em] text-white/60 mb-4">Let&apos;s find it together</p>
            <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-4xl md:text-5xl">Start your search</h2>
            <p className="f2 text-lg text-white/80 mt-6">Tell me what you&apos;re looking for. I&apos;ll send a custom search, plus any coming-soon or off-market homes that fit.</p>
            <div className="f2 text-white/80 mt-8 space-y-2">
              <p><a href="tel:+19492919395" className="hover:text-white">Call or text (949) 291-9395</a></p>
              <p><a href="mailto:jacob@hazzardestates.com" className="hover:text-white">jacob@hazzardestates.com</a></p>
              <p>222 Avenida Del Mar, San Clemente</p>
            </div>
          </Reveal>
          <div className="lg:col-span-3">
            <BuyerForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="f1 font-extralight uppercase tracking-[0.08em] text-3xl md:text-4xl text-black text-center mb-12">Buyer Questions</h2>
          <div className="divide-y divide-gray-200">
            {faqs.map((f) => (
              <details key={f.q} className="py-5 group">
                <summary className="cursor-pointer list-none flex justify-between items-center text-lg f1 text-gray-900">
                  {f.q}
                  <span className="ml-4 text-gray-400 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="f2 text-gray-700 mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
