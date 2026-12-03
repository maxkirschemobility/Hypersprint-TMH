'use client';

import type { ReactNode } from 'react';
import type { KonfigZustand } from '../../lib/konfigurator';
import ZeitrafferModi from '../zeitraffer/ZeitrafferModi';
import Konfigurator from './Konfigurator';
import '../offering/offering.css';

/**
 * Installateur-Variante des Konfigurators zum Einbinden im Installateur-Portal (nur nach der Anmeldung, Einbau über
 * components/partner/KompatibilitaetScreen.tsx und den Kompatibilitäts-Check nach „Kunden einbringen“ in components/partner/KundeKompatibilitaetsCheck.tsx).
 * Bewusst ohne Vorbelegung aus der URL: die Variante lässt sich nicht per Link aktivieren. Nie auf einer öffentlichen Seite einbinden.
 * Vorbelegen geht nur über die Prop `vorbelegung` (z. B. aus den Stammdaten des eingebrachten Kunden).
 */
export default function KonfiguratorInstallateur({ vorbelegung, beiAenderung, ergebnisAktionen }: {
  vorbelegung?: Partial<KonfigZustand>; beiAenderung?: (z: KonfigZustand) => void;
  /** Portal-Knöpfe am Ergebnis, z. B. „Weiter zum Kundentermin“ und „Zurück zu den Leads“. */
  ergebnisAktionen?: ReactNode;
}) {
  return (
    <div className="of">
      <Konfigurator variante="installateur" vorbelegung={vorbelegung} beiAenderung={beiAenderung} ergebnisAktionen={ergebnisAktionen}
        simulation={(anlage, einstellungen) => <ZeitrafferModi anlage={anlage} einstellungen={einstellungen} kompakt />} />
    </div>
  );
}
