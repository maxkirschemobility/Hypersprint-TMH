import type { KonfigZustand } from '../../lib/konfigurator';
import type { LeadStatus } from '../../lib/lead-details';
import { IBN_ERSTPROJEKT, IBN_EYOND_LEAD } from './inbetriebnahme';

/**
 * Beispiel-Leads im Installateur-Portal mit Status, Kontakt und hinterlegtem Kompatibilitäts-Check.
 * Namen, Orte, Kontaktdaten und Anlagen sind erfundene Beispiele für den Nutzertest.
 */
export interface BeispielLead {
  /** Zugleich Projekt-ID der Inbetriebnahme. */
  id: string;
  name: string;
  ort: string;
  herkunft: string;
  pille: string;
  pilleTon?: 'gruen' | 'gelb';
  tags: readonly string[];
  kontakt: readonly { label: string; wert: string; href?: string }[];
  status: LeadStatus;
  check: Partial<KonfigZustand>;
}

const AUTO_MERCEDES = { stellplatz: 'ja', auto: 'ja', marke: 'mercedes', wallbox: 'nein', hems: 'nein' } as const;

export const LEAD_NEUMANN: BeispielLead = {
  id: IBN_ERSTPROJEKT.id, name: IBN_ERSTPROJEKT.name, ort: IBN_ERSTPROJEKT.ort, herkunft: '12 km von dir · Anfrage über eyond',
  pille: 'Coach auf Wunsch', pilleTon: 'gruen', tags: ['PV', 'Bidi-Auto', 'über eyond'],
  kontakt: [{ label: 'E-Mail', wert: 'neumann@example.de', href: 'mailto:neumann@example.de' }, { label: 'Telefon', wert: '06155 482913', href: 'tel:06155482913' }],
  status: { art: 'termin', datum: '2026-12-10' },
  check: { ...AUTO_MERCEDES, plz: '64347', personen: 4, pv: 'ja', kwp: 9.8, speicher: 'nein', modell: 'cclass', wp: 'nein' },
};

/** Der Beispiel-Lead aus „Neue Anfragen“, nach der Annahme. */
export const LEAD_YILMAZ: BeispielLead = {
  id: IBN_EYOND_LEAD.id, name: IBN_EYOND_LEAD.name, ort: IBN_EYOND_LEAD.ort, herkunft: '9 km von dir · Anfrage über eyond',
  pille: 'Angenommen', pilleTon: 'gruen', tags: ['PV', 'Heimspeicher', 'Wallbox gewünscht', 'über eyond'],
  kontakt: [{ label: 'E-Mail', wert: 'yilmaz@example.de', href: 'mailto:yilmaz@example.de' }, { label: 'Telefon', wert: '0170 5523871', href: 'tel:01705523871' }],
  status: { art: 'neu' },
  check: { ...AUTO_MERCEDES, plz: '64331', personen: 3, pv: 'ja', kwp: 8.5, speicher: 'ja', speicherKwh: 7, modell: 'glc', wp: 'nein' },
};

export const LEAD_BECKER: BeispielLead = {
  id: 'becker', name: 'Familie Becker', ort: '64319 Pfungstadt', herkunft: '15 km von dir · Anfrage über eyond',
  pille: 'Über eyond', tags: ['PV', 'Heimspeicher', 'Wärmepumpe', 'Bidi-Auto'],
  kontakt: [{ label: 'E-Mail', wert: 'becker@example.de', href: 'mailto:becker@example.de' }],
  status: { art: 'inbetriebnahme', datum: '2026-11-27' },
  check: { ...AUTO_MERCEDES, plz: '64319', personen: 4, pv: 'ja', kwp: 11, speicher: 'ja', speicherKwh: 10, modell: 'glc', wp: 'ja', wpKwh: 3500 },
};

/** Alle Beispiel-Leads (für Tests); Herr Yilmaz erscheint im Portal erst nach der Annahme. */
export const BEISPIEL_LEADS: readonly BeispielLead[] = [LEAD_NEUMANN, LEAD_YILMAZ, LEAD_BECKER];
