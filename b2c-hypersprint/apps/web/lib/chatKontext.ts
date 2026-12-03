/**
 * Kontext für „Frag den Energy Manager“ auf /eyond-home/: Der Konfigurator meldet im Ergebnis seinen
 * Fokus-Text (`chatFokus`), der schwebende Chat liest ihn beim Senden. Kleiner Store statt React-Context,
 * weil Konfigurator und Chat in getrennten Teilen der Seite sitzen.
 */
type Hoerer = () => void;

let aktuell: string | null = null;
const hoerer = new Set<Hoerer>();

export function setzeChatFokus(fokus: string | null): void {
  if (fokus === aktuell) return;
  aktuell = fokus;
  hoerer.forEach((h) => h());
}

export const leseChatFokus = (): string | null => aktuell;

export function abonniereChatFokus(h: Hoerer): () => void {
  hoerer.add(h);
  return () => { hoerer.delete(h); };
}

/** Passport an die API: mit Konfigurator-Ergebnis als Fokus, sonst nur die Quelle. */
export function chatPassport(fokus: string | null): { quelle: string; fokus?: string } {
  return fokus ? { quelle: 'konfigurator', fokus } : { quelle: 'eyond-home' };
}
