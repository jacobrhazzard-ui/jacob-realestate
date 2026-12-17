'use client';

import { useState } from 'react';

// Step-by-step buyer's guide. Content lives in steps.js so the page can also
// publish it as HowTo structured data.
export default function BuyerGuide({ steps }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-gray-300 border-y border-gray-300">
      {steps.map((s, i) => {
        const isOpen = open === i;
        return (
          <div key={s.title}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="w-full flex items-start gap-6 md:gap-10 py-8 text-left group"
            >
              <span className="f1 font-extralight text-4xl md:text-5xl text-gray-300 w-14 shrink-0">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1">
                <span className="block f1 text-xl md:text-2xl text-black group-hover:underline underline-offset-4">{s.title}</span>
                <span className="block f2 text-base text-gray-600 mt-2 leading-relaxed">{s.summary}</span>
              </span>
              <span className={`f1 text-3xl text-gray-400 transition-transform ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
            </button>
            {isOpen && (
              <div className="pb-10 pl-20 md:pl-24 pr-4 grid md:grid-cols-2 gap-x-10 gap-y-4">
                {s.items.map((it) => (
                  <div key={it.title} className="border-l border-[#d8c39e] pl-5">
                    <p className="f2 font-medium text-gray-900">{it.title}</p>
                    <p className="f2 text-sm text-gray-600 mt-1 leading-relaxed">{it.text}</p>
                  </div>
                ))}
                {s.link && (
                  <a href={s.link.href} className="md:col-span-2 f2 text-sm uppercase tracking-[0.2em] underline underline-offset-8 mt-2 hover:text-black">
                    {s.link.label}
                  </a>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
