/**
 * Leads aus dem Endkunden-Konfigurator („Installateur finden“, API: POST/GET /api/leads) für das Installateur-Portal.
 * Der Konfigurator-Zustand geht generisch als ganzes Objekt mit, dazu ein kompakter Block aus dem Ergebnis.
 * Bewusst In-Memory in der API, keine E-Mail. Grenzen gespiegelt in apps/api/app/leads.py.
 */
import {
  START_ZUSTAND, ergebnisIndex, mailOk, plzOk, prozent, type Ergebnis, type Grund, type KonfigZustand, type PruefStand,
} from './konfigurator';
import { handyOk } from './supportkontakt';

export const GRENZEN = { vorname: 60, nachname: 60, email: 120, telefon: 30, nachricht: 1000, link: 2000, konfiguration: 8000 } as const;

export const EINWILLIGUNG_TEXT = 'Ich bin einverstanden, dass meine Angaben und mein Home-Check an einen eyond Partnerbetrieb in meiner Region weitergegeben werden.';
export const DANKE_TEXT = 'Danke! Ein Partnerbetrieb aus deiner Region meldet sich bei dir.';
export const FEHLER_SENDEN = 'Deine Anfrage konnte gerade nicht gesendet werden. Deine Eingaben sind noch da, bitte versuch es gleich noch einmal.';
export const PROTOTYP_HINWEIS = 'Prototyp: Anfragen liegen nur im Speicher und sind nach einem Update weg.';

export interface LeadFormular { vorname: string; nachname: string; email: string; telefon: string; nachricht: string; einwilligung: boolean }
export const LEERES_LEAD_FORMULAR: LeadFormular = { vorname: '', nachname: '', email: '', telefon: '', nachricht: '', einwilligung: false };
export type LeadFeld = keyof LeadFormular;
export type LeadFehler = Partial<Record<LeadFeld, string>>;

/** Prüft das Formular. Leeres Objekt = alles in Ordnung. */
export function pruefeLead(f: LeadFormular): LeadFehler {
  const fehler: LeadFehler = {};
  const name = (feld: 'vorname' | 'nachname', was: string) => {
    const v = f[feld].trim();
    if (!v) fehler[feld] = `Bitte trag deinen ${was} ein.`;
    else if (v.length > GRENZEN[feld]) fehler[feld] = `Der ${was} darf höchstens ${GRENZEN[feld]} Zeichen haben.`;
  };
  name('vorname', 'Vornamen');
  name('nachname', 'Nachnamen');
  const mail = f.email.trim();
  if (!mail) fehler.email = 'Bitte trag deine E-Mail-Adresse ein.';
  else if (!mailOk(mail) || mail.length > GRENZEN.email) fehler.email = 'Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: name@beispiel.de';
  const tel = f.telefon.trim();
  if (tel && (!handyOk(tel) || tel.length > GRENZEN.telefon)) fehler.telefon = 'Das sieht nicht nach einer Telefonnummer aus. Beispiel: 0171 2345678';
  if (f.nachricht.trim().length > GRENZEN.nachricht) fehler.nachricht = `Die Nachricht ist zu lang (höchstens ${GRENZEN.nachricht} Zeichen).`;
  if (!f.einwilligung) fehler.einwilligung = 'Bitte bestätige, dass wir deine Angaben an einen Partnerbetrieb weitergeben dürfen.';
  return fehler;
}

export interface LeadZeile { label: string; wert: string }
export interface LeadPruefung { label: string; text: string; stand: PruefStand }
export interface LeadErgebnis {
  passt: boolean;
  empfehlung: string;
  ersparnis_jahr: number;
  autarkie_heute: number;
  autarkie_nachher: number;
  amortisation_jahre: number | null;
  hardware: number;
  anlage: LeadZeile[];
  pruefungen: LeadPruefung[];
}

export interface LeadDaten {
  vorname: string; nachname: string; email: string; telefon: string | null; nachricht: string | null;
  plz: string; einwilligung: true; link: string;
  /** Ganzer Zustand des Konfigurators: neue Felder gehen automatisch mit. */
  konfiguration: Record<string, unknown>;
  ergebnis: LeadErgebnis;
}
export interface Lead extends LeadDaten { id: string; zeit: string }

const GRUND_TEXT: Record<Grund, string> = {
  stellplatz: 'kein eigener Stellplatz', pv: 'keine PV-Anlage', auto: 'kein E-Auto', marke: 'Fahrzeug kann noch nicht bidirektional laden',
};

