/**
 * Konfigurator: Fahrzeugauswahl als Freitext mit Vorschlägen (wie die Hersteller-Combobox der Geräte).
 * Mercedes-Benz-Modelle stehen vorn, weil sie zum Start Strom ans Haus zurückgeben können.
 */
import { MARKEN, MERCEDES_MODELLE, type FahrzeugStatus, type KonfigZustand } from './zustand';

export type FahrzeugAngabe = Pick<KonfigZustand, 'marke' | 'modell' | 'markeAndere'>;

export interface FahrzeugOption extends FahrzeugAngabe { name: string; status: FahrzeugStatus }

const MERCEDES = MARKEN.find((m) => m.id === 'mercedes')!.name;
const ANDERES_MODELL = `${MERCEDES}, anderes Modell`;

/** Vorschläge in Anzeigereihenfolge: Mercedes-Benz-Modelle, dann die übrigen Marken. */
export const FAHRZEUG_OPTIONEN: readonly FahrzeugOption[] = [
  ...MERCEDES_MODELLE.map((m) => ({
    name: m.id === 'other' ? ANDERES_MODELL : `${MERCEDES} ${m.name}`, marke: 'mercedes', modell: m.id, markeAndere: '', status: m.status,
  })),
  ...MARKEN.filter((m) => m.id !== 'mercedes' && m.id !== 'other').map((m) => ({ name: m.name, marke: m.id, modell: '', markeAndere: '', status: m.status })),
];

/** „Häufig“-Schnellauswahl: die freigegebenen bzw. bald freigegebenen Mercedes-Benz-Modelle. */
export const HAEUFIGE_FAHRZEUGE: readonly string[] = FAHRZEUG_OPTIONEN.filter((o) => o.marke === 'mercedes' && o.modell !== 'other').slice(0, 4).map((o) => o.name);

export const MAX_FAHRZEUG_VORSCHLAEGE = 8;
const MIN_TEILWORT = 3;
const LEER: FahrzeugAngabe = { marke: null, modell: '', markeAndere: '' };

/** Kleinbuchstaben ohne Akzente und Satzzeichen („Škoda“ → „skoda“). */
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** Passt die Eingabe zur Option? Jedes Wort der Eingabe muss im Namen vorkommen. */
function passt(o: FahrzeugOption, eingabe: string): boolean {
  const name = norm(o.name);
  return eingabe.split(/\s+/).map(norm).filter(Boolean).every((w) => name.includes(w));
}

/** Combobox-Vorschläge (max. 8) und die freie Eingabe als „anderes Fahrzeug“, wenn sie keiner bekannten Marke zugeordnet wird. */
export function fahrzeugVorschlaege(eingabe: string): { vorschlaege: FahrzeugOption[]; frei: string | null } {
  const roh = eingabe.trim();
  const vorschlaege = FAHRZEUG_OPTIONEN.filter((o) => !roh || passt(o, roh)).slice(0, MAX_FAHRZEUG_VORSCHLAEGE);
  return { vorschlaege, frei: roh && fahrzeugAusEingabe(roh).marke === 'other' ? roh : null };
}

const angabe = (o: FahrzeugOption): FahrzeugAngabe => ({ marke: o.marke, modell: o.modell, markeAndere: '' });

/**
 * Freitext → Marke/Modell: genauer Name, sonst ein eindeutiger Treffer (ab 3 Zeichen, etwa „GLC“). Treffen alle
 * Vorschläge dieselbe Marke („Mercedes“), gilt die Marke ohne Modell. Alles andere ist eine andere Marke.
 */
export function fahrzeugAusEingabe(eingabe: string): FahrzeugAngabe {
  const roh = eingabe.trim();
  if (!roh) return LEER;
  const genau = FAHRZEUG_OPTIONEN.find((o) => norm(o.name) === norm(roh));
  if (genau) return angabe(genau);
  const treffer = norm(roh).length >= MIN_TEILWORT ? FAHRZEUG_OPTIONEN.filter((o) => passt(o, roh)) : [];
  if (treffer.length === 1) return angabe(treffer[0]);
  const marken = new Set(treffer.map((o) => o.marke));
  if (treffer.length > 1 && marken.size === 1) return { marke: treffer[0].marke, modell: '', markeAndere: '' };
  return { marke: 'other', modell: '', markeAndere: roh };
}

/** Anzeigetext im Feld für eine gespeicherte Auswahl (Gegenstück zu `fahrzeugAusEingabe`). */
export function fahrzeugText(f: FahrzeugAngabe): string {
  if (!f.marke) return '';
  if (f.marke === 'other') return f.markeAndere.trim();
  const option = FAHRZEUG_OPTIONEN.find((o) => o.marke === f.marke && o.modell === (f.marke === 'mercedes' ? f.modell : ''));
  return option?.name ?? MARKEN.find((m) => m.id === f.marke)?.name ?? '';
}
