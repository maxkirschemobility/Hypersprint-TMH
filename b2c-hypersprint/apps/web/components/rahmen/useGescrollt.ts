'use client';

import { useEffect, useState } from 'react';

/** `true`, sobald die Seite weiter als `schwelle` Pixel gescrollt ist (Kopfzeile dunkel hinterlegen). */
export function useGescrollt(schwelle = 40): boolean {
  const [gescrollt, setGescrollt] = useState(false);
  useEffect(() => {
    const pruefe = () => setGescrollt(window.scrollY > schwelle);
    pruefe();
    window.addEventListener('scroll', pruefe, { passive: true });
    return () => window.removeEventListener('scroll', pruefe);
  }, [schwelle]);
  return gescrollt;
}
