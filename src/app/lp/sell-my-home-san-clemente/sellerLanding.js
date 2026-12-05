'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { Phone, MessageSquare, Check, ArrowRight, ChevronDown, Camera, Megaphone, Building2, LineChart, Hammer, Handshake, KeyRound, Home } from 'lucide-react';
import SellerForm from './sellerForm';
import SocialReels, { SOCIAL, followersLabel } from './socialReels';
import ZillowShowcase from './zillowShowcase';
import ReviewWall, { RatingBadge } from './reviewWall';
import { GOOGLE_RATING } from '../../reviews';
import SalesCarousel from '../../home/salesCarousel';
import { getHomepageSales } from '../../listingsData';

// Meta (Facebook/Instagram) Pixel ID from Meta Events Manager. Paste it here to
// track page views and form leads from the ads. Leave empty to turn it off.
const META_PIXEL_ID = '';

const PHONE = '(949) 291-9395';
const TEL = 'tel:+19492919395';
const SMS = 'sms:+19492919395';

// San Clemente market snapshot. Figures come from the weekly Market Notes post
// (CRMLS, San Clemente residential). Update with each new post.
const MARKET = {
  asOf: 'November 2026',
  stats: [
    { value: '$1.95M', label: 'Median sale price', note: 'Up 3.8% from Nov. 2025' },
    { value: '98.4%', label: 'Median sale-to-list', note: 'Of list price, November' },
    { value: '24', label: 'Median days on market', note: 'Closed sales, November' },
    { value: '2.3', label: "Months' supply", note: '108 homes for sale' },
  ],
  source: 'Source: CRMLS, San Clemente residential. November 2026 closed sales; homes for sale as of Nov. 30, 2026. Months’ supply is active listings divided by October closed sales.',
};

const promises = [
  'You work with me directly, from the first call to closing day.',
  'Pricing built from real CRMLS sales and a walk-through of your home, not an algorithm.',
  'Renovation know-how: which pre-sale updates pay you back, and which to skip.',
];

const steps = [
  { icon: LineChart, title: 'Price it right', text: 'I walk your home, pull the sales that actually compare, and show you the numbers behind the price. No inflated number to win the listing.' },
  { icon: Hammer, title: 'Prepare it', text: 'From years of renovation experience, I\'ll tell you which small updates are worth it and line up trusted painters, handymen, cleaners and stagers.' },
  { icon: Camera, title: 'Market it', text: 'Professional photos, video and floor plans, Zillow Showcase, every major home site, and home-tour reels for my social following.' },
  { icon: Handshake, title: 'Negotiate it', text: 'I handle showings and offers myself and walk you through every term, not just the price.' },
  { icon: KeyRound, title: 'Close it', text: 'Inspections, appraisal and escrow, with an update from me every week until you have the keys handed over.' },
];

const marketing = [
  { icon: Camera, title: 'Professional photography', text: 'Architectural, drone and twilight photos that make buyers stop scrolling.' },
  { icon: Megaphone, title: 'Everywhere buyers look', text: 'The MLS and its syndication to Zillow, Realtor.com, Homes.com and more.' },
  { icon: Building2, title: 'The Luxre Realty network', text: 'A brokerage with $2B+ in total sales volume and offices in San Clemente and Huntington Beach.' },
];

const objections = [
  {
    q: 'Rates are too high right now',
    a: 'The buyers out today have already adjusted to rates near 7% (the 30-year average was 7.21% the week of Thanksgiving, per Freddie Mac). If you\'re buying too, I\'ll connect you with a lender so you can see both sides of the math before you decide.',
  },
  {
    q: 'I\'ll wait until spring',
    a: 'Spring brings more buyers, but also more competing listings. The week after Thanksgiving, only 3 new homes came on the market in San Clemente while 6 went under contract (CRMLS). Getting your value now lets you choose your moment instead of guessing.',
  },
  {
    q: 'My home needs some work',
    a: 'This is where my renovation background helps. I\'ll walk through and tell you honestly which fixes are worth the money, which aren\'t, and when selling as-is is the smarter move.',
  },
  {
    q: 'I need to buy my next home too',
    a: 'I\'ll plan the sale and the purchase together so you only move once. Depending on your situation that might mean a rent-back, a contingent offer, or bridge financing through a lender.',
  },
  {
    q: 'I just want to know what it\'s worth',
    a: 'That\'s exactly what this is for. Online estimates can\'t see your remodel, your view or the street you\'re on. I\'ll give you a real number with the sales behind it, with no pressure to list.',
  },
];

