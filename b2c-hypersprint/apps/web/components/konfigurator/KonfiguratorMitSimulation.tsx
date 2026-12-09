'use client';

import { useEffect, useState } from 'react';
import { vorbelegungAusUrl, type KonfigZustand } from '../../lib/konfigurator';
import Konfigurator from './Konfigurator';

/**
 * Konfigurator auf /eyond-home/home-check/: Vorbelegung aus der URL (Newsletter-Segment, Kunden-Link).
 * Ohne Tagessimulation im Ergebnis: die läuft auf der Landingpage in „So funktioniert's“; die Installateur-Variante behält sie.
 */
export default function KonfiguratorMitSimulation() {
  const [vorbelegung, setVorbelegung] = useState<Partial<KonfigZustand> | undefined>(undefined);
  useEffect(() => { setVorbelegung(vorbelegungAusUrl(window.location.search)); }, []);
  return (
    <Konfigurator vorbelegung={vorbelegung} />
  );
}
