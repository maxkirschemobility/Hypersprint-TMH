/**
 * Prüfung der Zusatzfragen bei „Partner werden“ (/partner/#einladung): Installationen im letzten Jahr, je Gewerk eine Zahl.
 * Beide Felder sind freiwillig. Erlaubt ist eine ganze Zahl von 0 bis `INSTALLATIONEN_MAX` (darüber ist es eher ein Tippfehler).
 */
export const INSTALLATIONEN_MAX = 5000;

export type AnzahlPruefung = { ok: true; wert: number | null } | { ok: false; fehler: string };

/** Leer heißt „keine Angabe“ und ist in Ordnung. Leerzeichen außen werden ignoriert. */
export function pruefeAnzahl(eingabe: string): AnzahlPruefung {
  const text = eingabe.trim();
  if (text === '') return { ok: true, wert: null };
  if (!/^\d+$/.test(text)) return { ok: false, fehler: 'Bitte eine ganze Zahl ab 0 eingeben.' };
  const wert = Number(text);
  if (wert > INSTALLATIONEN_MAX) return { ok: false, fehler: `Bitte höchstens ${INSTALLATIONEN_MAX.toLocaleString('de-DE')} eingeben.` };
  return { ok: true, wert };
}

/**
 * Gewerbeschein bei „Partner werden“: Pflicht, weil die Freischaltung daran hängt, mit dem Ausweg „Reiche ich später nach“.
 * Eine Datei, PDF, JPG oder PNG, höchstens `GEWERBESCHEIN_MAX_BYTES`. Im Prototyp wird die Datei nicht hochgeladen, die Seite merkt sich nur Name und Größe.
 */
export const GEWERBESCHEIN_MAX_BYTES = 10 * 1024 * 1024;
export const GEWERBESCHEIN_ACCEPT = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';
const GEWERBESCHEIN_MIME = ['application/pdf', 'image/jpeg', 'image/png'];
const GEWERBESCHEIN_ENDUNG = /\.(pdf|jpe?g|png)$/i;

export interface GewerbescheinDatei { name: string; groesse: number }
export type DateiPruefung = { ok: true; datei: GewerbescheinDatei } | { ok: false; fehler: string };

/** Typ über MIME-Typ oder Dateiendung (manche Browser liefern keinen Typ), dann die Größe. */
export function pruefeGewerbeschein(datei: { name: string; size: number; type?: string }): DateiPruefung {
  const typOk = GEWERBESCHEIN_MIME.includes(datei.type ?? '') || GEWERBESCHEIN_ENDUNG.test(datei.name);
  if (!typOk) return { ok: false, fehler: 'Bitte eine PDF-, JPG- oder PNG-Datei wählen.' };
  if (datei.size > GEWERBESCHEIN_MAX_BYTES) return { ok: false, fehler: `„${datei.name}“ ist größer als 10 MB.` };
  return { ok: true, datei: { name: datei.name, groesse: datei.size } };
}

export type GewerbescheinStand = 'vorhanden' | 'spaeter' | 'fehlt';

/** Eine gewählte Datei geht vor; ohne Datei zählt der Haken „Reiche ich später nach“. */
export function gewerbescheinStand(datei: GewerbescheinDatei | null, spaeter: boolean): GewerbescheinStand {
  if (datei) return 'vorhanden';
  return spaeter ? 'spaeter' : 'fehlt';
}

/** Fehlermeldung am Feld nach einem Absendeversuch, `null` = darf abgeschickt werden. */
export function gewerbescheinFehler(stand: GewerbescheinStand): string | null {
  return stand === 'fehlt' ? 'Bitte lade deinen Gewerbeschein hoch oder wähle „Reiche ich später nach“.' : null;
}
