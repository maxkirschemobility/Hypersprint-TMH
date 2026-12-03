'use client';

import { useState } from 'react';
import KonfiguratorInstallateur from '../konfigurator/KonfiguratorInstallateur';
import type { KonfigZustand } from '../../lib/konfigurator';
import { checkZustand } from '../../lib/lead-details';
import './kompatibilitaet.css';
import { CheckAktionen } from './CheckAktionen';
import { Seitenkopf } from './Seitenkopf';

/**
 * Kompatibilitäts-Check eines Leads bearbeiten: Installateur-Variante des Konfigurators, vorbelegt mit dem hinterlegten Check.
 * Ersetzt im Screen `leads` die Liste, ist also nie zugleich mit einem anderen Konfigurator im DOM (#cfg).
 * Jede Änderung geht über `beiAenderung` zurück, damit Details und Download sie zeigen.
 */
export function LeadKompatibilitaetsCheck({ name, vorbelegung, zuLeads, beiAenderung, kundentermin }: {
  name: string; vorbelegung: Partial<KonfigZustand>; zuLeads: () => void; beiAenderung?: (z: KonfigZustand) => void;
  /** Öffnet im Portal den Kundentermin (Zeitraffer). */
  kundentermin?: () => void;
}) {
  // Startet beim Ergebnis. Nur die erste Vorbelegung: gespeicherte Änderungen sollen den laufenden Konfigurator nicht zurücksetzen.
  const [start] = useState(() => checkZustand(vorbelegung));
  return (
    <section className="pa-screen pa-screen--breit pa-kompat">
      <Seitenkopf screen="leads" titel={`Kompatibilitäts-Check für ${name}`}>
        Die Angaben deines Kunden sind schon eingetragen. Ändere, was nicht stimmt: Die Details des Leads zeigen danach den neuen Stand. Du siehst die Hardware-Empfehlung und was du vor Ort prüfst, und kannst alles als PDF für dein Angebot speichern.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zuLeads}>Zurück zum Lead</button>
      <KonfiguratorInstallateur vorbelegung={start} beiAenderung={beiAenderung}
        ergebnisAktionen={<CheckAktionen kundentermin={kundentermin} zurueck={zuLeads} zurueckText="Zurück zum Lead" />} />
    </section>
  );
}
