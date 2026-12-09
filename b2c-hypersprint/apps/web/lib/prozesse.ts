import { PROZESS_SCREENS, type ProzessId, type ScreenId } from './partner';

/**
 * Logik von „So läuft’s“ im Installateur-Portal: welche Ansicht ein Prozess ist, Reihenfolge und Blättern zwischen den Prozessen.
 * Jeder Prozess hat einen eigenen Hash (z. B. /partner/#prozess-lead), damit die Moderation direkt hinspringen kann.
 */

/** Ist die Ansicht ein einzelner Prozess? */
export function istProzess(id: ScreenId): id is ProzessId {
  return (PROZESS_SCREENS as readonly ScreenId[]).includes(id);
}

/** Vorheriger und nächster Prozess in der Reihenfolge der Übersicht (am Rand `null`). */
export function nachbarn(id: ProzessId): { zurueck: ProzessId | null; weiter: ProzessId | null } {
  const i = PROZESS_SCREENS.indexOf(id);
  return { zurueck: i > 0 ? PROZESS_SCREENS[i - 1] : null, weiter: i < PROZESS_SCREENS.length - 1 ? PROZESS_SCREENS[i + 1] : null };
}

/** Wer einen Schritt macht. */
export type Akteur = 'du' | 'kunde' | 'eyond';
export const AKTEUR_LABEL: Readonly<Record<Akteur, string>> = { du: 'Du', kunde: 'Kunde', eyond: 'eyond' };

/** Ziel eines Knopfs im Schritt: eine Ansicht des Portals (Hash) oder eine Seite außerhalb. */
export type SchrittZiel = { label: string; screen: ScreenId } | { label: string; href: string; extern?: boolean };

/** Link eines Ziels: Portal-Ansichten als Hash, sonst die Adresse wie angegeben. */
export function zielHref(ziel: SchrittZiel): string {
  return 'screen' in ziel ? `#${ziel.screen}` : ziel.href;
}
