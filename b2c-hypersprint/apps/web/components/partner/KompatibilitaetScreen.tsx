'use client';

import KonfiguratorInstallateur from '../konfigurator/KonfiguratorInstallateur';
import './kompatibilitaet.css';
import { CheckAktionen } from './CheckAktionen';
import { Seitenkopf } from './Seitenkopf';

/**
 * Kompatibilitäts-Check im Installateur-Portal (Installateur-Variante des Konfigurators): der EINZIGE Einbaupunkt im Partnerbereich.
 * Der Bereich bekommt die volle Inhaltsbreite des Portals. Zugang nur nach der Anmeldung (`sichtbarerScreen` in lib/partner.ts).
 */
export function KompatibilitaetScreen({ kundentermin, zuLeads }: { kundentermin?: () => void; zuLeads?: () => void }) {
  return (
    <section className="pa-screen pa-screen--breit pa-kompat">
      <Seitenkopf screen="kompatibilitaet" titel="Kompatibilitäts-Check">
        Gib die Daten deines Kunden ein. Du bekommst eine Hardware-Empfehlung, siehst je Gerät, was du vor Ort prüfst, und kannst alles als PDF für dein Angebot speichern.
      </Seitenkopf>
      <KonfiguratorInstallateur ergebnisAktionen={<CheckAktionen kundentermin={kundentermin} zurueck={zuLeads} />} />
    </section>
  );
}
