'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import SellerForm from './sellerForm';
import SocialReels, { SOCIAL } from './socialReels';
import ZillowShowcase from './zillowShowcase';
import ReviewWall, { Stars } from './reviewWall';
import { reviews, GOOGLE_RATING } from '../../reviews';
import { getHomepageSales } from '../../listingsData';

// Meta (Facebook/Instagram) Pixel ID from Meta Events Manager. Paste it here to
// track page views and form leads from the ads. Leave empty to turn it off.
const META_PIXEL_ID = '';

const PHONE = '(949) 291-9395';
const TEL = 'tel:+19492919395';

// San Clemente market snapshot, from the weekly Market Notes post (CRMLS,
// San Clemente residential). Update with each new post.
const MARKET = {
  stats: [
    { v: '+3.8%', l: 'Median sale price vs. last year' },
    { v: '24 days', l: 'Median days on market' },
    { v: '2.3 mo', l: "Supply of homes for sale" },
    { v: '98.4%', l: 'Median sale-to-list' },
  ],
  source: 'CRMLS, San Clemente residential, November 2026 closed sales; supply = homes for sale Nov. 30 ÷ October sales.',
};

// Extra line for specific sales (list price from Jacob's listing post).
const SALE_NOTES = { '1332 Felipe': '$40,000 over asking' };

const promises = [
  'Work with Jacob directly, from the first call to closing day',
  'Pricing from real CRMLS sales and a walk-through of your home',
  'Renovation know-how: which updates pay you back, and which to skip',
];

const steps = [
  { t: 'Pricing backed by real sales', d: 'I walk your home, pull the sales that truly compare, and show you the numbers, so your price is set to sell.' },
  { t: 'Getting your home ready, the easy way', d: 'Honest advice from years of renovation experience on what to fix and what to skip, plus trusted vendors for repairs, cleaning and staging.' },
  { t: 'Getting it in front of buyers', d: 'Professional photos and video, Zillow Showcase, every major home site, and video tours for my 19K+ followers.' },
  { t: 'Tours and negotiation', d: 'I handle showings and negotiate every offer and inspection request myself.' },
  { t: 'Escrow, handled to the finish line', d: 'Inspections, appraisal and paperwork, with me by your side right up to closing day.' },
];

const factors = [
  { t: 'How much equity you have', d: 'Owners who bought years ago often have enough built up to cover a big part of their next purchase, which opens up more choices than today’s rates suggest.' },
  { t: 'The rate you have now', d: 'Giving up a low rate is a real cost. We’ll sit down with a lender and compare your monthly payment today against your next home, so the decision is based on numbers.' },
  { t: 'Why you’re thinking of moving', d: 'Growing family, downsizing, a job change or wanting to be near loved ones. When a home stops fitting your life, staying put has its own price.' },
  { t: 'What San Clemente buyers are doing', d: 'Prices here are higher than a year ago and homes are closing near their list price. Well-priced homes are still finding buyers.' },
];

const objections = [
  { q: 'Interest rates feel high', a: 'Today’s buyers have already adjusted to rates near 7%. If you’re buying too, we’ll look at both sides of the math with a lender before you decide anything.' },
  { q: 'Prices could keep rising', a: 'Maybe, but the home you buy next would likely rise too. Selling and buying in the same market keeps you even. Let’s look at your numbers.' },
  { q: 'Not sure what it’s worth', a: 'That’s the easiest one. I’ll walk your home and show you the recent sales behind a real number, free and with no obligation.' },
  { q: 'It needs some updates', a: 'This is where my renovation background helps. I’ll tell you honestly which fixes pay you back, which don’t, and when selling as-is makes more sense.' },
  { q: 'I have to buy next', a: 'We’ll plan both together so you only move once, whether that’s a rent-back, a contingent offer or bridge financing through a lender.' },
  { q: 'Waiting until spring', a: 'Spring brings more buyers, but also more competing listings. Fewer new homes come on in winter, so a well-priced home can stand out right now.' },
];

