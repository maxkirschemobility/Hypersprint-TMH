/**
 * „Angebot als PDF speichern“ im Home-Check (components/konfigurator/PdfSpeichern.tsx, Feedback 20261204T102401-abda9b):
 * Vorname, Nachname und E-Mail sind Pflicht, bevor das PDF heruntergeladen wird; Name und E-Mail stehen im PDF.
 * Im Prototyp wird nichts gesendet oder gespeichert.
 */
import { mailOk } from './konfigurator';

export const GRENZEN = { vorname: 60, nachname: 60, email: 120 } as const;

export interface PdfFormular { vorname: string; nachname: string; email: string }
export const LEERES_PDF_FORMULAR: PdfFormular = { vorname: '', nachname: '', email: '' };
export type PdfFeld = keyof PdfFormular;
export type PdfFehler = Partial<Record<PdfFeld, string>>;

function pflicht(wert: string, leer: string, grenze: number, name: string): string | undefined {
  const w = wert.trim();
  if (!w) return leer;
  if (w.length > grenze) return `Der ${name} darf höchstens ${grenze} Zeichen haben.`;
  return undefined;
}

/** Prüft das Formular. Leeres Objekt = alles in Ordnung. */
export function pruefePdf(f: PdfFormular): PdfFehler {
  const fehler: PdfFehler = {};
  const vorname = pflicht(f.vorname, 'Bitte trag deinen Vornamen ein.', GRENZEN.vorname, 'Vorname');
  if (vorname) fehler.vorname = vorname;
  const nachname = pflicht(f.nachname, 'Bitte trag deinen Nachnamen ein.', GRENZEN.nachname, 'Nachname');
  if (nachname) fehler.nachname = nachname;
  const mail = f.email.trim();
  if (!mail) fehler.email = 'Bitte trag deine E-Mail-Adresse ein.';
  else if (!mailOk(mail) || mail.length > GRENZEN.email) fehler.email = 'Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: name@beispiel.de';
  return fehler;
}

const zwei = (n: number) => String(n).padStart(2, '0');

/** Dateiname mit Datum, bewusst ohne Namen. */
export const pdfDateiname = (d: Date) => `eyond-Home-Check-${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}.pdf`;
