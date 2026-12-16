'use client';

import { useState } from 'react';

const money = (v) => `$${Math.round(v || 0).toLocaleString('en-US')}`;

function monthlyPI(loan, ratePct, years) {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (!loan || n <= 0) return 0;
  if (r === 0) return loan / n;
  return (loan * r) / (1 - Math.pow(1 + r, -n));
}

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="flex justify-between items-baseline f2 text-sm text-gray-700 mb-2">
        <span className="uppercase tracking-[0.15em] text-[11px]">{label}</span>
        {hint && <span className="text-gray-900 font-medium">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const box = 'w-full bg-transparent border-b border-gray-300 focus:border-black outline-none py-2 f2 text-lg';

// Full monthly-payment estimate: principal & interest plus property tax,
// insurance, HOA and Mello-Roos, with an optional debt-to-income check.
export default function BuyerCalc({ rate30 = 7.23, rate15 = 6.51, rateSource }) {
  const [price, setPrice] = useState(1800000);
  const [downPct, setDownPct] = useState(20);
  const [term, setTerm] = useState(30);
  const [rate, setRate] = useState(rate30);
  const [taxPct, setTaxPct] = useState(1.0);
  const [insurance, setInsurance] = useState('');
  const [hoa, setHoa] = useState('');
  const [mello, setMello] = useState('');
  const [income, setIncome] = useState('');
  const [debts, setDebts] = useState('');

  const pickTerm = (t) => {
    setTerm(t);
    setRate(t === 15 ? rate15 : rate30);
  };

  const down = (price * downPct) / 100;
  const loan = price - down;
  const pi = monthlyPI(loan, Number(rate) || 0, term);
  const tax = (price * (Number(taxPct) || 0)) / 100 / 12;
  const ins = Number(insurance) || 0;
  const hoaM = Number(hoa) || 0;
  const melloM = Number(mello) || 0;
  const total = pi + tax + ins + hoaM + melloM;
  const monthlyIncome = (Number(income) || 0) / 12;
  const dti = monthlyIncome > 0 ? ((total + (Number(debts) || 0)) / monthlyIncome) * 100 : null;

  const parts = [
    { label: 'Principal & interest', v: pi, c: 'bg-black' },
    { label: 'Property tax', v: tax, c: 'bg-[#123a5a]' },
    { label: 'Insurance', v: ins, c: 'bg-[#d8c39e]' },
    { label: 'HOA', v: hoaM, c: 'bg-gray-400' },
    { label: 'Mello-Roos', v: melloM, c: 'bg-gray-300' },
  ].filter((p) => p.v > 0);

  return (
    <div className="grid lg:grid-cols-5 gap-10">
      <div className="lg:col-span-3 bg-white p-6 md:p-10 space-y-8">
        <Field label="Home price" hint={money(price)}>
          <input type="range" min={500000} max={6000000} step={25000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-black" aria-label="Home price" />
        </Field>
        <Field label="Down payment" hint={`${downPct}% · ${money(down)}`}>
          <input type="range" min={3} max={60} step={1} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full accent-black" aria-label="Down payment percent" />
        </Field>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <span className="block f2 uppercase tracking-[0.15em] text-[11px] text-gray-700 mb-3">Loan term</span>
            <div className="flex gap-2">
              {[30, 15].map((t) => (
                <button key={t} type="button" onClick={() => pickTerm(t)} className={`f2 text-sm px-5 py-2.5 border transition ${term === t ? 'bg-black text-white border-black' : 'border-gray-300 hover:border-black'}`}>
                  {t}-year fixed
                </button>
              ))}
            </div>
          </div>
          <Field label="Interest rate (%)">
            <input type="number" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} className={box} />
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-8">
          <Field label="Property tax (% of price)">
            <input type="number" step="0.05" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={box} />
          </Field>
          <Field label="Home insurance ($/mo)">
            <input type="number" inputMode="numeric" placeholder="Ask your agent for a quote" value={insurance} onChange={(e) => setInsurance(e.target.value)} className={box} />
          </Field>
          <Field label="HOA dues ($/mo)">
            <input type="number" inputMode="numeric" placeholder="0" value={hoa} onChange={(e) => setHoa(e.target.value)} className={box} />
          </Field>
          <Field label="Mello-Roos ($/mo)">
            <input type="number" inputMode="numeric" placeholder="0" value={mello} onChange={(e) => setMello(e.target.value)} className={box} />
          </Field>
        </div>
        <details className="group border-t border-gray-200 pt-6">
          <summary className="cursor-pointer list-none flex justify-between f2 text-sm uppercase tracking-[0.2em] text-gray-800">
            Check affordability (optional)
            <span className="text-gray-400 group-open:rotate-45 transition-transform">+</span>
          </summary>
          <div className="grid sm:grid-cols-2 gap-8 mt-6">
            <Field label="Household income ($/yr)">
              <input type="number" inputMode="numeric" placeholder="250000" value={income} onChange={(e) => setIncome(e.target.value)} className={box} />
            </Field>
            <Field label="Other monthly debts ($/mo)">
              <input type="number" inputMode="numeric" placeholder="Car, student loans, cards" value={debts} onChange={(e) => setDebts(e.target.value)} className={box} />
            </Field>
          </div>
        </details>
      </div>

      <div className="lg:col-span-2 bg-black text-white p-6 md:p-10 flex flex-col">
        <p className="f2 text-[11px] uppercase tracking-[0.3em] text-white/60">Estimated monthly payment</p>
        <p className="f1 font-extralight text-5xl md:text-6xl mt-3">{money(total)}<span className="text-xl text-white/50">/mo</span></p>
        <div className="flex h-2 mt-8 overflow-hidden bg-white/10">
          {parts.map((p) => (
            <span key={p.label} className={p.c} style={{ width: `${(p.v / (total || 1)) * 100}%` }} />
          ))}
        </div>
        <dl className="mt-8 space-y-3 f2 text-sm">
          {[
            ['Principal & interest', pi],
            ['Property tax', tax],
            ['Insurance', ins],
            ['HOA', hoaM],
            ['Mello-Roos', melloM],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between border-b border-white/10 pb-3">
              <dt className="text-white/70">{l}</dt>
              <dd>{money(v)}</dd>
            </div>
          ))}
          <div className="flex justify-between pt-1">
            <dt className="text-white/70">Loan amount</dt>
            <dd>{money(loan)}</dd>
          </div>
        </dl>
        {dti !== null && (
          <p className={`f2 text-sm mt-6 p-4 border-l-2 ${dti <= 43 ? 'border-[#d8c39e] bg-white/5' : 'border-red-400 bg-red-500/10'}`}>
            Debt-to-income: <span className="font-medium">{dti.toFixed(1)}%</span>.{' '}
            {dti <= 43 ? 'Within the 43% many lenders use as a guideline.' : 'Above the 43% many lenders use as a guideline. A lender can tell you exactly where you stand.'}
          </p>
        )}
        <a href="#talk-to-jacob" className="mt-auto pt-8">
          <span className="block text-center f2 text-sm uppercase tracking-[0.2em] bg-white text-black px-6 py-4 hover:bg-[#d8c39e] transition">Get a lender recommendation</span>
        </a>
      </div>

      <p className="lg:col-span-5 f2 text-xs text-gray-500 leading-relaxed">
        An estimate only, not a loan offer. Default rates are {rateSource || 'the Freddie Mac weekly average'}; your rate depends on your lender, credit and loan type.
        Property tax defaults to California&apos;s 1% base rate under Proposition 13 (California State Board of Equalization). Most San Clemente homes also carry local assessments,
        and some neighborhoods have Mello-Roos, so check the actual tax bill for any home you&apos;re considering.
      </p>
    </div>
  );
}
