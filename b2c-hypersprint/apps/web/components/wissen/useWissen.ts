'use client';

import { useEffect, useState } from 'react';
import { START_EINTRAEGE, fuerKanal, ladeWissen, type Kanal, type Wissenseintrag } from '../../lib/wissensbasis';

/** Freigegebene Einträge eines Kanals: sofort der Startbestand, nach Antwort der API deren Stand. */
export function useWissen(kanal: Kanal): Wissenseintrag[] {
  const [eintraege, setEintraege] = useState<readonly Wissenseintrag[]>(START_EINTRAEGE);
  useEffect(() => {
    const abbruch = new AbortController();
    void ladeWissen(abbruch.signal).then((r) => {
      if (!abbruch.signal.aborted) setEintraege(r.eintraege);
    });
    return () => abbruch.abort();
  }, []);
  return fuerKanal(eintraege, kanal);
}
