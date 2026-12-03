'use client';

import { useEffect, useState } from 'react';
import { BESTAND_EVENT } from '../../lib/eyond-home';
import { vorbelegungAusUrl, type KonfigZustand } from '../../lib/konfigurator';
import ZeitrafferModi from '../zeitraffer/ZeitrafferModi';
import Konfigurator from './Konfigurator';

/** Konfigurator auf /eyond-home/: Vorbelegung aus der URL (Newsletter-Segment, Kunden-Link) und unser Zeitraffer im Ergebnis. */
export default function KonfiguratorMitSimulation() {
  const [vorbelegung, setVorbelegung] = useState<Partial<KonfigZustand> | undefined>(undefined);
  useEffect(() => {
    setVorbelegung(vorbelegungAusUrl(window.location.search));
    // Angaben aus dem Teaser („Was hast du bereits installiert?“) übernehmen.
    const ausTeaser = (ev: Event) => setVorbelegung((alt) => ({ ...alt, ...(ev as CustomEvent<Partial<KonfigZustand>>).detail }));
    window.addEventListener(BESTAND_EVENT, ausTeaser);
    return () => window.removeEventListener(BESTAND_EVENT, ausTeaser);
  }, []);
  return (
    <Konfigurator
      vorbelegung={vorbelegung}
      simulation={(anlage, einstellungen) => <ZeitrafferModi anlage={anlage} einstellungen={einstellungen} kompakt />}
    />
  );
}
