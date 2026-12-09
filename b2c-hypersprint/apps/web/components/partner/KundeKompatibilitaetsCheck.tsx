'use client';

import type { KonfigZustand } from '../../lib/konfigurator';
import KonfiguratorInstallateur from '../konfigurator/KonfiguratorInstallateur';
import { vorbelegungAusStammdaten } from '../../lib/eigener-kunde';
import type { EigenerKunde } from './Bereich';
import './kompatibilitaet.css';
import { CheckAktionen } from './CheckAktionen';
import { Seitenkopf } from './Seitenkopf';

/**
 * Kompatibilitäts-Check direkt nach „Kunden einbringen“: Installateur-Variante des Konfigurators für genau diesen Kunden,
 * vorbelegt aus den Stammdaten. Lebt im Screen `kunde`, also nie zugleich mit dem Kompatibilitäts-Check im DOM (beide nutzen #cfg).
 */
export function KundeKompatibilitaetsCheck({ kunde, zuLeads, kundentermin, beiAenderung }: {
  kunde: EigenerKunde; zuLeads: () => void;
  /** Öffnet im Portal den Kundentermin (Zeitraffer). */
  kundentermin?: () => void;
  /** Speichert den Check am Kunden, damit Details und „Kompatibilitäts-Check öffnen“ ihn später zeigen. */
  beiAenderung?: (z: KonfigZustand) => void;
}) {
  return (
    <section className="pa-screen pa-screen--breit pa-kompat">
      <Seitenkopf screen="kunde" titel={`Kompatibilitäts-Check für ${kunde.name}`}>
        Kunde angelegt. Geh die Anlage deines Kunden in sechs Schritten durch. Du bekommst eine Hardware-Empfehlung, siehst je Gerät, was du vor Ort prüfst, und kannst alles als PDF für dein Angebot speichern. Keine Zeit? Dein Kunde steht schon in deinen Leads.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zuLeads}>Später konfigurieren</button>
      <KonfiguratorInstallateur vorbelegung={vorbelegungAusStammdaten(kunde)} beiAenderung={beiAenderung}
        ergebnisAktionen={<CheckAktionen kundentermin={kundentermin} />} />
      {/* „Zurück zu den Leads“ steht direkt unter dem Konfigurator, also auch unter dem Ergebnis. */}
      <button type="button" className="btn pa-btn" onClick={zuLeads}>Zurück zu den Leads</button>
    </section>
  );
}
