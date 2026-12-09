/**
 * Abschlussbildschirm des Endkunden-Konfigurators: Nach „Installateur finden“ (Lead gesendet) oder „An meinen Installateur
 * senden“ zeigt der Konfigurator statt des Ergebnisses eine letzte Seite (components/konfigurator/Abschluss.tsx).
 */
export type AbschlussArt = 'find' | 'send';

export interface Abschluss {
  art: AbschlussArt;
  /** Vorname aus dem Lead-Formular bzw. aus „Dein Name“ bei „An meinen Installateur senden“. */
  vorname: string;
  /** E-Mail-Adresse der Kund:in aus „An meinen Installateur senden“; leer bei „Installateur finden“. */
  email: string;
}

/** Stand nach erfolgreichem Absenden: Der Konfigurator zeigt damit den Abschluss statt des Ergebnisses. */
export const abschlussNach = (art: AbschlussArt, vorname = '', email = ''): Abschluss => ({ art, vorname: vorname.trim(), email: email.trim() });
