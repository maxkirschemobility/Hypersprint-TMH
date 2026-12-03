import { KONDITIONEN } from './konditionen';

/**
 * Preise im Warenkorb. Größtenteils PLATZHALTER für den Prototyp.
 * ChargeLine BiDi und HEMS kommen als UVP aus lib/konditionen.ts (Arbeitsstand Offering Studio). Der Installateur
 * setzt den Endpreis mit eigener Marge, Installation ist nicht enthalten. Alle anderen Werte sind geschätzt.
 */
export const PREISE = {
  pv: { label: 'PV-Anlage', preis: 12000, hinweis: 'Mock' },
  smartmeter: { label: 'Smart Meter', preis: 0, hinweis: 'Kosten offen', offen: true },
  hems: { label: 'eyond Home Energy Manager', preis: KONDITIONEN.emPreis, hinweis: 'UVP, ohne Installation' },
  speicher: { label: 'Heimspeicher', preis: 8000, hinweis: 'Mock' },
  bidi: { label: 'ChargeLine BiDi', preis: KONDITIONEN.clPreis, hinweis: 'UVP, ohne Installation' },
  autoAufpreis: { label: 'Aufpreis: kein BiDi-fähiges Auto', preis: 2000, hinweis: 'Mock' },
  tarif: { label: 'eyond Home Stromtarif + Virtual Battery', preis: 0, hinweis: 'laufende Kosten laut Angebot' },
} as const;

/**
 * Konditionen im Installer-Prototyp (/partner/). NUR HYPOTHESEN aus dem Installer-Vorschlag
 * (Entscheidungen der Gruppe vom 2026-12-01), nicht verhandelt. Weitere Konditionen sind offen.
 */
export const PARTNER = {
  rabattProzent: 10,
  rabattBestellungen: 10,
  leadPreis: 0,
} as const;