const faqs = [
  { q: 'Does the valuation cost anything?', a: 'No. It\'s free and there\'s no obligation to list with me or to sell at all.' },
  { q: 'How soon will I hear from you?', a: 'I review every request myself, and you\'ll have your valuation within 24 hours.' },
  { q: 'How is this different from a Zestimate?', a: 'Automated estimates only see public records. I look at your home\'s condition, upgrades, view and lot, and compare it to the homes that actually sold nearby.' },
  { q: 'Do I need to get my house ready first?', a: 'No. I\'d rather see it as it is today, then we can talk about what (if anything) is worth doing before you list.' },
  { q: 'Can I stay in the home after it sells?', a: 'Often, yes. A short rent-back can be negotiated into the sale so you aren\'t forced to move twice.' },
  { q: 'Which areas do you cover?', a: 'San Clemente is home, and I sell across South Orange County, including Dana Point, San Juan Capistrano, Laguna Niguel and Mission Viejo.' },
];

function scrollToForm(e) {
  e.preventDefault();
  document.getElementById('get-value')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Eyebrow({ children, light = false }) {
  return <p className={`uppercase text-xs tracking-[0.3em] f2 mb-3 ${light ? 'text-white/70' : 'text-gray-500'}`}>{children}</p>;
}

function CtaRow({ light = false }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <a href="#get-value" onClick={scrollToForm} className={`inline-flex items-center justify-center gap-2 px-8 py-4 uppercase tracking-[0.15em] text-sm transition ${light ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-gray-900 text-white hover:bg-gray-700'}`}>
        Get my home value <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a href={TEL} className={`inline-flex items-center justify-center gap-2 px-8 py-4 uppercase tracking-[0.15em] text-sm border transition ${light ? 'border-white/50 text-white hover:bg-white/10' : 'border-gray-900 text-gray-900 hover:bg-gray-100'}`}>
        <Phone className="h-4 w-4" aria-hidden="true" /> Call {PHONE}
      </a>
    </div>
  );
}

