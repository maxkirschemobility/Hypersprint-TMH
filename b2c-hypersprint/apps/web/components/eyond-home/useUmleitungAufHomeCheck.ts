'use client';

import { useEffect } from 'react';
import { umleitungAufHomeCheck } from '../../lib/homeCheck';

/**
 * Alte Links /eyond-home/#konfigurator (Newsletter, Kunden-Links, Lesezeichen) und Anker-Klicks auf #konfigurator
 * führen auf die eigene Home-Check-Seite, mit unverändertem Query-String.
 */
export function useUmleitungAufHomeCheck(): void {
  useEffect(() => {
    const pruefe = () => {
      const ziel = umleitungAufHomeCheck(window.location.hash, window.location.search);
      if (ziel) window.location.replace(ziel);
    };
    pruefe();
    window.addEventListener('hashchange', pruefe);
    return () => window.removeEventListener('hashchange', pruefe);
  }, []);
}
