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

/** Abspielen des Zeitraffers per requestAnimationFrame: 24 Stunden in DAUER_S Sekunden, hält am Ende an. */
export function useWiedergabe(): Wiedergabe {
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
        const neu = alt + (dt * 24) / DAUER_S;
        if (neu >= 24) { setLaeuft(false); return 24; }
        return neu;
      });
      frame = requestAnimationFrame(schritt);
    };
    frame = requestAnimationFrame(schritt);
    return () => cancelAnimationFrame(frame);
  }, [laeuft]);

  const abspielen = useCallback(() => {
    setT((alt) => (alt >= 24 ? 0 : alt));
    setLaeuft((l) => !l);
  }, []);
  const vonVorn = useCallback(() => { setLaeuft(false); setT(0); }, []);
  const springe = useCallback((neu: number) => { setLaeuft(false); setT(neu); }, []);

  return { t, laeuft, abspielen, vonVorn, springe };
}
