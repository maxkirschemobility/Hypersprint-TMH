import type { KonfigZustand } from './konfigurator';

/** Stammdaten eines eingebrachten Kunden, soweit sie den Home-Check vorbelegen. */
export interface Stammdaten { ort: string; tags: readonly string[] }

/**
 * Vorbelegung des Installateur-Home-Checks aus den Stammdaten „Kunde einbringen“:
 * PLZ aus „PLZ und Ort“ (fünf Ziffern), Vorhandenes aus den Chips als „ja“. Was nicht angekreuzt ist, bleibt offen (nicht „nein“).
 */
export function vorbelegungAusStammdaten({ ort, tags }: Stammdaten): Partial<KonfigZustand> {
  const v: Partial<KonfigZustand> = {};
  const plz = ort.match(/\b\d{5}\b/)?.[0];
  if (plz) v.plz = plz;
  if (tags.includes('PV')) v.pv = 'ja';
  if (tags.includes('Heimspeicher')) v.speicher = 'ja';
  if (tags.includes('E-Auto')) v.auto = 'ja';
  if (tags.includes('Wärmepumpe')) v.wp = 'ja';
  return v;
}