export default function SellerLanding() {
  const [obj, setObj] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const sales = getHomepageSales();

  return (
    <div className="min-h-screen bg-white text-gray-900 f2 pb-16 sm:pb-0">
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}</Script>
      )}

      {/* Header: no site menu, so ad visitors stay focused on the form */}
      <header className="absolute top-0 inset-x-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/jg-logo-2.png" alt="Jacob Hazzard Real Estate" width={56} height={56} className="h-12 w-12 sm:h-14 sm:w-14 object-contain" priority />
            <div className="text-white leading-tight">
              <p className="f1 tracking-[0.2em] text-sm sm:text-base">JACOB HAZZARD</p>
              <p className="text-[10px] sm:text-[11px] tracking-[0.2em] text-white/70">REALTOR® · LUXRE REALTY</p>
            </div>
          </div>
          <a href={TEL} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white px-3 sm:px-4 py-2.5 text-sm transition">
            <Phone className="h-4 w-4" aria-hidden="true" /><span className="hidden sm:inline">{PHONE}</span><span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      {/* Hero + form */}
      <section className="relative overflow-hidden">
        <Image src="/photos/san-clemente/pier-bowl-aerial-golden-hour.jpg" alt="San Clemente Pier Bowl at golden hour" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-14 sm:pt-28 lg:pt-36 lg:pb-24 grid lg:grid-cols-[1.1fr_1fr] gap-10 gap-8 lg:gap-16 items-center">
          <div className="text-white">
            <div className="mb-4"><RatingBadge light /></div>
            <Eyebrow light>San Clemente home sellers</Eyebrow>
            <h1 className="f1 text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight">
              What&apos;s your home really worth in <span className="italic font-normal">today&apos;s</span> market?
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-xl text-white/85 font-light leading-relaxed max-w-xl">
              Get a free, no-pressure valuation from a San Clemente local who knows these streets, and what buyers are paying on them right now.
            </p>
            <ul className="hidden sm:block mt-7 space-y-3 max-w-xl">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-gray-900"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
            <p className="hidden lg:block mt-8 f1 italic text-white/70 tracking-wide">Born here. Built here. Sold here.</p>
          </div>
          <div id="get-value" className="scroll-mt-6">
            <SellerForm id="lp-hero" />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="bg-[#14181c] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: `${GOOGLE_RATING.rating} ★`, l: `${GOOGLE_RATING.count} Google reviews` },
            { v: SOCIAL.monthlyViews, l: 'Social views a month' },
            { v: followersLabel, l: 'Social followers' },
            { v: 'Zillow Showcase', l: 'Premium listing agent' },
          ].map((s) => (
            <div key={s.l}>
              <p className="f1 text-xl sm:text-2xl font-light">{s.v}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/60">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <Eyebrow>How I sell your home</Eyebrow>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">You make the big decisions. I handle everything else.</h2>
          </div>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-gray-900 pt-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="f1 text-sm text-gray-400">0{i + 1}</span>
                  <s.icon className="h-5 w-5 text-gray-900" aria-hidden="true" />
                </div>
                <h3 className="f1 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed text-[15px]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SocialReels onCta={scrollToForm} />

      <ZillowShowcase onCta={scrollToForm} />

      {/* Marketing */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden">
            <Image src="/cordoba4.jpeg" alt="433 E Avenida Cordoba, San Clemente, sold by Jacob Hazzard" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 bg-white/95 text-[11px] uppercase tracking-[0.2em] px-3 py-1.5">Sold · 433 E Avenida Cordoba</span>
          </div>
          <div>
            <Eyebrow>Marketing</Eyebrow>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">Plus the essentials, done right</h2>
            <div className="mt-10 grid gap-8">
              {marketing.map((m) => (
                <div key={m.title}>
                  <m.icon className="h-6 w-6 mb-3 text-gray-900" aria-hidden="true" />
                  <h3 className="f1 text-lg mb-1.5">{m.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-[15px]">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Jacob */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-16 items-center">
          <div className="relative aspect-square w-full max-w-sm mx-auto md:max-w-none overflow-hidden bg-gray-100">
            <Image src="/brand/headshot-square.jpg" alt="Jacob Hazzard, REALTOR® with Luxre Realty" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover object-top" />
          </div>
          <div>
            <Eyebrow>Meet your agent</Eyebrow>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">Hi, I&apos;m Jacob.</h2>
            <div className="mt-5 space-y-4 text-gray-700 leading-relaxed">
              <p>I was born and raised in San Clemente. I grew up in Forster Ranch, and today my wife and I live in the Pier Bowl. When I price your home, I&apos;m not guessing about the neighborhood. I know it.</p>
              <p>I&apos;m a full-service REALTOR® with Luxre Realty, right on Avenida Del Mar. My renovation experience means I can walk your home and tell you honestly what buyers will pay more for, and what they won&apos;t.</p>
              <p>I&apos;m also an Eagle Scout, and I still believe in doing what you said you&apos;d do. You&apos;ll always know where things stand.</p>
            </div>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {['Direct access to me, start to finish', 'Honest pricing backed by data', 'A weekly update while you\'re listed', 'Trusted local vendors when you need them'].map((t) => (
                <li key={t} className="flex items-start gap-2 text-[15px]"><Check className="h-4 w-4 mt-1 shrink-0" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={TEL} className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3.5 text-sm uppercase tracking-[0.15em] hover:bg-gray-700 transition"><Phone className="h-4 w-4" aria-hidden="true" />Call</a>
              <a href={SMS} className="inline-flex items-center gap-2 border border-gray-900 px-6 py-3.5 text-sm uppercase tracking-[0.15em] hover:bg-gray-100 transition"><MessageSquare className="h-4 w-4" aria-hidden="true" />Text</a>
            </div>
          </div>
        </div>
      </section>

      <ReviewWall />

      {/* Recent sales */}
      {sales.length > 0 && (
        <section className="py-16 sm:py-20 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="px-4 sm:px-6 md:px-0 mb-2">
              <Eyebrow>Recent results</Eyebrow>
              <h2 className="f1 text-3xl sm:text-4xl font-light">Homes I&apos;ve sold and helped buy</h2>
            </div>
            <SalesCarousel sales={sales} />
            <div className="px-4 sm:px-6 md:px-0 mt-8">
              <a href="#get-value" onClick={scrollToForm} className="inline-flex items-center gap-2 border-b border-gray-900 pb-1 uppercase tracking-[0.15em] text-sm">Want yours to be next? <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      )}

      {/* Market snapshot */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <Eyebrow>San Clemente market · {MARKET.asOf}</Eyebrow>
            <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight">Is now a good time to sell?</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">It depends on your equity, your plans and what&apos;s happening on your street. Here&apos;s where the San Clemente market stands right now.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-200">
            {MARKET.stats.map((s) => (
              <div key={s.label} className="border-r border-b border-gray-200 p-5 sm:p-7">
                <p className="f1 text-3xl sm:text-4xl font-light">{s.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-gray-900">{s.label}</p>
                <p className="mt-1 text-sm text-gray-500">{s.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-400 leading-relaxed">{MARKET.source} <Link href="/blog" className="underline">Read the latest Market Notes</Link>.</p>
        </div>
      </section>

      {/* Objections */}
      <section className="bg-[#14181c] text-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Eyebrow light>Thinking it over?</Eyebrow>
          <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight max-w-2xl">The most common reasons people wait, and what I tell them</h2>
          <div className="mt-10 grid lg:grid-cols-[1fr_1.4fr] gap-8">
            <div className="flex flex-col gap-2" role="tablist" aria-label="Reasons to wait">
              {objections.map((o, i) => (
                <button key={o.q} type="button" role="tab" aria-selected={obj === i} onClick={() => setObj(i)}
                  className={`text-left px-5 py-4 border transition ${obj === i ? 'bg-white text-gray-900 border-white' : 'border-white/20 text-white/80 hover:border-white/50'}`}>
                  &ldquo;{o.q}&rdquo;
                </button>
              ))}
            </div>
            <div role="tabpanel" className="border border-white/20 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="f1 text-xl sm:text-2xl font-light mb-4">&ldquo;{objections[obj].q}&rdquo;</p>
                <p className="text-white/80 leading-relaxed text-lg">{objections[obj].a}</p>
              </div>
              <a href="#get-value" onClick={scrollToForm} className="mt-8 inline-flex items-center gap-2 self-start border-b border-white pb-1 uppercase tracking-[0.15em] text-sm">Start with your home value <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f5f3ee] py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="f1 text-3xl sm:text-4xl font-light leading-tight mb-8">Before you reach out</h2>
          <div className="divide-y divide-gray-300 border-y border-gray-300">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="w-full flex items-center justify-between gap-4 py-5 text-left">
                  <span className="f1 text-lg">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {openFaq === i && <p className="pb-5 -mt-1 text-gray-600 leading-relaxed">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
        <Image src="/photos/san-clemente/pier-sunset-palms.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <Home className="h-8 w-8 mx-auto mb-5 text-white/80" aria-hidden="true" />
          <h2 className="f1 text-3xl sm:text-5xl font-light leading-tight">Start with a conversation</h2>
          <p className="mt-5 text-lg text-white/85 leading-relaxed">No pressure and no obligation. Just an honest read on what your home is worth and what your options are.</p>
          <div className="mt-9"><CtaRow light /></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-gray-400 text-sm px-4 sm:px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <Image src="/LUXRE Realty Logo.svg" alt="Luxre Realty" width={120} height={60} className="h-10 w-auto" />
            <p className="leading-relaxed">
              Jacob Hazzard, REALTOR® · CA DRE# 02222037<br />
              Luxre Realty · CA DRE# 01897290 · 222 Avenida Del Mar, San Clemente, CA 92672
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-1">
            <a href={TEL} className="text-white">{PHONE}</a>
            <a href="mailto:jacob@hazzardestates.com" className="hover:text-white">jacob@hazzardestates.com</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gray-700 flex flex-col md:flex-row md:justify-between gap-3 text-xs text-gray-500">
          <p>Equal Housing Opportunity. Market data deemed reliable but not guaranteed. Not intended to solicit homes currently listed with another agent.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-use" className="hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </footer>

      {/* Phones: sticky call / value bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-[auto_1fr] bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a href={TEL} aria-label="Call Jacob" className="flex items-center justify-center gap-2 px-5 py-4 text-sm border-r border-gray-200"><Phone className="h-4 w-4" aria-hidden="true" />Call</a>
        <a href="#get-value" onClick={scrollToForm} className="flex items-center justify-center gap-2 bg-gray-900 text-white py-4 text-sm uppercase tracking-[0.15em]">Get my home value <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
      </div>
    </div>
  );
}
