import { BEREICHE, nachAnmeldung, type ScreenId } from './partner';

/**
 * Logik der Onboarding-Tour im Installateur-Portal (/partner/): Schrittfolge, Ziel nach dem Ende, Lage der Karte.
 * Die Tour startet bei jeder Anmeldung neu; ob sie schon gesehen wurde, wird bewusst nicht gespeichert (jede Testperson soll sie sehen).
 */

/** Direktlink für die Moderation: /partner/#tour öffnet die Tour. */
export const TOUR_HASH = 'tour';

/**
 * Hervorgehoben wird die ganze Navigation, einzelne Bereiche darin oder das Nutzer-Menü oben rechts (`konto`).
 * Leer = keine Hervorhebung (Willkommen).
 */
export type TourZiel = 'navigation' | 'konto' | ScreenId;

export interface TourSchritt { id: string; titel: string; text: string; ziele: readonly TourZiel[] }

/** Öffnet der Hash die Tour? */
export function istTourHash(hash: string): boolean {
  return hash.replace(/^#/, '') === TOUR_HASH;
}

/** Index des nächsten Schritts, `null` nach dem letzten (dann ist die Tour zu Ende). */
export function naechsterSchritt(index: number, anzahl: number): number | null {
  return index + 1 < anzahl ? index + 1 : null;
}

/** Index des vorherigen Schritts, am Anfang bleibt es beim ersten. */
export function vorherigerSchritt(index: number): number {
  return Math.max(0, index - 1);
}

export function schrittAnzeige(index: number, anzahl: number): string {
  return `${index + 1} von ${anzahl}`;
}

/** Wohin es nach Ende oder „Überspringen“ geht: zum gemerkten Ziel (z. B. aus dem Direktlink), sonst zur Übersicht. */
export function zielNachTour(ziel: ScreenId): ScreenId {
  return nachAnmeldung(ziel);
}

/** CSS-Klasse am Navigationspunkt eines Bereichs, über die die Tour ihn findet. */
export function zielKlasse(id: ScreenId): string {
  return `pa-tour-${id}`;
}

/**
 * Selektor der Elemente, die ein Ziel hervorheben. Navigationsziele treffen die Seitenleiste und den Menü-Knopf:
 * sichtbar ist je nach Breite nur eines davon (die Tour nimmt nur sichtbare Elemente).
 */
export function zielSelektor(ziel: TourZiel): string {
  if (ziel === 'konto') return '.pa-konto__knopf';
  if (ziel === 'navigation') return '.pa-leiste, .pa-menueknopf';
  return `.pa-leiste .${zielKlasse(ziel)}, .pa-menueknopf`;
}

/** Namen der hervorgehobenen Bereiche, wenn die Seitenleiste nicht zu sehen ist (Tablet/Handy: Menü-Knopf). */
export function zielNamen(ziele: readonly TourZiel[]): string[] {
  return ziele.flatMap((z) => (z === 'navigation' || z === 'konto' ? [] : BEREICHE.filter((b) => b.id === z).map((b) => b.titel)));
}

/** Unter 720 px zeigt die Tour eine Karte unten ohne Hervorhebung (wie die Gerätetypen im Feedback). */
export function istSchmal(breite: number): boolean {
  return breite < 720;
}

export interface Rechteck { top: number; left: number; width: number; height: number }

/** Umschließendes Rechteck mehrerer Elemente (z. B. zwei Navigationspunkte), `null` ohne Elemente. */
export function vereinige(rechtecke: readonly Rechteck[]): Rechteck | null {
  if (!rechtecke.length) return null;
  const top = Math.min(...rechtecke.map((r) => r.top));
  const left = Math.min(...rechtecke.map((r) => r.left));
  const unten = Math.max(...rechtecke.map((r) => r.top + r.height));
  const rechts = Math.max(...rechtecke.map((r) => r.left + r.width));
  return { top, left, width: rechts - left, height: unten - top };
}

/** Abstand zum Rand der Ansicht; unten bleibt Platz für die Feedback-Knöpfe in der Ecke. */
export const RAND = 16;
export const RAND_UNTEN = 96;

/**
 * Lage der Karte (fixed, in px): unter dem hervorgehobenen Bereich, wenn dort Platz ist, sonst darüber;
 * ohne Bereich mittig. Immer innerhalb der Ansicht und über den Feedback-Knöpfen.
 */
export function kartenLage(ziel: Rechteck | null, ansicht: { breite: number; hoehe: number }, karte: { breite: number; hoehe: number }, abstand = 14) {
  const maxLeft = Math.max(RAND, ansicht.breite - karte.breite - RAND);
  const maxTop = Math.max(RAND, ansicht.hoehe - karte.hoehe - RAND_UNTEN);
  const klemme = (wert: number, min: number, max: number) => Math.min(Math.max(wert, min), max);
  if (!ziel) {
    return { top: klemme((ansicht.hoehe - karte.hoehe) / 2, RAND, maxTop), left: klemme((ansicht.breite - karte.breite) / 2, RAND, maxLeft) };
  }
  const darunter = ziel.top + ziel.height + abstand;
  const darueber = ziel.top - abstand - karte.hoehe;
  const top = darunter <= maxTop || darueber < RAND ? darunter : darueber;
  return { top: klemme(top, RAND, maxTop), left: klemme(ziel.left, RAND, maxLeft) };
}
