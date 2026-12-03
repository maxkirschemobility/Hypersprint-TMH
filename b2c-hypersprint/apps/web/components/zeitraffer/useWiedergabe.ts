'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** Sekunden Echtzeit für 24 Stunden. */
const DAUER_S = 24;

export interface Wiedergabe {
  /** Position in der Vorführung (0 bis 24 Stunden ab Mittag). */
  t: number;
  laeuft: boolean;
  abspielen: () => void;
  vonVorn: () => void;
  springe: (t: number) => void;
}

/**
 * Nächste Position nach `dt` Sekunden Echtzeit. Ohne Schleife hält sie bei 24 an (`ende`),
 * mit Schleife beginnt der Tag von vorn.
 */
export function weiter(alt: number, dt: number, schleife: boolean, dauerS = DAUER_S): { t: number; ende: boolean } {
  const neu = alt + (dt * 24) / dauerS;
  if (neu < 24) return { t: neu, ende: false };
  return schleife ? { t: neu % 24, ende: false } : { t: 24, ende: true };
}

/** Abspielen des Zeitraffers per requestAnimationFrame: 24 Stunden in `dauerS` Sekunden, hält am Ende an oder läuft in Schleife. */
export function useWiedergabe({ schleife = false, dauerS = DAUER_S }: { schleife?: boolean; dauerS?: number } = {}): Wiedergabe {
  const [t, setT] = useState(0);
  const [laeuft, setLaeuft] = useState(false);
  const letzte = useRef<number | null>(null);

  useEffect(() => {
    if (!laeuft) { letzte.current = null; return; }
    let frame = 0;
    const schritt = (jetzt: number) => {
      const dt = letzte.current == null ? 0 : (jetzt - letzte.current) / 1000;
      letzte.current = jetzt;
      setT((alt) => {
        const n = weiter(alt, dt, schleife, dauerS);
        if (n.ende) setLaeuft(false);
        return n.t;
      });
      frame = requestAnimationFrame(schritt);
    };
    frame = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(frame);
  }, [laeuft, schleife, dauerS]);

  const abspielen = useCallback(() => {
    setT((alt) => (alt >= 24 ? 0 : alt));
    setLaeuft((l) => !l);
  }, []);
  const vonVorn = useCallback(() => { setLaeuft(false); setT(0); }, []);
  const springe = useCallback((neu: number) => { setLaeuft(false); setT(neu); }, []);

  return { t, laeuft, abspielen, vonVorn, springe };
}
