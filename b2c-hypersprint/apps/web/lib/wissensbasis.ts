/**
 * Gemeinsame Wissensbasis für Support, Endkund:innen und Installateure (API: /api/wissen).
 * Ein Eintrag hat eine Kundenantwort (Du-Sprache) und einen Installateur-Hinweis (Fachsprache) und erscheint in Kanälen:
 * faq (FAQ auf der Landingpage), assistent (Antworten von „Frag den Energy Manager“), einwand (Installateur-Portal), briefing (Installateur-Briefing).
 * Nur freigegebene Einträge erreichen Kund:innen und Installateure. Fällt die API aus, gilt der Startbestand (apps/api/app/wissen_start.json).
 */
// Einzige Quelle ist der Startbestand der API; der statische Export bündelt ihn beim Build mit.
import START from '../../api/app/wissen_start.json';

export const KANAELE = ['faq', 'assistent', 'einwand', 'briefing'] as const;
export type Kanal = (typeof KANAELE)[number];
export const KANAL_LABEL: Record<Kanal, string> = {
  faq: 'FAQ für Kund:innen', assistent: 'Energy Manager (KI)', einwand: 'Einwände im Installateur-Portal', briefing: 'Briefing für Installateure',
};
export const STATUS = ['entwurf', 'freigegeben'] as const;
export type WissensStatus = (typeof STATUS)[number];

/** Grenzen wie in apps/api (wissen.py). */
export const GRENZEN = { thema: 60, frage: 200, antwort_kunde: 600, hinweis_installateur: 600, geaendert_von: 60 } as const;

export interface Wissenseintrag {
  id: string;
  thema: string;
  frage: string;
  antwort_kunde: string;
  hinweis_installateur: string;
  kanaele: Kanal[];
  status: WissensStatus;
  version: number;
  geaendert_am: string;
  geaendert_von: string;
}

export type Quelle = 'api' | 'start';
export const START_EINTRAEGE: readonly Wissenseintrag[] = (START as { eintraege: Wissenseintrag[] }).eintraege;

/** Freigegebene Einträge eines Kanals, in der Reihenfolge der Liste. */
export function fuerKanal(eintraege: readonly Wissenseintrag[], kanal: Kanal): Wissenseintrag[] {
  return eintraege.filter((e) => e.status === 'freigegeben' && e.kanaele.includes(kanal));
}

/** Prüft ein Formular vor dem Speichern (wie die API); gibt eine Meldung oder null zurück. */
export function pruefe(e: Pick<Wissenseintrag, 'thema' | 'frage' | 'antwort_kunde' | 'hinweis_installateur' | 'geaendert_von'>): string | null {
  for (const [feld, max] of Object.entries(GRENZEN) as [keyof typeof GRENZEN, number][]) {
    const wert = e[feld].trim();
    if (!wert) return `Bitte fülle „${FELD_LABEL[feld]}“ aus.`;
    if (wert.length > max) return `„${FELD_LABEL[feld]}“ ist zu lang (höchstens ${max} Zeichen).`;
  }
  return null;
}
const FELD_LABEL: Record<keyof typeof GRENZEN, string> = {
  thema: 'Thema', frage: 'Frage', antwort_kunde: 'Antwort für Kund:innen', hinweis_installateur: 'Hinweis für Installateure', geaendert_von: 'Dein Name',
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

/** Lädt alle Einträge (auch Entwürfe). Bei Fehler: Startbestand, damit keine Seite leer bleibt. */
export async function ladeWissen(signal?: AbortSignal): Promise<{ eintraege: Wissenseintrag[]; quelle: Quelle }> {
  try {
    const res = await fetch(`${API_BASE}/api/wissen`, { cache: 'no-store', signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { eintraege?: Wissenseintrag[] };
    if (!Array.isArray(data.eintraege)) throw new Error('Antwort ohne eintraege');
    return { eintraege: data.eintraege, quelle: 'api' };
  } catch {
    return { eintraege: [...START_EINTRAEGE], quelle: 'start' };
  }
}

export type Speicherergebnis =
  | { art: 'ok'; eintrag: Wissenseintrag }
  | { art: 'konflikt'; aktuell: Wissenseintrag }
  | { art: 'fehler'; meldung: string };

/** Speichert einen geänderten Eintrag mit Versionsprüfung (409, wenn inzwischen jemand anderes gespeichert hat). */
export async function speichereWissen(e: Wissenseintrag): Promise<Speicherergebnis> {
  try {
    const { id, version, thema, frage, antwort_kunde, hinweis_installateur, kanaele, status, geaendert_von } = e;
    const res = await fetch(`${API_BASE}/api/wissen/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ version, thema, frage, antwort_kunde, hinweis_installateur, kanaele, status, geaendert_von }),
    });
    if (res.status === 409) return { art: 'konflikt', aktuell: ((await res.json()) as { aktuell: Wissenseintrag }).aktuell };
    if (!res.ok) return { art: 'fehler', meldung: `Speichern hat nicht geklappt (HTTP ${res.status}).` };
    return { art: 'ok', eintrag: (await res.json()) as Wissenseintrag };
  } catch {
    return { art: 'fehler', meldung: 'Die Wissensbasis ist gerade nicht erreichbar.' };
  }
}
