/** Darstellung der Geräteliste: Anfangsbuchstaben, Buchstabenbereiche, alphabetische Sortierung, Seiten. */
import type { Device } from './kompatibilitaet';

export const PRO_SEITE = 25;

export const BUCHSTABEN_BEREICHE = [
  { id: 'alle', label: 'Alle', buchstaben: '' },
  { id: 'a-e', label: 'A–E', buchstaben: 'ABCDE' },
  { id: 'f-j', label: 'F–J', buchstaben: 'FGHIJ' },
  { id: 'k-o', label: 'K–O', buchstaben: 'KLMNO' },
  { id: 'p-t', label: 'P–T', buchstaben: 'PQRST' },
  { id: 'u-z', label: 'U–Z', buchstaben: 'UVWXYZ' },
  { id: 'ziffern', label: '0–9', buchstaben: '#' },
] as const;
export type BereichId = (typeof BUCHSTABEN_BEREICHE)[number]['id'];

const anzeigename = (d: Device) => (d.manufacturer ?? d.model).trim();

/** Großbuchstabe A–Z ohne Akzente, alles andere wird '#'. */
export function anfangsbuchstabe(d: Device): string {
  const z = anzeigename(d).normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
  return /^[A-Z]$/.test(z) ? z : '#';
}

export function imBereich(d: Device, bereich: BereichId): boolean {
  if (bereich === 'alle') return true;
  const b = BUCHSTABEN_BEREICHE.find((x) => x.id === bereich);
  return Boolean(b?.buchstaben.includes(anfangsbuchstabe(d)));
}

const vergleich = new Intl.Collator('de', { sensitivity: 'base' });

/** Nach Hersteller (ohne Hersteller: Modell), dann Modell; bei Gleichstand stabil nach Großschreibung zuerst. */
export function sortiereAlphabetisch(devices: readonly Device[]): Device[] {
  return [...devices].sort((a, b) =>
    vergleich.compare(anzeigename(a), anzeigename(b))
    || vergleich.compare(a.model, b.model)
    || anzeigename(a).localeCompare(anzeigename(b), 'de', { caseFirst: 'upper' }));
}

export function bereichZaehler(devices: readonly Device[]): Record<BereichId, number> {
  const z = Object.fromEntries(BUCHSTABEN_BEREICHE.map((b) => [b.id, 0])) as Record<BereichId, number>;
  for (const d of devices) {
    z.alle += 1;
    const b = BUCHSTABEN_BEREICHE.find((x) => x.id !== 'alle' && x.buchstaben.includes(anfangsbuchstabe(d)));
    if (b) z[b.id] += 1;
  }
  return z;
}

export interface Seite<T> { eintraege: T[]; nr: number; seiten: number; von: number; bis: number }

/** Ausschnitt einer Seite; nr wird auf 1 … seiten begrenzt. von/bis sind 1-basiert für die Anzeige. */
export function seite<T>(liste: readonly T[], nr: number, proSeite = PRO_SEITE): Seite<T> {
  const seiten = Math.max(1, Math.ceil(liste.length / proSeite));
  const n = Math.min(seiten, Math.max(1, Math.floor(nr) || 1));
  const start = (n - 1) * proSeite;
  const eintraege = liste.slice(start, start + proSeite);
  return { eintraege, nr: n, seiten, von: eintraege.length ? start + 1 : 0, bis: start + eintraege.length };
}
