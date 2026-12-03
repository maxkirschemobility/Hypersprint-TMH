'use client';

import KonfiguratorInstallateur from '../konfigurator/KonfiguratorInstallateur';
import { vorbelegungAusStammdaten } from '../../lib/kundeHomeCheck';
import type { EigenerKunde } from './Bereich';
import './kompatibilitaet.css';
import { Seitenkopf } from './Seitenkopf';

/**
 * Home-Check direkt nach „Kunde einbringen“: Installateur-Variante des Konfigurators für genau diesen Kunden,
 * vorbelegt aus den Stammdaten. Lebt im Screen `kunde`, also nie zugleich mit dem Kompatibilitäts-Check im DOM (beide nutzen #cfg).
 */
export function KundeHomeCheck({ kunde, zuLeads }: { kunde: EigenerKunde; zuLeads: () => void }) {
  return (
    <section className="pa-screen pa-screen--breit pa-kompat">
      <Seitenkopf screen="kunde" titel={`Home-Check für ${kunde.name}`}>
        Kunde angelegt. Geh die Anlage deines Kunden in fünf Schritten durch. Du bekommst eine Hardware-Empfehlung, siehst je Gerät, was du vor Ort prüfst, und kannst alles als PDF für dein Angebot speichern. Keine Zeit? Dein Kunde steht schon in deinen Leads.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zuLeads}>Später konfigurieren</button>
      <KonfiguratorInstallateur vorbelegung={vorbelegungAusStammdaten(kunde)} />
      <button type="button" className="btn pa-btn" onClick={zuLeads}>Zurück zu den Leads</button>
    </section>
  );
}
