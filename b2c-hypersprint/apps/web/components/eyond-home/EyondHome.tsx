'use client';

import { useCallback, useState } from 'react';
import '../offering/offering.css';
import './eyond-home.css';
import Fuss from '../rahmen/Fuss';
import Kopf from '../rahmen/Kopf';
import { EYOND_HOME_LINKS } from '../rahmen/links';
import { Unternehmen, Wissen } from './Abschluss';
import Details, { type DetailArt } from './Details';
import EnergyManagerChat from '../chat/LazyEnergyManagerChat';
import Hero from './Hero';
import HomeCheckLink from './HomeCheckLink';
import InstallateurVorOrt from './InstallateurVorOrt';
import Komponenten from './Komponenten';
import Nachruesten from './Nachruesten';
import Produktabschnitte from './Produktabschnitte';
import SoFunktionierts from './SoFunktionierts';
import Stimmen from './Stimmen';
import { useUmleitungAufHomeCheck } from './useUmleitungAufHomeCheck';
import Vorteile from './Vorteile';

/** Endkunden-Landingpage im Offering-Design; der Home-Check (Konfigurator) liegt auf /eyond-home/home-check/. */
export default function EyondHome() {
  const [detail, setDetail] = useState<DetailArt | null>(null);
  useUmleitungAufHomeCheck();
  const schliessen = useCallback(() => setDetail(null), []);

  return (
    <div className="of eh">
      <Kopf scroll start="#top" startLabel="eyond Home – zum Seitenanfang" links={EYOND_HOME_LINKS} aktion={<HomeCheckLink className="btn btn-sm" />} />
      <main id="top">
        <Hero />
        <Vorteile />
        <Komponenten oeffne={setDetail} />
        <SoFunktionierts />
        <Produktabschnitte />
        <Nachruesten oeffne={setDetail} />
        <InstallateurVorOrt />
        <Stimmen />
        <Wissen />
      </main>
      <Unternehmen />
      <Fuss />
      <Details art={detail} oeffne={setDetail} onSchliessen={schliessen} />
      <EnergyManagerChat />
    </div>
  );
}