const faqs = [
  { q: 'When is the best time to sell in San Clemente?', a: 'Spring usually brings the most buyers, but also the most competition. The right time depends on your equity, your next move and what’s selling on your street. We can look at all three together.' },
  { q: 'How do you price my home?', a: 'I walk through your home, then compare it to the homes that actually sold nearby, adjusting for condition, upgrades, view and lot. You’ll see every number behind the price.' },
  { q: 'How fast will my home sell?', a: 'San Clemente homes that sold in November took a median of 24 days (CRMLS). Pricing, condition and marketing make the biggest difference.' },
  { q: 'What does it cost to talk to you?', a: 'Nothing. The consultation and valuation are free, with no obligation to list.' },
  { q: 'Can I buy my next home before I sell?', a: 'Often, yes. Options include a contingent offer, bridge financing or a HELOC. I’ll connect you with a lender to see what fits.' },
  { q: 'Can I stay in the home after it sells?', a: 'Often, yes. A short rent-back can be negotiated into the sale so you aren’t forced to move twice.' },
];

const commitments = [
  'I’m your contact from the first conversation through closing.',
  'I’ll tell you what the numbers really say, not just what’s nice to hear.',
  'You’ll get renovation know-how and trusted local vendors when you need them.',
  'You’ll always know where things stand, and I’ll get back to you fast.',
];

