'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, MessageSquare, X } from 'lucide-react';

// Small "call or text Jacob" card, bottom-right. Appears after a short delay,
// stays closed for the rest of the visit once dismissed.
export default function ContactPopup() {
  const [open, setOpen] = useState(false);
  // Ad landing pages (/lp/...) have their own call bar, so skip the popup there.
  const onLanding = (usePathname() || '').startsWith('/lp/');

  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('jh-popup-closed') === '1'; } catch {}
    if (dismissed || onLanding) return;
    const t = setTimeout(() => setOpen(true), 12000);
    return () => clearTimeout(t);
  }, [onLanding]);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem('jh-popup-closed', '1'); } catch {}
  };

  if (!open || onLanding) return null;

  return (
    <>
      {/* Phones: a slim bar that doesn't cover the page */}
      <div role="dialog" aria-label="Contact Jacob Hazzard" className="sm:hidden fixed bottom-3 left-3 right-3 z-50 bg-white shadow-2xl border border-gray-200 px-3 py-2.5 f2 flex items-center gap-2.5 animate-[hero-rise_0.6s_ease-out]">
        <Image src="/headshot3.png" alt="Jacob Hazzard" width={36} height={36} className="h-9 w-9 rounded-full object-cover object-top shrink-0" />
        <p className="text-[13px] leading-tight text-gray-800 flex-1 min-w-0">Questions? <span className="whitespace-nowrap">Call or text Jacob</span></p>
        <a href="tel:+19492919395" aria-label="Call Jacob" className="flex items-center justify-center h-9 w-9 bg-gray-900 text-white shrink-0">
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
        <a href="sms:+19492919395" aria-label="Text Jacob" className="flex items-center justify-center h-9 w-9 border border-gray-900 shrink-0">
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={close} aria-label="Close" className="text-gray-400 p-1 shrink-0">
          <X className="h-4 w-4" />
        </button>
      </div>
      {/* Larger screens: the full card */}
      <div role="dialog" aria-label="Contact Jacob Hazzard" className="hidden sm:block fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-xs bg-white shadow-2xl border border-gray-200 p-5 f2 animate-[hero-rise_0.6s_ease-out]">
        <button type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 text-gray-400 hover:text-gray-900">
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-3 mb-3">
          <Image src="/headshot3.png" alt="Jacob Hazzard" width={48} height={48} className="h-12 w-12 rounded-full object-cover object-top" />
          <div>
            <p className="f1 text-lg text-gray-900 leading-tight">Jacob Hazzard</p>
            <p className="text-xs text-gray-500">REALTOR® | Luxre Realty</p>
          </div>
        </div>
        <p className="text-sm text-gray-700 mb-4">Have a question? Call or text me anytime.</p>
        <div className="grid grid-cols-2 gap-2">
          <a href="tel:+19492919395" className="flex items-center justify-center gap-1 bg-gray-900 text-white py-2.5 text-sm hover:bg-gray-700 transition">
            <Phone className="h-4 w-4" aria-hidden="true" />Call
          </a>
          <a href="sms:+19492919395" className="flex items-center justify-center gap-1 border border-gray-900 py-2.5 text-sm hover:bg-gray-100 transition">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />Text
          </a>
        </div>
        <p className="text-center text-sm text-gray-900 mt-3 tracking-wide">(949) 291-9395</p>
      </div>
    </>
  );
}
