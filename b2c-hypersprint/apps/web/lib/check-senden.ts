/**
 * „An meinen Installateur senden“ im Endkunden-Konfigurator (components/konfigurator/CheckSenden.tsx): Betrieb und E-Mail
 * des Installateurs plus Name und E-Mail der Kund:in, damit der Installateur weiß, von wem der Check kommt.
 * Im Prototyp wird nichts gesendet oder gespeichert.
 */
import { mailOk } from './konfigurator';

export const GRENZEN = { firma: 120, instEmail: 120, name: 120, email: 120 } as const;

export interface SendenFormular { firma: string; instEmail: string; name: string; email: string }
export const LEERES_SENDEN_FORMULAR: SendenFormular = { firma: '', instEmail: '', name: '', email: '' };
export type SendenFeld = keyof SendenFormular;
export type SendenFehler = Partial<Record<SendenFeld, string>>;

const MAIL_FORMAT = 'Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: name@beispiel.de';

function pruefeMail(wert: string, leer: string): string | undefined {
  const mail = wert.trim();
  if (!mail) return leer;
  if (!mailOk(mail) || mail.length > GRENZEN.email) return MAIL_FORMAT;
  return undefined;
}

/** Prüft das Formular. Leeres Objekt = alles in Ordnung. Der Betrieb bleibt optional. */
export function pruefeSenden(f: SendenFormular): SendenFehler {
  const fehler: SendenFehler = {};
  if (f.firma.trim().length > GRENZEN.firma) fehler.firma = `Der Betrieb darf höchstens ${GRENZEN.firma} Zeichen haben.`;
  const inst = pruefeMail(f.instEmail, 'Bitte trag die E-Mail-Adresse deines Installateurs ein.');
  if (inst) fehler.instEmail = inst;
  const name = f.name.trim();
  if (!name) fehler.name = 'Bitte trag deinen Namen ein.';
  else if (name.length > GRENZEN.name) fehler.name = `Der Name darf höchstens ${GRENZEN.name} Zeichen haben.`;
  const eigene = pruefeMail(f.email, 'Bitte trag deine E-Mail-Adresse ein.');
  if (eigene) fehler.email = eigene;
  return fehler;
}

/** Vorname für die Begrüßung auf dem Abschlussbildschirm: erstes Wort des Namens. */
export const vornameAus = (name: string) => name.trim().split(/\s+/)[0] ?? '';