/** Kompakter, validierbarer Block aus dem Ergebnis. `anlage` sind die Zeilen aus „Dein Setup“. */
export function ergebnisBlock(e: Ergebnis, anlage: readonly LeadZeile[]): LeadErgebnis {
  const pz = (x: number) => Math.max(0, Math.min(100, Math.round(x * 100)));
  return {
    passt: !e.passtNicht,
    empfehlung: e.passtNicht
      ? `Bidirektionales Laden passt gerade nicht: ${e.gruende.map((g) => GRUND_TEXT[g] ?? g).join(', ')}.`
      : 'ChargeLine BiDi und eyond Energiemanager',
    ersparnis_jahr: Math.round(e.ersparnisJahr),
    autarkie_heute: pz(e.vorher.autarkie),
    autarkie_nachher: pz(e.nachher.autarkie),
    amortisation_jahre: e.amortisationJahre,
    hardware: Math.round(e.hardware),
    anlage: anlage.map((z) => ({ label: z.label.slice(0, 40), wert: z.wert.slice(0, 400) })),
    pruefungen: e.pruefungen.filter((p) => p.relevant).map((p) => ({ label: p.label.slice(0, 40), text: p.text.slice(0, 400), stand: p.stand })),
  };
}

/** Baut den Lead für die API. null, solange das Formular Fehler hat oder die PLZ fehlt. */
export function alsLead(f: LeadFormular, z: KonfigZustand, ergebnis: LeadErgebnis, link: string): LeadDaten | null {
  if (Object.keys(pruefeLead(f)).length || !plzOk(z.plz)) return null;
  const optional = (v: string) => v.trim() || null;
  return {
    vorname: f.vorname.trim(), nachname: f.nachname.trim(), email: f.email.trim(),
    telefon: optional(f.telefon), nachricht: optional(f.nachricht),
    plz: z.plz.trim(), einwilligung: true, link: link.slice(0, GRENZEN.link),
    konfiguration: { ...z }, ergebnis,
  };
}

/** Name im Portal: vor der Annahme nur der Vorname (Datenschutz-Standard). */
export const leadName = (l: Pick<Lead, 'vorname' | 'nachname'>, angenommen: boolean) => (angenommen ? `${l.vorname} ${l.nachname}` : l.vorname);

/** Projekt für die Inbetriebnahme-Auswahl, wie bei den Beispiel-Leads. */
export const leadIbnProjekt = (l: Lead) => ({ id: `lead-${l.id}`, name: leadName(l, true), ort: l.plz });

export const autarkieText = (l: Lead) => `${prozent(l.ergebnis.autarkie_heute / 100)} heute, ${prozent(l.ergebnis.autarkie_nachher / 100)} mit eyond Home`;

/** Keys, die nicht in die Vorbelegung gehören (Navigation und Ansicht). */
const NICHT_VORBELEGEN = new Set<string>(['schritt', 'weitester', 'zeitraum', 'empfohlenVonInstallateur']);

/**
 * Vorbelegung des Installateur-Home-Checks aus einem Lead: nur bekannte Felder des Zustands mit passendem Typ
 * (generisch über START_ZUSTAND, neue Felder gehen also mit). Öffnet direkt die Empfehlung.
 */
export function vorbelegungAusLead(konfiguration: Record<string, unknown>): Partial<KonfigZustand> {
  const v: Record<string, unknown> = {};
  for (const [key, start] of Object.entries(START_ZUSTAND)) {
    if (NICHT_VORBELEGEN.has(key) || !(key in konfiguration)) continue;
    const wert = konfiguration[key];
    if (start === null) {
      if (wert === null || ['string', 'number', 'boolean'].includes(typeof wert)) v[key] = wert;
    } else if (typeof start === 'object') {
      if (wert && typeof wert === 'object' && !Array.isArray(wert)) v[key] = { ...(start as object), ...(wert as object) };
    } else if (typeof wert === typeof start) {
      v[key] = wert;
    }
  }
  const ziel = ergebnisIndex('installateur');
  return { ...(v as Partial<KonfigZustand>), schritt: ziel, weitester: ziel };
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export type LeadSendeErgebnis = { art: 'ok'; id: string } | { art: 'fehler'; meldung: string };

/** Schickt den Lead ab. Fehler kommen als freundliche Meldung zurück, nie als Exception. */
export async function leadSenden(daten: LeadDaten): Promise<LeadSendeErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/leads`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(daten) });
    if (!res.ok) return { art: 'fehler', meldung: FEHLER_SENDEN };
    const { id } = (await res.json()) as { id?: unknown };
    return typeof id === 'string' && id ? { art: 'ok', id } : { art: 'fehler', meldung: FEHLER_SENDEN };
  } catch {
    return { art: 'fehler', meldung: FEHLER_SENDEN };
  }
}

export type LeadsErgebnis = { art: 'ok'; leads: Lead[] } | { art: 'fehler' };

/** Lädt die Leads (neueste zuerst). Fehler kommen als {art:'fehler'} zurück, nie als Exception. */
export async function leadsLaden(): Promise<LeadsErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/leads`, { cache: 'no-store' });
    if (!res.ok) return { art: 'fehler' };
    const { leads } = (await res.json()) as { leads?: unknown };
    return Array.isArray(leads) ? { art: 'ok', leads: leads as Lead[] } : { art: 'fehler' };
  } catch {
    return { art: 'fehler' };
  }
}
