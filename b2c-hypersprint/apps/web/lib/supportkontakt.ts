/**
 * Support-Kontaktformular (/support/, API: POST/GET /api/support/kontakt) für Kund:innen und Installateure.
 * Im Prototyp wird keine E-Mail verschickt und keine Datei hochgeladen: Es gehen nur Name und Größe der Dateien mit.
 * Grenzen gespiegelt in apps/api/app/supportkontakt.py.
 */
import { IBN_GERAETE } from '../content/partner/inbetriebnahme';
import { normSeriennummer, seriennummerFehler, type GeraetId } from './inbetriebnahme';
import { mailOk } from './konfigurator';
import { ANFRAGE_MAX } from './supportagent';

export const ROLLEN = ['endkunde', 'installateur'] as const;
export type Rolle = (typeof ROLLEN)[number];
export const ROLLE_LABEL: Record<Rolle, string> = { endkunde: 'Endkunde', installateur: 'Installateur' };
export const NUMMER_LABEL: Record<Rolle, string> = { endkunde: 'Kundennummer', installateur: 'Partnernummer' };
/** Wohin Fragen vor dem Kauf gehören (das Formular ist nur für Support). */
export const VERKAUF_LINK: Record<Rolle, string> = { endkunde: '/eyond-home/', installateur: '/eyond-home/installateur/' };

/** Worum es geht: eines der beiden Geräte oder der Stromtarif (dann ohne Seriennummer). */
export const BETREFF_IDS = ['wallbox', 'hems', 'tarif'] as const;
export type Betreff = GeraetId | 'tarif';
export const GERAET_LABEL: Record<Betreff, string> = {
  wallbox: 'Wallbox (ChargeLine BiDi)', hems: 'HEMS (eyond Energiemanager)', tarif: 'Tarif (eyond Stromtarif)',
};
const GERAET_NAME = Object.fromEntries(IBN_GERAETE.map((g) => [g.id, g.name])) as Record<GeraetId, string> & { tarif?: string };
GERAET_NAME.tarif = 'eyond Stromtarif';

export const GRENZEN = {
  nummer: 30, name: 80, anschrift: 200, email: 120,
  beschreibungMin: 10, beschreibungMax: 2000,
  dateien: 5, dateiBytes: 5 * 1024 * 1024, dateiname: 200,
} as const;

export interface DateiInfo { name: string; groesse: number }

export interface KontaktFormular {
  rolle: Rolle | '';
  geraet: Betreff | '';
  nummer: string;
  /** Ausweg: „Habe ich gerade nicht zur Hand“. */
  nummerFehlt: boolean;
  name: string;
  anschrift: string;
  handy: string;
  email: string;
  seriennummer: string;
  /** Ausweg: „Ich komme gerade nicht an die Seriennummer“. */
  snFehlt: boolean;
  beschreibung: string;
  dateien: DateiInfo[];
}

export const LEERES_FORMULAR: KontaktFormular = {
  rolle: '', geraet: '', nummer: '', nummerFehlt: false, name: '', anschrift: '', handy: '', email: '',
  seriennummer: '', snFehlt: false, beschreibung: '', dateien: [],
};

export type Feld = 'rolle' | 'geraet' | 'nummer' | 'name' | 'anschrift' | 'handy' | 'email' | 'seriennummer' | 'beschreibung';
export type Fehler = Partial<Record<Feld, string>>;

/** Vorbelegung aus der Adresse: ?rolle=installateur|endkunde. Alles andere ergibt keine Vorbelegung. */
export function rolleAusUrl(suche: string): Rolle | null {
  const wert = new URLSearchParams(suche).get('rolle');
  return ROLLEN.find((r) => r === wert) ?? null;
}

/** Grobe Prüfung: Ziffern mit üblichen Trennzeichen, optional +, mindestens 6 Ziffern. */
export function handyOk(roh: string): boolean {
  const v = roh.trim();
  return /^\+?[0-9 ()/-]{6,25}$/.test(v) && v.replace(/\D/g, '').length >= 6;
}

