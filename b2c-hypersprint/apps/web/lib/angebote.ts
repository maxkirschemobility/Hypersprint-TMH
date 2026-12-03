/**
 * „Angebot vormerken“ im Endkunden-Konfigurator (API: POST/GET /api/angebote), sichtbar für das Team auf /service/.
 * Gleiches Muster wie lib/leads.ts: ganzer Konfigurator-Zustand, Ergebnisblock und Link zur Konfiguration gehen mit.
 * Bewusst In-Memory in der API, keine E-Mail, kein PDF. Grenzen gespiegelt in apps/api/app/angebote.py.
 */
import { mailOk, type KonfigZustand } from './konfigurator';
import type { LeadErgebnis } from './leads';

export const GRENZEN = { vorname: 60, email: 120, link: 2000 } as const;

export const EINWILLIGUNG_TEXT = 'Ich bin einverstanden, dass eyond mir mein Angebot per E-Mail schickt.';
export const KLEINSCHRIFT = 'Wir schicken dir dein Angebot per E-Mail zu.';
export const PROTOTYP_TEXT = 'Im Prototyp wird keine E-Mail verschickt.';
export const dankeText = (email: string) => `Danke! Wir schicken dir dein Angebot an ${email}.`;
export const FEHLER_SENDEN = 'Dein Angebot konnte gerade nicht vorgemerkt werden. Deine Eingaben sind noch da, bitte versuch es gleich noch einmal.';

export interface AngebotFormular { email: string; vorname: string; einwilligung: boolean }
export const LEERES_ANGEBOT_FORMULAR: AngebotFormular = { email: '', vorname: '', einwilligung: false };
export type AngebotFehler = Partial<Record<keyof AngebotFormular, string>>;

/** Prüft das Formular. Leeres Objekt = alles in Ordnung. */
export function pruefeAngebot(f: AngebotFormular): AngebotFehler {
  const fehler: AngebotFehler = {};
  const mail = f.email.trim();
  if (!mail) fehler.email = 'Bitte trag deine E-Mail-Adresse ein.';
  else if (!mailOk(mail) || mail.length > GRENZEN.email) fehler.email = 'Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: name@beispiel.de';
  if (f.vorname.trim().length > GRENZEN.vorname) fehler.vorname = `Der Vorname darf höchstens ${GRENZEN.vorname} Zeichen haben.`;
  if (!f.einwilligung) fehler.einwilligung = 'Bitte bestätige, dass wir dir dein Angebot per E-Mail schicken dürfen.';
  return fehler;
}

export interface AngebotDaten {
  email: string; vorname: string | null; einwilligung: true; link: string;
  /** Ganzer Zustand des Konfigurators: neue Felder gehen automatisch mit. */
  konfiguration: Record<string, unknown>;
  ergebnis: LeadErgebnis;
}
export interface Angebot extends AngebotDaten { id: string; zeit: string }

/** Baut die Vormerkung für die API. null, solange das Formular Fehler hat. */
export function alsAngebot(f: AngebotFormular, z: KonfigZustand, ergebnis: LeadErgebnis, link: string): AngebotDaten | null {
  if (Object.keys(pruefeAngebot(f)).length) return null;
  return {
    email: f.email.trim(), vorname: f.vorname.trim() || null, einwilligung: true,
    link: link.slice(0, GRENZEN.link), konfiguration: { ...z }, ergebnis,
  };
}

/** Kurzergebnis für die Liste auf /service/. */
export function kurzergebnis(a: Pick<Angebot, 'ergebnis'>): string {
  const e = a.ergebnis;
  if (!e.passt) return e.empfehlung;
  const geld = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
  const ersparnis = e.ersparnis_jahr >= 0 ? `${geld.format(e.ersparnis_jahr)} € Ersparnis pro Jahr` : `${geld.format(-e.ersparnis_jahr)} € Mehrkosten pro Jahr`;
  return `${ersparnis} · Autarkie ${e.autarkie_heute} % → ${e.autarkie_nachher} % · Hardware ${geld.format(e.hardware)} €`;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export type AngebotSendeErgebnis = { art: 'ok'; id: string } | { art: 'fehler'; meldung: string };

/** Schickt die Vormerkung ab. Fehler kommen als freundliche Meldung zurück, nie als Exception. */
export async function angebotSenden(daten: AngebotDaten): Promise<AngebotSendeErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/angebote`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(daten) });
    if (!res.ok) return { art: 'fehler', meldung: FEHLER_SENDEN };
    const { id } = (await res.json()) as { id?: unknown };
    return typeof id === 'string' && id ? { art: 'ok', id } : { art: 'fehler', meldung: FEHLER_SENDEN };
  } catch {
    return { art: 'fehler', meldung: FEHLER_SENDEN };
  }
}

export type AngeboteErgebnis = { art: 'ok'; angebote: Angebot[] } | { art: 'fehler' };

/** Lädt die Vormerkungen (neueste zuerst). Fehler kommen als {art:'fehler'} zurück, nie als Exception. */
export async function angeboteLaden(): Promise<AngeboteErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/angebote`, { cache: 'no-store' });
    if (!res.ok) return { art: 'fehler' };
    const { angebote } = (await res.json()) as { angebote?: unknown };
    return Array.isArray(angebote) ? { art: 'ok', angebote: angebote as Angebot[] } : { art: 'fehler' };
  } catch {
    return { art: 'fehler' };
  }
}
