'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, CheckCircle, Lock, Phone } from 'lucide-react';

// Two-step seller form for the ad landing page. Step 1 asks about the home
// (low commitment), step 2 asks where to send the valuation. Submissions go to
// /api/lead, which creates the lead in Follow Up Boss (with the ad's UTM tags)
// and sends the Formspree email backup.

const HOMEBOT_URL = 'https://hmbt.co/kchWWZ';
const TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];

const input = 'w-full border border-gray-300 bg-white px-4 py-3.5 text-base text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900';
const label = 'block text-[11px] font-medium uppercase tracking-[0.18em] text-gray-600 mb-1.5';

const empty = { address: '', plans: '', timeframe: '', firstName: '', lastName: '', phone: '', email: '', smsConsent: false };

export default function SellerForm({ id, compact = false }) {
  const [step, setStep] = useState(1);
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

  const next = (e) => {
    e.preventDefault();
    setStep(2);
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

  if (status === 'done') {
    return (
      <div id={id} className="bg-white p-7 sm:p-9 shadow-2xl text-center f2">
        <CheckCircle className="h-12 w-12 text-gray-900 mx-auto mb-4" aria-hidden="true" />
        <h3 className="f1 text-2xl text-gray-900 mb-3">Thanks{data.firstName ? `, ${data.firstName}` : ''}. I&apos;m on it.</h3>
        <p className="text-gray-600 leading-relaxed">
          I&apos;ll pull the recent sales around <strong className="text-gray-900">{data.address}</strong> and reach out personally within 24 hours.
        </p>
        <p className="text-gray-600 leading-relaxed mt-3">Want to talk sooner? Call or text me at <a href="tel:+19492919395" className="underline text-gray-900">(949) 291-9395</a>.</p>
        <a href={HOMEBOT_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 border border-gray-900 px-5 py-3 text-sm uppercase tracking-[0.15em] hover:bg-gray-900 hover:text-white transition">
          See an instant estimate while you wait <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <p className="text-xs text-gray-400 mt-3">Automated estimate by Homebot. My valuation will be more precise.</p>
      </div>
    );
  }

  return (
    <div id={id} className={`bg-white ${compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9'} shadow-2xl f2 scroll-mt-24`}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="f1 text-2xl sm:text-[1.7rem] leading-tight text-gray-900">
          {step === 1 ? 'Get your free home value' : 'Where should I send it?'}
        </h2>
        <span className="text-xs uppercase tracking-[0.2em] text-gray-500 shrink-0 ml-4">Step {step} of 2</span>
      </div>
      <div className="h-1 bg-gray-100 mb-6" aria-hidden="true">
        <div className="h-1 bg-gray-900 transition-all duration-500" style={{ width: step === 1 ? '50%' : '100%' }} />
      </div>

      {step === 1 ? (
        <form onSubmit={next} className="space-y-4">
          <div>
            <label htmlFor={`${id}-address`} className={label}>Property address</label>
            <input id={`${id}-address`} name="address" value={data.address} onChange={set} required autoComplete="street-address" placeholder="Street address, city" className={input} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-plans`} className={label}>I&apos;m thinking about</label>
              <select id={`${id}-plans`} name="plans" value={data.plans} onChange={set} required className={input}>
                <option value="">Choose one</option>
                <option>Selling</option>
                <option>Selling and buying</option>
                <option>Just curious what it&apos;s worth</option>
              </select>
            </div>
            <div>
              <label htmlFor={`${id}-timeframe`} className={label}>Timing</label>
              <select id={`${id}-timeframe`} name="timeframe" value={data.timeframe} onChange={set} required className={input}>
                <option value="">Choose one</option>
                <option>Within 3 months</option>
                <option>3 to 6 months</option>
                <option>6 to 12 months</option>
                <option>Not sure yet</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full bg-gray-900 text-white py-4 px-6 flex items-center justify-center gap-3 uppercase tracking-[0.15em] text-sm hover:bg-gray-700 transition">
            Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500"><Lock className="h-3.5 w-3.5" aria-hidden="true" />Free, private and no obligation to list.</p>
        </form>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${id}-first`} className={label}>First name</label>
              <input id={`${id}-first`} name="firstName" value={data.firstName} onChange={set} required autoComplete="given-name" className={input} />
            </div>
            <div>
              <label htmlFor={`${id}-last`} className={label}>Last name</label>
              <input id={`${id}-last`} name="lastName" value={data.lastName} onChange={set} required autoComplete="family-name" className={input} />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={label}>Mobile phone</label>
            <input id={`${id}-phone`} name="phone" type="tel" value={data.phone} onChange={set} required autoComplete="tel" placeholder="(949) 555-0123" className={input} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className={label}>Email</label>
            <input id={`${id}-email`} name="email" type="email" value={data.email} onChange={set} required autoComplete="email" placeholder="you@example.com" className={input} />
          </div>
          <label className="flex items-start gap-3 text-xs text-gray-500 leading-relaxed cursor-pointer">
            <input type="checkbox" name="smsConsent" checked={data.smsConsent} onChange={set} className="mt-0.5 h-4 w-4 accent-gray-900 shrink-0" />
            <span>Yes, Jacob Hazzard (Luxre Realty) may call or text me at this number about my home. Consent isn&apos;t required to get a valuation. Msg &amp; data rates may apply; reply STOP to opt out.</span>
          </label>
          {status === 'error' && (
            <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2">
              Something went wrong sending that. Please try again, or call/text me at <a href="tel:+19492919395" className="underline">(949) 291-9395</a>.
            </p>
          )}
          <button type="submit" disabled={status === 'sending'} className="w-full bg-gray-900 text-white py-4 px-6 flex items-center justify-center gap-3 uppercase tracking-[0.15em] text-sm hover:bg-gray-700 transition disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Get my home value'} {status !== 'sending' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
          <div className="flex items-center justify-between text-xs">
            <button type="button" onClick={() => setStep(1)} className="flex items-center gap-1 text-gray-500 hover:text-gray-900"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />Back</button>
            <a href="tel:+19492919395" className="flex items-center gap-1 text-gray-500 hover:text-gray-900"><Phone className="h-3.5 w-3.5" aria-hidden="true" />Rather talk? (949) 291-9395</a>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            I&apos;ll only use your info to send your valuation and follow up about your home. See the <Link href="/privacy-policy" className="underline">privacy policy</Link>.
          </p>
        </form>
      )}
    </div>
  );
}
