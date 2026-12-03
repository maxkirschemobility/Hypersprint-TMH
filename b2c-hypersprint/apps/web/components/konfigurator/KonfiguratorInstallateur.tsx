'use client';

import type { KonfigZustand } from '../../lib/konfigurator';
import ZeitrafferModi from '../zeitraffer/ZeitrafferModi';
import Konfigurator from './Konfigurator';
import '../offering/offering.css';

/**
 * Installateur-Variante des Konfigurators zum Einbinden im Installateur-Portal (nur nach der Anmeldung, Einbau über
 * components/partner/KompatibilitaetScreen.tsx und den Home-Check nach „Kunde einbringen“ in components/partner/KundeHomeCheck.tsx).
 * Bewusst ohne Vorbelegung aus der URL: die Variante lässt sich nicht per Link aktivieren. Nie auf einer öffentlichen Seite einbinden.
 * Vorbelegen geht nur über die Prop `vorbelegung` (z. B. aus den Stammdaten des eingebrachten Kunden).
 */
export default function KonfiguratorInstallateur({ vorbelegung }: { vorbelegung?: Partial<KonfigZustand> }) {
  return (
    <div className="of">
      <Konfigurator variante="installateur" vorbelegung={vorbelegung}
        simulation={(anlage, einstellungen) => <ZeitrafferModi anlage={anlage} einstellungen={einstellungen} kompakt />} />
    </div>
  );
}
