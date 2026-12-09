/**
 * Kontext für „Frag den Energy Manager“ auf /eyond-home/: Der Konfigurator meldet im Ergebnis seinen
 * Fokus-Text (`chatFokus`), der schwebende Chat liest ihn beim Senden. Kleiner Store statt React-Context,
 * weil Konfigurator und Chat in getrennten Teilen der Seite sitzen.
 */
/**
 * Schalter für „Frag den Energy Manager“ (schwebender Knopf auf den Endkunden-Seiten, Komponenten in components/chat/).
 * Für den Nutzertest aus (Feedback 20261203T160550-db98ae); auf `true` setzen, um den Chat wieder zu zeigen.
 */
export const CHAT_AKTIV: boolean = false;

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
