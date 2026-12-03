/**
 * Details eines Leads im Installateur-Portal: Status (z. B. Termin geplant, Inbetriebnahme erledigt) und der
 * hinterlegte Kompatibilitäts-Check als Konfigurator-Zustand der Installateur-Variante.
 */
import { START_ZUSTAND, ergebnisIndex, mitStandardtarif, type KonfigZustand } from './konfigurator';

/** Datum jeweils als YYYY-MM-DD. */
export type LeadStatus =
  | { art: 'neu' }
  | { art: 'termin'; datum: string }
  | { art: 'angebot' }
  | { art: 'inbetriebnahme'; datum: string };

const DATUM = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
const datumText = (iso: string) => DATUM.format(new Date(`${iso}T00:00:00Z`));
const isoTag = (d: Date) => d.toISOString().slice(0, 10);

export function statusText(s: LeadStatus): string {
  switch (s.art) {
    case 'neu': return 'Neu';
    case 'termin': return `Termin geplant am ${datumText(s.datum)}`;
    case 'angebot': return 'Angebot erstellt';
    case 'inbetriebnahme': return `Inbetriebnahme erledigt am ${datumText(s.datum)}`;
  }
}

export const istAbgeschlossen = (s: LeadStatus) => s.art === 'inbetriebnahme';

/** Ist die Inbetriebnahme im Portal dokumentiert, gilt der Lead ab heute als abgeschlossen. */
export function aktuellerStatus(s: LeadStatus, dokumentiert: boolean, heute: Date): LeadStatus {
  return dokumentiert && !istAbgeschlossen(s) ? { art: 'inbetriebnahme', datum: isoTag(heute) } : s;
}

/** Laufende und abgeschlossene Leads, jeweils in der ursprünglichen Reihenfolge. */
export function aufteilen<T extends { status: LeadStatus }>(leads: readonly T[]): { laufend: T[]; abgeschlossen: T[] } {
  return { laufend: leads.filter((l) => !istAbgeschlossen(l.status)), abgeschlossen: leads.filter((l) => istAbgeschlossen(l.status)) };
}

/** Voller Zustand des hinterlegten Checks: direkt beim Ergebnis, ohne Tarifdaten des Kunden (wie die Installateur-Variante). */
export function checkZustand(vorbelegung: Partial<KonfigZustand>): KonfigZustand {
  const ziel = ergebnisIndex('installateur');
  return mitStandardtarif({ ...START_ZUSTAND, ...vorbelegung, schritt: ziel, weitester: ziel });
}
