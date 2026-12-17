'use client';
// Used on the Buy page.

import { useEffect } from 'react';

// The navbar stores the section to jump to (e.g. "mortgage-calculator") before
// navigating to another page. This scrolls there once the page loads.
export default function ScrollTarget() {
  useEffect(() => {
    const hash = sessionStorage.getItem('scrollTarget') || window.location.hash.slice(1);
    sessionStorage.removeItem('scrollTarget');
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    return () => clearTimeout(t);
  }, []);
  return null;
}
