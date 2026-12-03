/**
 * Neue, noch nicht beantwortete Leads im Installateur-Portal: der Beispiel-Lead (solange er offen ist) und
 * die Leads aus „Installateur finden“ (GET /api/leads), die weder angenommen noch abgegeben sind.
 * Daraus entstehen der hervorgehobene Bereich „Neue Anfragen“, der Hinweis oben im Inhalt und der Zähler an „Leads“.
 */
import type { Lead } from './leads';
import type { ScreenId } from './partner';

export interface OffeneAnfrage {
  id: string;
  /** Vor der Annahme nur der Vorname bzw. die Anrede (Datenschutz-Standard). */
  name: string;
  ort: string;
  quelle: 'beispiel' | 'eyond-home';
}

export const BEISPIEL_ID = 'beispiel';
export const ANTWORT_FRIST = 'Bitte innerhalb von 48 Stunden annehmen oder abgeben.';

/**
 * Offene Anfragen, der Beispiel-Lead zuerst, danach die API-Leads in ihrer Reihenfolge (neueste zuerst).
 * `beispiel` ist null, sobald der Beispiel-Lead angenommen oder abgegeben ist; `beantwortet` sind die IDs
 * der angenommenen und abgegebenen API-Leads.
 */
export function offeneAnfragen(
  beispiel: { name: string; ort: string } | null,
  hausLeads: readonly Pick<Lead, 'id' | 'vorname' | 'plz'>[],
  beantwortet: readonly string[],
): OffeneAnfrage[] {
  const erste: OffeneAnfrage[] = beispiel ? [{ id: BEISPIEL_ID, name: beispiel.name, ort: beispiel.ort, quelle: 'beispiel' }] : [];
  const haus = hausLeads
    .filter((l) => !beantwortet.includes(l.id))
    .map((l): OffeneAnfrage => ({ id: l.id, name: l.vorname, ort: `PLZ ${l.plz}`, quelle: 'eyond-home' }));
  return [...erste, ...haus];
}

/** „1 neue Anfrage“ / „3 neue Anfragen“. */
export const anzahlText = (n: number) => `${n} neue ${n === 1 ? 'Anfrage' : 'Anfragen'}`;

/** Text des Hinweises, z. B. „1 neue Anfrage: Herr Yilmaz, Weiterstadt“. null ohne offene Anfragen. */
export function hinweisText(offen: readonly OffeneAnfrage[]): string | null {
  if (!offen.length) return null;
  const [erste] = offen;
  const rest = offen.length - 1;
  return `${anzahlText(offen.length)}: ${erste.name}, ${erste.ort}${rest ? ` und ${rest} weitere` : ''}`;
}

/**
 * Der Hinweis erscheint nur auf der Übersicht, nur bei offenen Anfragen, nicht während der Tour und nach dem Schließen nicht mehr.
 * Auf „Leads“ steht der Bereich „Neue Anfragen“ direkt darunter, dort wäre er doppelt.
 */
export function hinweisSichtbar({ anzahl, sicht, tourLaeuft, geschlossen }: {
  anzahl: number; sicht: ScreenId; tourLaeuft: boolean; geschlossen: boolean;
}): boolean {
  return anzahl > 0 && !tourLaeuft && !geschlossen && sicht === 'uebersicht';
}

/**
 * Details einer offenen Anfrage vor der Annahme, datensparsam: nur Vorname bzw. Anrede, PLZ/Ort, Entfernung, was vorhanden ist,
 * Wunsch, Passt-zu-dir-Gründe und die Zusammenfassung des Kompatibilitäts-Checks. Kein Nachname, keine Kontaktdaten, keine Nachricht.
 */
export interface AnfrageDetails {
  id: string;
  name: string;
  ort: string;
  entfernung: string | null;
  vorhanden: string;
  wunsch: string;
  gruende: readonly string[];
  check: readonly (readonly [string, string])[];
}

type AnlageAngaben = Partial<Record<'pv' | 'speicher' | 'auto' | 'wp' | 'wallbox', unknown>>;
const VORHANDEN: readonly [keyof AnlageAngaben, string][] = [['pv', 'PV'], ['speicher', 'Heimspeicher'], ['auto', 'E-Auto'], ['wp', 'Wärmepumpe'], ['wallbox', 'Wallbox']];
const KEINE_ANGABE = 'keine Angabe';

/** Was laut Kompatibilitäts-Check schon da ist, z. B. „PV, Heimspeicher, E-Auto“. */
export function vorhandenText(z: AnlageAngaben): string {
  return VORHANDEN.filter(([k]) => z[k] === 'ja').map(([, t]) => t).join(', ') || KEINE_ANGABE;
}

const GEWUENSCHT = ' gewünscht';

/** Beispiel-Lead „Herr Yilmaz“: Entfernung steht im Ort („Weiterstadt · 9 km“), Wünsche in den Tags („Wallbox gewünscht“). */
export function anfrageBeispiel(
  b: { name: string; ort: string; tags: readonly string[]; gruende: readonly string[] },
  plzOrt: string, check: AnlageAngaben, checkZeilen: readonly (readonly [string, string])[],
): AnfrageDetails {
  const wunsch = b.tags.filter((t) => t.endsWith(GEWUENSCHT)).map((t) => t.slice(0, -GEWUENSCHT.length));
  return {
    id: BEISPIEL_ID, name: b.name, ort: plzOrt, entfernung: b.ort.split(' · ')[1] ?? null,
    vorhanden: vorhandenText(check), wunsch: wunsch.join(', ') || 'eyond Home', gruende: b.gruende, check: checkZeilen,
  };
}

/** Lead aus „Installateur finden“: Zusammenfassung aus dem mitgeschickten Ergebnisblock des Kunden. */
export function anfrageHaus(l: Lead): AnfrageDetails {
  const e = l.ergebnis;
  const vorhanden = vorhandenText(l.konfiguration as AnlageAngaben);
  return {
    id: l.id, name: l.vorname, ort: `PLZ ${l.plz}`, entfernung: null, vorhanden,
    wunsch: 'Angebot für eyond Home (über „Installateur finden“)',
    gruende: [
      `Anfrage aus deiner Region (PLZ ${l.plz})`,
      e.passt ? 'Kompatibilitäts-Check: bidirektionales Laden passt' : 'Kompatibilitäts-Check: vor Ort klären, was passt',
      ...(vorhanden !== KEINE_ANGABE ? [`Vorhanden: ${vorhanden}`] : []),
    ],
    check: [...e.anlage.map((z) => [z.label, z.wert] as const), ['Empfehlung', e.empfehlung]],
  };
}

/** Bedienelemente in einer Karte, deren Klick nicht zusätzlich die Details öffnen darf. */
const INTERAKTIV = 'button, a, input, select, textarea, label, summary, details';

/** Klick auf die Karte öffnet die Details, außer er kam von einem Knopf, Link oder der Prüfliste in der Karte. */
export function karteOeffnet(ziel: unknown): boolean {
  const k = ziel as { closest?: (s: string) => unknown } | null;
  return typeof k?.closest === 'function' && !k.closest(INTERAKTIV);
}

/** Enter und Leertaste öffnen die Details, wenn die Karte selbst den Fokus hat (nicht ein Knopf darin). */
export const tasteOeffnet = (taste: string, karteHatFokus: boolean) => karteHatFokus && (taste === 'Enter' || taste === ' ');
