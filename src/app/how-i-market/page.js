'use client';

import Link from 'next/link';
import Navigation from '../navbar';
import Footer from '../footer';
import SocialReels from '../lp/sell-my-home-san-clemente/socialReels';
import ZillowShowcase from '../lp/sell-my-home-san-clemente/zillowShowcase';
import MarketingPlan from '../lp/sell-my-home-san-clemente/marketingPlan';

// Public "How I Market Your Home" page. Reuses the social media and Zillow
// Showcase sections from the seller ad landing page, so stats stay in one place.
const PHONE = '(949) 291-9395';
const TEL = 'tel:+19492919395';

export default function HowIMarketPage() {
  const goContact = (e) => {
    e.preventDefault();
    window.location.href = '/contact';
  };

  return (
    <div className="bg-[#f5f1e7] text-[#1e2a2e]">
      <section className="relative bg-[#12303d] text-[#f5f1e7]">
        <Navigation />
        <div className="max-w-6xl mx-auto px-6 pt-40 md:pt-48 pb-16 md:pb-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#c9a96e]">How I market your home</p>
          <h1 className="mt-4 lp-serif text-4xl sm:text-6xl font-light leading-[1.05] max-w-4xl">
            Your home, in front of a <em className="text-[#c9a96e] not-italic">million eyes</em> a month.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#d3dee2] max-w-2xl">
            Here&apos;s how I get it there: Zillow Showcase, professional photos and video, and short video tours shared with 19,000+ followers who watch more than a million times a month.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sell#property-valuation" className="inline-flex items-center rounded-md bg-[#f5f1e7] text-[#12303d] px-5 py-3.5 font-semibold hover:bg-white transition">
              What&apos;s my home worth?
            </Link>
            <a href={TEL} className="inline-flex items-center rounded-md border border-[#f5f1e7]/60 px-5 py-3.5 font-semibold hover:bg-white/10 transition">
              Call or text · {PHONE}
            </a>
          </div>
        </div>
      </section>

      <SocialReels onCta={goContact} phone={PHONE} tel={TEL} title="Video tours buyers actually watch." />

      <ZillowShowcase />

      <MarketingPlan />

      <section className="bg-[#1d4a5c] text-[#f5f1e7]">
        <div className="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-center">
          <h2 className="lp-serif text-4xl sm:text-5xl font-light leading-tight">Curious what your home could sell for?</h2>
          <p className="mt-5 text-lg text-[#d3dee2]">I&apos;ll walk your home, pull the sales that truly compare, and show you the plan to get it sold.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/sell#property-valuation" className="inline-flex items-center rounded-md bg-[#f5f1e7] text-[#12303d] px-6 py-4 font-semibold hover:bg-white transition">
              Get my home value
            </Link>
            <a href={TEL} className="inline-flex items-center rounded-md border border-[#f5f1e7]/60 px-6 py-4 font-semibold hover:bg-white/10 transition">
              Call Jacob · {PHONE}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