function pflicht(wert: string, max: number, leer: string, was: string): string | undefined {
  const v = wert.trim();
  if (!v) return leer;
  return v.length > max ? `${was} darf höchstens ${max} Zeichen haben.` : undefined;
}

/** Prüft das Formular. Leeres Objekt = alles in Ordnung, sonst je Feld eine freundliche Meldung. */
export function pruefe(f: KontaktFormular): Fehler {
  const fehler: Fehler = {};
  const setze = (feld: Feld, meldung: string | null | undefined) => { if (meldung) fehler[feld] = meldung; };
  const nummerLabel = f.rolle ? NUMMER_LABEL[f.rolle] : 'Kunden- oder Partnernummer';

  setze('rolle', f.rolle ? null : 'Bitte wähl aus, ob du Installateur oder Endkunde bist.');
  setze('geraet', f.geraet ? null : 'Bitte wähl aus, was betroffen ist: Wallbox, HEMS oder Tarif.');
  if (!f.nummerFehlt) setze('nummer', pflicht(f.nummer, GRENZEN.nummer, `Bitte trag deine ${nummerLabel} ein oder setz den Haken darunter.`, `Die ${nummerLabel}`));
  setze('name', pflicht(f.name, GRENZEN.name, 'Bitte trag deinen Namen ein.', 'Der Name'));
  setze('anschrift', pflicht(f.anschrift, GRENZEN.anschrift, 'Bitte trag die Anschrift ein, an der das Gerät steht.', 'Die Anschrift'));
  setze('handy', handyOk(f.handy) ? null : f.handy.trim() ? 'Das sieht nicht nach einer Telefonnummer aus. Beispiel: 0171 2345678' : 'Bitte trag deine Handynummer ein.');
  if (!f.email.trim()) setze('email', 'Bitte trag deine E-Mail-Adresse ein.');
  else if (!mailOk(f.email.trim()) || f.email.trim().length > GRENZEN.email) setze('email', 'Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: name@beispiel.de');
  if (f.geraet !== 'tarif') setze('seriennummer', seriennummerFehler(f.seriennummer));

  const laenge = f.beschreibung.trim().length;
  if (!laenge) setze('beschreibung', 'Bitte beschreib kurz, was nicht funktioniert.');
  else if (laenge < GRENZEN.beschreibungMin) setze('beschreibung', `Bitte beschreib dein Anliegen etwas genauer (mindestens ${GRENZEN.beschreibungMin} Zeichen).`);
  else if (laenge > GRENZEN.beschreibungMax) setze('beschreibung', `Die Beschreibung ist zu lang (höchstens ${GRENZEN.beschreibungMax} Zeichen).`);
  return fehler;
}

