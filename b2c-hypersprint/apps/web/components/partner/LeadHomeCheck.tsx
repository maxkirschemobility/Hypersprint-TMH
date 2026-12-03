'use client';

import KonfiguratorInstallateur from '../konfigurator/KonfiguratorInstallateur';
import { leadName, vorbelegungAusLead, type Lead } from '../../lib/leads';
import './kompatibilitaet.css';
import { Seitenkopf } from './Seitenkopf';

/**
 * Home-Check zu einem angenommenen Lead aus „Installateur finden“: Installateur-Variante des Konfigurators, vorbelegt mit genau
 * den Angaben des Kunden. Ersetzt im Screen `leads` die Liste, ist also nie zugleich mit einem anderen Konfigurator im DOM (#cfg).
 */
export function LeadHomeCheck({ lead, zuLeads }: { lead: Lead; zuLeads: () => void }) {
  return (
    <section className="pa-screen pa-screen--breit pa-kompat">
      <Seitenkopf screen="leads" titel={`Home-Check für ${leadName(lead, true)}`}>
        Lead über eyond Home: Die Angaben deines Kunden sind schon eingetragen. Du siehst die Hardware-Empfehlung und was du vor Ort prüfst, und kannst alles als PDF für dein Angebot speichern.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zuLeads}>Zurück zu den Leads</button>
      <KonfiguratorInstallateur vorbelegung={vorbelegungAusLead(lead.konfiguration)} />
    </section>
  );
}
