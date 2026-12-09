import { useEffect, useRef, useState } from 'react';

/** Ease-out (kubisch), t von 0 bis 1. */
export function zwischenwert(von: number, nach: number, t: number): number {
  const k = Math.min(1, Math.max(0, t));
  return von + (nach - von) * (1 - Math.pow(1 - k, 3));
}

/** Zahl, die beim Wechsel des Zielwerts vom vorigen Wert hochzählt. Bei reduzierter Bewegung sofort das Ziel. */
export function useHochzaehlen(ziel: number, dauerMs = 400): number {
  const [wert, setWert] = useState(ziel);
  const aktuell = useRef(ziel);

  useEffect(() => {
    if (aktuell.current === ziel) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      aktuell.current = ziel;
      setWert(ziel);
      return;
    }
    const von = aktuell.current;
    const start = performance.now();
    let frame = 0;
    const schritt = (jetzt: number) => {
      const t = Math.min(1, (jetzt - start) / dauerMs);
      const w = Math.round(zwischenwert(von, ziel, t));
      aktuell.current = w;
      setWert(w);
      if (t < 1) frame = requestAnimationFrame(schritt);
    };
    frame = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(frame);
  }, [ziel, dauerMs]);

  return wert;
}