/** 0,3 MB bzw. 120 KB. */
export function groesseText(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

const dateiErlaubt = (d: { name: string; type?: string }) => (d.type ?? '').startsWith('image/') || d.type === 'application/pdf' || /\.pdf$/i.test(d.name);

/** Nimmt neue Dateien in die Liste auf: nur Bilder und PDF, je höchstens 5 MB, insgesamt höchstens 5. Abgelehntes steht in `meldung`. */
export function dateienHinzufuegen(
  vorhanden: readonly DateiInfo[], neu: readonly { name: string; size: number; type?: string }[],
): { dateien: DateiInfo[]; meldung: string | null } {
  const dateien = [...vorhanden];
  const hinweise = new Set<string>();
  for (const d of neu) {
    if (!dateiErlaubt(d)) hinweise.add('Nur Bilder und PDF sind möglich.');
    else if (d.size > GRENZEN.dateiBytes) hinweise.add(`„${d.name}“ ist größer als 5 MB.`);
    else if (dateien.length >= GRENZEN.dateien) hinweise.add(`Es sind höchstens ${GRENZEN.dateien} Dateien möglich.`);
    else dateien.push({ name: d.name.slice(0, GRENZEN.dateiname), groesse: d.size });
  }
  return { dateien, meldung: hinweise.size ? [...hinweise].join(' ') : null };
}

/** Was an die API geht (und zurückkommt, ergänzt um Ticket und Zeit). */
export interface KontaktDaten {
  rolle: Rolle;
  geraet: Betreff;
  nummer: string | null;
  name: string;
  anschrift: string;
  handy: string;
  email: string;
  seriennummer: string | null;
  beschreibung: string;
  dateien: DateiInfo[];
}
export interface Kontaktanfrage extends KontaktDaten { ticket: string; zeit: string }

/** Baut die Anfrage für die API. null, solange das Formular noch Fehler hat. */
export function alsAnfrage(f: KontaktFormular): KontaktDaten | null {
  if (!f.rolle || !f.geraet || Object.keys(pruefe(f)).length) return null;
  return {
    rolle: f.rolle,
    geraet: f.geraet,
    nummer: f.nummerFehlt ? null : f.nummer.trim(),
    name: f.name.trim(),
    anschrift: f.anschrift.trim(),
    handy: f.handy.trim(),
    email: f.email.trim(),
    seriennummer: f.geraet === 'tarif' ? null : normSeriennummer(f.seriennummer),
    beschreibung: f.beschreibung.trim(),
    dateien: f.dateien,
  };
}

/**
 * Text für den Support-Agenten auf /service/: Rolle, Gerät, Seriennummer und Beschreibung.
 * Bewusst ohne Name, Anschrift, Telefon und E-Mail. Gekürzt auf die Grenze des Agenten.
 */
export function alsAgentText(a: Pick<KontaktDaten, 'rolle' | 'geraet' | 'seriennummer' | 'beschreibung'>): string {
  const text = [
    `Anfrage über das Support-Formular von: ${ROLLE_LABEL[a.rolle] ?? a.rolle}`,
    `Betrifft: ${GERAET_NAME[a.geraet] ?? a.geraet}`,
    ...(a.geraet === 'tarif' ? [] : [`Seriennummer: ${a.seriennummer ?? 'nicht angegeben'}`]),
    '',
    a.beschreibung,
  ].join('\n');
  return text.length > ANFRAGE_MAX ? `${text.slice(0, ANFRAGE_MAX - 1)}…` : text;
}

/** Event im selben Tab: Eine eingegangene Anfrage soll in das Feld des Support-Agenten übernommen werden (detail = Text). */
export const UEBERNEHMEN_EVENT = 'supportkontakt:uebernehmen';

/** „3.12.2026, 22:15 Uhr“ in deutscher Zeit; ungültiges Datum ergibt einen leeren Text. */
export function zeitText(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const datum = d.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'numeric', year: 'numeric' });
  const zeit = d.toLocaleTimeString('de-DE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' });
  return `${datum}, ${zeit} Uhr`;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';
export const FEHLER_SENDEN = 'Deine Anfrage konnte gerade nicht gesendet werden. Deine Eingaben sind noch da, bitte versuch es gleich noch einmal.';

export type SendeErgebnis = { art: 'ok'; ticket: string } | { art: 'fehler'; meldung: string };

/** Schickt die Anfrage ab. Fehler kommen als freundliche Meldung zurück, nie als Exception. */
export async function anfrageSenden(daten: KontaktDaten): Promise<SendeErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/support/kontakt`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(daten),
    });
    if (!res.ok) return { art: 'fehler', meldung: FEHLER_SENDEN };
    const { ticket } = (await res.json()) as { ticket?: unknown };
    return typeof ticket === 'string' && ticket ? { art: 'ok', ticket } : { art: 'fehler', meldung: FEHLER_SENDEN };
  } catch {
    return { art: 'fehler', meldung: FEHLER_SENDEN };
  }
}

export type AnfragenErgebnis = { art: 'ok'; anfragen: Kontaktanfrage[] } | { art: 'fehler' };

/** Lädt die eingegangenen Anfragen (neueste zuerst). Fehler kommen als {art:'fehler'} zurück, nie als Exception. */
export async function anfragenLaden(): Promise<AnfragenErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/support/kontakt`, { cache: 'no-store' });
    if (!res.ok) return { art: 'fehler' };
    const { anfragen } = (await res.json()) as { anfragen?: unknown };
    return Array.isArray(anfragen) ? { art: 'ok', anfragen: anfragen as Kontaktanfrage[] } : { art: 'fehler' };
  } catch {
    return { art: 'fehler' };
  }
}
