'use client';

import { useCallback, useState, type ReactNode } from 'react';
import '../offering/offering.css';
import './eyond-home.css';
import { Fuss, Unternehmen, Wissen } from './Abschluss';
import Details, { type DetailArt } from './Details';
import EnergyManagerChat from './EnergyManagerChat';
import Hero from './Hero';
import InstallateurVorOrt from './InstallateurVorOrt';
import Komponenten from './Komponenten';
import Kopf from './Kopf';
import Nachruesten from './Nachruesten';
import Produktabschnitte from './Produktabschnitte';
import SoFunktionierts from './SoFunktionierts';
import Stimmen from './Stimmen';
import Vorteile from './Vorteile';

/** Endkunden-Landingpage im Offering-Design; `konfigurator` ist der Abschnitt #konfigurator (Slot der Seite). */
export default function EyondHome({ konfigurator }: { konfigurator: ReactNode }) {
  const [detail, setDetail] = useState<DetailArt | null>(null);
  const schliessen = useCallback(() => setDetail(null), []);

  return (
    <div className="of eh">
      <Kopf />
      <main id="top">
        <Hero />
        <Vorteile />
        <Komponenten oeffne={setDetail} />
        <SoFunktionierts />
        <Produktabschnitte />
        <Nachruesten oeffne={setDetail} />
        <InstallateurVorOrt />
        <Stimmen />
        {konfigurator}
        <Wissen />
      </main>
      <Unternehmen />
      <Fuss />
      <Details art={detail} oeffne={setDetail} onSchliessen={schliessen} />
      <EnergyManagerChat />
    </div>
  );
}
