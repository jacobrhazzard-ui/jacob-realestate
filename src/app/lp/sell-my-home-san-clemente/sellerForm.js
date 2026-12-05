'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';

// "Talk to Jacob about selling" form. Submissions go to /api/lead, which
// creates the lead in Follow Up Boss (with the ad's UTM tags) and sends the
// Formspree email backup.

const HOMEBOT_URL = 'https://hmbt.co/kchWWZ';
const TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];

const field = 'w-full rounded-md border border-[#dcd5c4] bg-white px-3.5 py-3 text-[15px] text-[#1e2a2e] placeholder:text-[#8a8f8c] focus:border-[#12303d] focus:outline-none focus:ring-1 focus:ring-[#12303d]';

const empty = { name: '', phone: '', email: '', address: '', plans: 'Selling', timeframe: 'Within 3 months', smsConsent: false };

export default function SellerForm({ id }) {
  const [data, setData] = useState(empty);
  const [tracking, setTracking] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  // Keep the ad's UTM tags so FUB shows which campaign the lead came from.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const t = {};
      TRACK_KEYS.forEach((k) => { if (q.get(k)) t[k] = q.get(k); });
      setTracking(t);
    } catch {}
  }, []);

  const set = (e) => {
    const { name, value, type, checked } = e.target;
    setData((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          smsConsent: data.smsConsent ? 'Yes - agreed to calls/texts about selling' : '',
          kind: 'seller',
          lp: 'sell-my-home-san-clemente',
          ...tracking,
        }),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('done');
      try { window.fbq && window.fbq('track', 'Lead'); } catch {}
      try { window.gtag && window.gtag('event', 'generate_lead', { form: 'seller_lp' }); } catch {}
    } catch {
      setStatus('error');
    }
  };

  const first = data.name.trim().split(/\s+/)[0];

  return (
    <div id={id} className="rounded-lg bg-[#fbf8f1] p-6 sm:p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] text-[#1e2a2e] scroll-mt-28">
      <div className="flex items-center gap-3.5 mb-5">
        <Image src="/brand/headshot-square.jpg" alt="Jacob Hazzard" width={56} height={56} className="h-14 w-14 rounded-full object-cover object-top" />
        <div>
          <h2 className="lp-serif text-[1.55rem] leading-tight">Talk to Jacob about selling</h2>
          <p className="text-sm text-[#5b6466]">I&apos;ll answer or call you back personally.</p>
        </div>
      </div>

      {status === 'done' ? (
        <div className="text-center py-6">
          <CheckCircle className="h-11 w-11 text-[#12303d] mx-auto mb-3" aria-hidden="true" />
          <p className="lp-serif text-2xl">Thanks{first ? `, ${first}` : ''}. Talk soon.</p>
          <p className="mt-2 text-[15px] text-[#5b6466] leading-relaxed">I&apos;ll reach out personally within 24 hours. Want to talk sooner? Call or text <a href="tel:+19492919395" className="underline text-[#1e2a2e]">(949) 291-9395</a>.</p>
          <a href={HOMEBOT_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#12303d] px-4 py-2.5 text-sm font-semibold hover:bg-[#12303d] hover:text-white transition">
            See an instant home estimate <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input aria-label="Full name" name="name" value={data.name} onChange={set} required autoComplete="name" placeholder="Full name" className={field} />
            <input aria-label="Phone" name="phone" type="tel" value={data.phone} onChange={set} required autoComplete="tel" placeholder="Phone" className={field} />
          </div>
          <input aria-label="Email" name="email" type="email" value={data.email} onChange={set} required autoComplete="email" placeholder="Email" className={field} />
          <input aria-label="Address of the home you're selling" name="address" value={data.address} onChange={set} required autoComplete="street-address" placeholder="Address of the home you're selling" className={field} />
          <div className="grid grid-cols-2 gap-3">
            <select aria-label="What are you planning?" name="plans" value={data.plans} onChange={set} className={field}>
              <option>Selling</option>
              <option>Selling and buying</option>
              <option>Buying only</option>
              <option>Not sure yet</option>
            </select>
            <select aria-label="Timeline" name="timeframe" value={data.timeframe} onChange={set} className={field}>
              <option>Within 3 months</option>
              <option>3 to 6 months</option>
              <option>6 to 12 months</option>
              <option>Just exploring</option>
            </select>
          </div>
          <label className="flex items-start gap-2.5 text-xs text-[#5b6466] leading-relaxed cursor-pointer pt-1">
            <input type="checkbox" name="smsConsent" checked={data.smsConsent} onChange={set} className="mt-0.5 h-4 w-4 accent-[#12303d] shrink-0" />
            <span>Yes, Jacob Hazzard (Luxre Realty) may call or text me about my home. Consent isn&apos;t required. Msg &amp; data rates may apply; reply STOP to opt out.</span>
          </label>
          {status === 'error' && (
            <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
              Something went wrong. Please try again, or call/text <a href="tel:+19492919395" className="underline">(949) 291-9395</a>.
            </p>
          )}
          <button type="submit" disabled={status === 'sending'} className="w-full rounded-md bg-[#12303d] text-[#f5f1e7] py-3.5 text-[17px] font-bold hover:bg-[#0d2430] transition disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Talk to Jacob →'}
          </button>
          <p className="text-center text-xs text-[#5b6466]">
            Free and no obligation. Prefer to call or text? <a href="tel:+19492919395" className="font-semibold text-[#1e2a2e]">(949) 291-9395</a>
          </p>
          <p className="text-center text-[11px] text-[#8a8f8c]">See the <Link href="/privacy-policy" className="underline">privacy policy</Link>.</p>
        </form>
      )}
    </div>
  );
}
