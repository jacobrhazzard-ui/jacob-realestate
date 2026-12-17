'use client';

import { useState } from 'react';

const empty = { name: '', email: '', phone: '', budget: '', timeline: '', preferences: '', message: '' };
const input = 'w-full bg-transparent border-b border-white/30 focus:border-white outline-none py-3 f2 text-base text-white placeholder-white/40';
const select = `${input} [&>option]:text-black`;

// Buyer inquiry form. Posts to /api/lead (kind: buyer), which sends it to Follow Up Boss.
export default function BuyerForm() {
  const [data, setData] = useState(empty);
  const [state, setState] = useState('idle'); // idle | sending | sent | error

  const set = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, kind: 'buyer' }),
      });
      if (!r.ok) throw new Error('bad status');
      setState('sent');
      setData(empty);
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div className="py-16 text-center">
        <p className="f1 font-extralight uppercase tracking-[0.08em] text-3xl">Thank you.</p>
        <p className="f2 text-white/75 mt-4">I&apos;ll personally reach out within 24 hours. If it&apos;s urgent, call or text (949) 291-9395.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
      <input name="name" required value={data.name} onChange={set} placeholder="Full name *" className={input} autoComplete="name" />
      <input name="email" type="email" required value={data.email} onChange={set} placeholder="Email *" className={input} autoComplete="email" />
      <input name="phone" type="tel" value={data.phone} onChange={set} placeholder="Phone" className={input} autoComplete="tel" />
      <select name="budget" value={data.budget} onChange={set} className={select} aria-label="Price range">
        <option value="">Price range</option>
        <option value="under-1m">Under $1M</option>
        <option value="1m-2m">$1M – $2M</option>
        <option value="2m-3m">$2M – $3M</option>
        <option value="3m-5m">$3M – $5M</option>
        <option value="5m-plus">$5M+</option>
      </select>
      <select name="timeline" value={data.timeline} onChange={set} className={select} aria-label="Timeline">
        <option value="">When are you hoping to buy?</option>
        <option value="immediate">Ready now</option>
        <option value="1-3months">1–3 months</option>
        <option value="3-6months">3–6 months</option>
        <option value="6-12months">6–12 months</option>
        <option value="exploring">Just exploring</option>
      </select>
      <select name="preferences" value={data.preferences} onChange={set} className={select} aria-label="Home type">
        <option value="">Type of home</option>
        <option value="single-family">Single-family home</option>
        <option value="condo">Condo or townhome</option>
        <option value="beach-cottage">Beach cottage</option>
        <option value="historic">Historic / Ole Hanson / Mills Act</option>
        <option value="ocean-view">Ocean-view home</option>
        <option value="new-construction">Newer construction</option>
        <option value="investment">Investment / income property</option>
        <option value="other">Other</option>
      </select>
      <textarea name="message" rows={3} value={data.message} onChange={set} placeholder="Neighborhoods you love, must-haves, questions…" className={`${input} sm:col-span-2 resize-none`} />
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 mt-2">
        <button type="submit" disabled={state === 'sending'} className="f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-10 py-4 hover:bg-[#d8c39e] transition disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : 'Start my search'}
        </button>
        {state === 'error' && <p className="f2 text-sm text-red-300">Something went wrong. Please call or text (949) 291-9395.</p>}
      </div>
    </form>
  );
}
