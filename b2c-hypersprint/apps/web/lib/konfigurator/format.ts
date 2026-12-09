/** Konfigurator: Zahlen-/Text-Formatierung, Eingabeprüfungen und Monatslogik (Wechselfenster). */
import { WECHSEL_FENSTER_MONATE } from './zustand';

const MONATSNAMEN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
// ---------- Formatierung ----------

export const ganz = (n: number) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(Math.round(n));
export const dezimal = (n: number) => String(n).replace('.', ',');
export const euro2 = (n: number) => `${new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} €`;
export const prozent = (x: number) => `${Math.round(x * 100)} %`;
/** Betrag ohne Vorzeichen, negativ als „Mehrkosten“. */
export const geld = (n: number) => `${ganz(Math.abs(n))} €${n < 0 ? ' Mehrkosten' : ''}`;
export const mailOk = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x || '');
export const plzOk = (x: string) => /^\d{5}$/.test((x || '').trim());

// ---------- Monatslogik ----------

/** YYYY-MM des Monats von `heute`. */
export function monatVon(heute: Date): string {
  return `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, '0')}`;
}

export function monateZwischen(a: string, b: string): number {
  const [ay, am] = a.split('-').map(Number);
  const [by, bm] = b.split('-').map(Number);
  return (by - ay) * 12 + (bm - am);
}

export function plusMonate(a: string, n: number): string {
  let y = Number(a.slice(0, 4));
  let m = Number(a.slice(5)) - 1 + n;
  y += Math.floor(m / 12);
  m = ((m % 12) + 12) % 12;
  return `${y}-${String(m + 1).padStart(2, '0')}`;
}

const monatsname = (m: string) => MONATSNAMEN[Number(m.slice(5)) - 1];
export const monatLabel = (m: string) => `${monatsname(m)} ${m.slice(0, 4)}`;

/** Start (heutiger Monat) und Ende des Wechselfensters (spätester Lieferbeginn im eyond Stromtarif). */
export function tarifFenster(heute: Date = new Date()): { start: string; grenze: string } {
  const start = monatVon(heute);
  return { start, grenze: plusMonate(start, WECHSEL_FENSTER_MONATE) };
}