function goTalk(e) {
  e?.preventDefault?.();
  document.getElementById('talk')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const btnDark = 'inline-flex items-center justify-center gap-2 rounded-md bg-[#12303d] text-[#f5f1e7] px-5 py-3.5 font-semibold hover:bg-[#0d2430] transition';
const btnOutline = 'inline-flex items-center justify-center rounded-md border border-[#12303d] text-[#12303d] px-5 py-3.5 font-semibold hover:bg-[#12303d] hover:text-[#f5f1e7] transition';
const dot = <span className="h-1.5 w-1.5 rounded-full bg-[#c9a96e]" aria-hidden="true" />;

function SoldCarousel({ sales }) {
  const track = useRef(null);
  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    el.scrollBy({ left: dir * ((card ? card.offsetWidth : 300) + 16), behavior: 'smooth' });
  };
  return (
    <>
      <div ref={track} className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin]">
        {sales.map((s) => (
          <article key={`${s.address}-${s.side}`} data-card className="snap-start shrink-0 w-[82%] sm:w-[300px] rounded-lg bg-[#fbf8f1] overflow-hidden">
            <div className="relative h-48 bg-[#e4ddcc]">
              {s.image && <Image src={s.image} alt={`${s.address}, ${s.city}`} fill sizes="300px" className="object-cover" />}
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className={`rounded px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${s.comingSoon ? 'bg-[#e8462e] text-white' : 'bg-[#12303d] text-[#f5f1e7]'}`}>{s.comingSoon ? 'Coming soon' : s.side.includes('Buyer') ? 'Represented buyer' : 'Sold by Jacob'}</span>
                {SALE_NOTES[s.address] && <span className="rounded bg-[#c9a96e] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#12303d]">Over asking</span>}
              </div>
            </div>
            <div className="p-5">
              <p className="lp-serif text-xl">{s.address}</p>
              <p className="mt-0.5 text-[12px] uppercase tracking-[0.14em] text-[#8a8f8c]">{s.city}</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.1em] text-[#8a8f8c]">{[s.beds && `${s.beds} bd`, s.baths && `${s.baths} ba`, s.sqft && `${s.sqft.toLocaleString('en-US')} sf`].filter(Boolean).join(' / ')}</p>
              <p className="mt-3 lp-serif text-2xl text-[#12303d]">{s.comingSoon ? `Listed at ${s.price}` : `Sold at ${s.price}`}</p>
              <p className="text-sm text-[#5b6466]">{s.comingSoon ? `Coming soon ${s.comingSoon} · Original 1928 Ole Hanson` : [SALE_NOTES[s.address], s.when && `Sold ${s.when}`].filter(Boolean).join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous sale" className="h-11 w-11 rounded-full border border-[#12303d] flex items-center justify-center hover:bg-[#12303d] hover:text-white transition"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next sale" className="h-11 w-11 rounded-full border border-[#12303d] flex items-center justify-center hover:bg-[#12303d] hover:text-white transition"><ChevronRight className="h-5 w-5" /></button>
        </div>
        <a href={TEL} className={btnDark}>{dot}Call Jacob · {PHONE}</a>
      </div>
    </>
  );
}

export default function SellerLanding() {
  const [obj, setObj] = useState(-1);
  const [openFaq, setOpenFaq] = useState(0);
  const sales = [
    { address: '154 Avenida Miramar', city: 'San Clemente', beds: 3, baths: 2, sqft: 1747, price: '$2,800,000', image: '/listings/154-avenida-miramar.jpg', side: 'Coming Soon', comingSoon: '12/09' },
    ...getHomepageSales(),
  ];
  const processQuote = reviews.find((r) => r.name === 'Joe Rowland') || reviews[0];
  const moveQuote = reviews.find((r) => r.name === 'Louise Crawford') || reviews[0];

  return (
    <div className="min-h-screen bg-[#f5f1e7] text-[#1e2a2e] pb-16 sm:pb-0">
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}</Script>
      )}

      {/* Header: no site menu, so ad visitors stay focused */}
      <header className="sticky top-0 z-40 bg-[#f5f1e7]/95 backdrop-blur border-b border-[#e4ddcc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image src="/jg-logo-2.png" alt="" width={48} height={48} className="h-11 w-11 object-contain invert" priority />
            <div className="leading-tight">
              <p className="lp-serif text-[19px] tracking-[0.04em] text-[#12303d]">Jacob Hazzard</p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#5b6466]">Real Estate · Luxre Realty</p>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#talk" onClick={goTalk} className="hidden sm:inline text-[15px] font-semibold text-[#12303d] border-b-2 border-[#c9a96e] pb-0.5">Talk to Jacob</a>
            <a href={TEL} className="inline-flex items-center gap-2 rounded-md bg-[#12303d] text-[#f5f1e7] px-3.5 sm:px-4 py-2.5 text-sm font-semibold hover:bg-[#0d2430] transition">{dot}<span className="hidden sm:inline">Call </span>{PHONE}</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="talk" className="bg-[#12303d] text-[#fbf8f1] scroll-mt-[72px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 grid lg:grid-cols-[1.08fr_1fr] gap-x-14 gap-y-8 items-center">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">San Clemente home sellers</p>
            <h1 className="mt-4 lp-serif text-[2.6rem] sm:text-6xl lg:text-[4.1rem] font-normal leading-[1.04] tracking-[-0.02em]">
              San Clemente&apos;s 5-Star Rated Listing Agent, Jacob Hazzard
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#d3dee2] max-w-xl">
              Get the most for your home, on a schedule that works for you. Born and raised in San Clemente, Jacob leads your sale personally across South Orange County, with the reach of Luxre Realty behind him.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <SellerForm id="talk-form" />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="space-y-2.5">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[15px] text-[#e6edef]"><Check className="h-4 w-4 mt-1 shrink-0 text-[#c9a96e]" aria-hidden="true" />{p}</li>
              ))}
            </ul>
            <div className="mt-8 pt-7 border-t border-white/15 grid grid-cols-2 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between gap-5">
              <div>
                <p className="lp-serif text-3xl">{GOOGLE_RATING.rating} <Stars className="text-sm align-middle" /></p>
                <p className="text-[12px] text-[#b8c7cc]">Perfect Google rating</p>
              </div>
              <div>
                <p className="lp-serif text-3xl">{SOCIAL.monthlyViews}</p>
                <p className="text-[12px] text-[#b8c7cc]">Social views a month</p>
              </div>
              <div>
                <p className="lp-serif text-3xl">$2B+</p>
                <p className="text-[12px] text-[#b8c7cc]">Sold by Luxre Realty</p>
              </div>
              <div>
                <p className="lp-serif text-[1.6rem] leading-9 whitespace-nowrap">Local expert</p>
                <p className="text-[12px] text-[#b8c7cc]">Born &amp; raised in San Clemente</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <h2 className="lp-serif text-4xl sm:text-5xl font-light leading-tight max-w-3xl">You call the shots. I take care of the rest.</h2>
          <div className="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image src="/cordoba3.jpeg" alt="Ocean-view deck at 433 E Avenida Cordoba, San Clemente, sold by Jacob Hazzard" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <p className="absolute bottom-4 left-5 lp-serif text-sm uppercase tracking-[0.18em] text-white">Sold by Jacob · 433 E Avenida Cordoba</p>
              </div>
              <blockquote className="mt-6 border-l-2 border-[#c9a96e] pl-5">
                <p className="lp-serif italic text-xl leading-relaxed text-[#2c3538]">&ldquo;{processQuote.quote}&rdquo;</p>
                <footer className="mt-2 text-sm text-[#8a8f8c]">{processQuote.name} · {processQuote.role}</footer>
              </blockquote>
            </div>
            <ol className="divide-y divide-[#dcd5c4] border-y border-[#dcd5c4]">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-5 py-5">
                  <span className="lp-serif text-xl text-[#a8874c] w-7 shrink-0">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[17px]">{s.t}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#5b6466]">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <SocialReels onCta={goTalk} phone={PHONE} tel={TEL} />

      <ZillowShowcase />

      {/* About Jacob */}
      <section id="jacob">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#e4ddcc]">
            <Image src="/brand/headshot-square.jpg" alt="Jacob Hazzard, REALTOR® with Luxre Realty" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#a8874c]">Who you&apos;ll work with</p>
            <h2 className="mt-3 lp-serif text-4xl sm:text-5xl font-light">Jacob Hazzard</h2>
            <p className="mt-2 text-[15px] text-[#1d5a70] font-semibold">REALTOR® · Luxre Realty · CA DRE #02222037</p>
            <p className="mt-5 text-[17px] leading-relaxed text-[#3f4a4d]">
              Born and raised in San Clemente, Jacob grew up in Forster Ranch and lives in the Pier Bowl today. He sets your pricing, negotiates every offer himself, and is the person you call with every question. His renovation experience means he can tell you what buyers will pay more for, and what they won&apos;t.
            </p>
            <div className="mt-7 rounded-lg bg-[#fbf8f1] border border-[#e4ddcc] p-6">
              <p className="lp-serif text-2xl">What you can count on</p>
              <ul className="mt-4 space-y-2.5">
                {commitments.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[15px] text-[#2c3538]"><Check className="h-4 w-4 mt-1 shrink-0 text-[#a8874c]" aria-hidden="true" />{c}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 rounded-lg bg-[#12303d] text-[#f5f1e7] p-5 flex items-center gap-5">
              <Image src="/LUXRE Realty Logo.svg" alt="Luxre Realty" width={110} height={55} className="h-11 w-auto shrink-0" />
              <p className="text-sm leading-relaxed text-[#d3dee2]">Backed by Luxre Realty: <strong className="text-white">$2B+</strong> in total sales volume, offices in San Clemente and Huntington Beach. <span className="text-white/50">(luxrerealty.com)</span></p>
            </div>
          </div>
        </div>
      </section>

      <ReviewWall />

      {/* Recently sold */}
      {sales.length > 0 && (
        <section id="sold">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <h2 className="lp-serif text-4xl sm:text-5xl font-light">My latest listings and sales.</h2>
            <p className="mt-3 text-[15px] text-[#5b6466]">My newest listing, plus recent sales across Orange County and beyond, on the listing side and for buyers.</p>
            <SoldCarousel sales={sales} />
          </div>
        </section>
      )}

      {/* Timing + objections */}
      <section id="timing" className="bg-[#ede7d9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="lp-serif text-4xl sm:text-5xl font-light">Is now the right time to sell?</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#3f4a4d]">The market is only part of the answer. Your own situation usually matters more, so start with these four questions.</p>
            <ol className="mt-8 divide-y divide-[#d6cfbd] border-y border-[#d6cfbd]">
              {factors.map((f, i) => (
                <li key={f.t} className="flex gap-5 py-5">
                  <span className="lp-serif text-lg text-[#a8874c] w-7 shrink-0">0{i + 1}</span>
                  <div>
                    <p className="font-semibold">{f.t}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#5b6466]">{f.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="rounded-lg bg-[#fbf8f1] p-6 sm:p-7 shadow-[0_25px_50px_-25px_rgba(0,0,0,0.3)]">
              <p className="lp-serif text-2xl">What&apos;s making you hesitate?</p>
              <p className="mt-1 text-sm text-[#5b6466]">Tap one to see how I&apos;d look at it.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {objections.map((o, i) => (
                  <button key={o.q} type="button" onClick={() => setObj(i)} aria-pressed={obj === i}
                    className={`rounded-full border px-3.5 py-2 text-sm transition ${obj === i ? 'bg-[#12303d] border-[#12303d] text-[#f5f1e7]' : 'border-[#cfc6b2] hover:border-[#12303d]'}`}>{o.q}</button>
                ))}
              </div>
              <div className="mt-5 rounded-md bg-[#f5f1e7] p-4 min-h-[5.5rem] text-[15px] leading-relaxed text-[#2c3538]" aria-live="polite">
                {obj < 0 ? <span className="text-[#8a8f8c]">Tap a reason above.</span> : objections[obj].a}
              </div>
              <a href="#talk" onClick={goTalk} className={`${btnDark} mt-5 w-full`}>Ask Jacob about your situation →</a>
            </div>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 rounded-lg bg-[#fbf8f1] divide-x divide-[#e4ddcc] border border-[#e4ddcc]">
              {MARKET.stats.map((m) => (
                <div key={m.l} className="p-4">
                  <p className="lp-serif text-2xl text-[#12303d]">{m.v}</p>
                  <p className="text-[12px] leading-snug text-[#5b6466]">{m.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-[#6b7275]">Source: {MARKET.source}</p>
          </div>
        </div>
      </section>

      {/* Move once */}
      <section id="move-once">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid md:grid-cols-2 rounded-lg overflow-hidden bg-[#fbf8f1]">
            <div className="relative min-h-[260px]">
              <Image src="/listings/29162-bobolink-dr.jpg" alt="29162 Bobolink Dr, Laguna Niguel, purchased with Jacob Hazzard" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-7 sm:p-10">
              <h2 className="lp-serif text-3xl sm:text-4xl font-light">Selling and buying? Let&apos;s line them up.</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#3f4a4d]">I plan your sale and your purchase together, so you aren&apos;t left without a place to live or paying for two homes.</p>
              <blockquote className="mt-5 border-l-2 border-[#c9a96e] pl-4">
                <p className="lp-serif italic text-[17px] leading-relaxed text-[#2c3538]">&ldquo;{moveQuote.quote}&rdquo;</p>
                <footer className="mt-1.5 text-sm text-[#8a8f8c]">{moveQuote.name} · {moveQuote.role}</footer>
              </blockquote>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={TEL} className={btnDark}>{dot}Call {PHONE}</a>
                <a href="#talk" onClick={goTalk} className={btnOutline}>Talk to Jacob</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#ede7d9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <h2 className="lp-serif text-4xl sm:text-5xl font-light">Questions sellers ask me.</h2>
          <div className="mt-8 divide-y divide-[#d6cfbd] border-y border-[#d6cfbd]">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="w-full flex items-center justify-between gap-4 py-5 text-left">
                  <span className="lp-serif text-xl">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {openFaq === i && <p className="pb-5 -mt-1 text-[16px] leading-relaxed text-[#3f4a4d]">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section id="contact" className="bg-[#1d4a5c] text-[#f5f1e7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <h2 className="lp-serif text-4xl sm:text-5xl font-light leading-tight">Curious what your home could sell for?</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#d3dee2] max-w-2xl mx-auto">Share a little about your home and your plans. I&apos;ll give you an honest number and a simple plan, whether you&apos;re ready now or a year from now.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={TEL} className="inline-flex items-center gap-2 rounded-md bg-[#f5f1e7] text-[#12303d] px-5 py-3.5 font-semibold hover:bg-white transition">{dot}Call Jacob · {PHONE}</a>
            <a href="#talk" onClick={goTalk} className="inline-flex items-center rounded-md border border-[#f5f1e7]/60 px-5 py-3.5 font-semibold hover:bg-white/10 transition">Talk to Jacob</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d2430] text-[#b8c7cc] text-sm px-4 sm:px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image src="/LUXRE Realty Logo.svg" alt="Luxre Realty" width={120} height={60} className="h-10 w-auto" />
            <p className="leading-relaxed">
              Jacob Hazzard, REALTOR® · CA DRE #02222037<br />
              Luxre Realty · CA DRE #01897290 · 222 Avenida Del Mar, San Clemente, CA 92672
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-1">
            <a href={TEL} className="text-white">{PHONE}</a>
            <a href="mailto:jacob@hazzardestates.com" className="hover:text-white">jacob@hazzardestates.com</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row md:justify-between gap-3 text-xs text-[#8aa0a8]">
          <p>Equal Housing Opportunity. Information deemed reliable but not guaranteed. Not intended to solicit homes currently listed with another agent.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </footer>

      {/* Phones: sticky call / talk bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 bg-[#f5f1e7] border-t border-[#e4ddcc]">
        <a href={TEL} className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-[#12303d]">{dot}Call Jacob</a>
        <a href="#talk" onClick={goTalk} className="flex items-center justify-center bg-[#12303d] text-[#f5f1e7] py-4 text-sm font-semibold">Talk to Jacob →</a>
      </div>
    </div>
  );
}
