/** Feedback-Modus: reine Logik (Validierung, Payload, Anzeige). Die Grenzen spiegeln apps/api/app/main.py. */

/** Das Board lädt alle 20 Sekunden nach, damit neue Karten ohne Neuladen erscheinen. */
export const NACHLADEN_MS = 20_000;
/** Name der Moderation im Feedback-Modus (localStorage); bleibt beim Zurücksetzen der Testdaten erhalten. */
export const FEEDBACK_NAME_KEY = 'hs-feedback-name';
export const MAX_NAME = 60;
export const MAX_COMMENT = 2000;
/** Obergrenze des Data-URL-Strings; die API erlaubt 1,5 MB JPEG (Base64 ist ~4/3 größer), wir bleiben darunter. */
export const MAX_SCREENSHOT_CHARS = 1_800_000;

/** Knopf „Übersicht“ (zum Test-Hub) im schwebenden Widget: überall außer auf dem Test-Hub selbst. */
export function uebersichtKnopfSichtbar(pfad: string): boolean {
  return pfad !== '/';
}

/** Im Installateur-Portal öffnet „Übersicht“ einen neuen Tab: Anmeldung und Leads leben nur im Seitenzustand. */
export function uebersichtNeuerTab(pfad: string): boolean {
  return /^\/partner(\/|$)/.test(pfad);
}

export type FeedbackStatus = 'new' | 'prio' | 'progress' | 'done' | 'rejected';

export const COLUMNS: { id: FeedbackStatus; label: string }[] = [
  { id: 'new', label: 'Angelegt' },
  { id: 'prio', label: 'Prio' },
  { id: 'progress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
  { id: 'rejected', label: 'Abgelehnt' },
];

export interface FeedbackItem {
  id: string;
  name: string;
  comment: string;
  page: string;
  created_at: string;
  status: FeedbackStatus;
  /** Kleiner = weiter oben in der Spalte. */
  position: number;
  /** Fehlt bzw. leer bei Einträgen von vor der Heatmap. */
  markierungen?: Markierung[];
  ansicht?: Ansicht;
  scroll_y?: number;
}

export interface FeedbackInput {
  name: string;
  comment: string;
  page: string;
  screenshot: string;
  markierungen?: Markierung[];
  ansicht?: Ansicht;
  scroll_y?: number;
}

/** Fehlertext (Deutsch, Du) oder null, wenn die Eingabe passt. */
export function validateFeedback(i: { name: string; comment: string }): string | null {
  if (!i.comment.trim()) return 'Schreib kurz dazu, was dir aufgefallen ist.';
  if (i.comment.trim().length > MAX_COMMENT) return `Der Kommentar ist zu lang (max. ${MAX_COMMENT} Zeichen).`;
  if (!i.name.trim()) return 'Bitte gib deinen Namen an.';
  if (i.name.trim().length > MAX_NAME) return `Der Name ist zu lang (max. ${MAX_NAME} Zeichen).`;
  return null;
}

export function buildPayload(i: FeedbackInput): FeedbackInput {
  const base = { name: i.name.trim(), comment: i.comment.trim(), page: i.page || '/', screenshot: i.screenshot };
  if (!i.ansicht) return base;
  return { ...base, markierungen: i.markierungen ?? [], ansicht: i.ansicht, ...(i.scroll_y !== undefined ? { scroll_y: Math.max(0, Math.round(i.scroll_y)) } : {}) };
}

/** Wählt die höchste Qualität, bei der der Screenshot unter dem Limit bleibt. */
export function fitJpeg(toDataUrl: (quality: number) => string, qualities = [0.85, 0.7, 0.55, 0.4]): string | null {
  for (const q of qualities) {
    const url = toDataUrl(q);
    if (url.length <= MAX_SCREENSHOT_CHARS) return url;
  }
  return null;
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Berlin' });
}

export function byColumn(items: FeedbackItem[]): Record<FeedbackStatus, FeedbackItem[]> {
  const cols: Record<FeedbackStatus, FeedbackItem[]> = { new: [], prio: [], progress: [], done: [], rejected: [] };
  for (const i of [...items].sort((a, b) => a.position - b.position)) cols[i.status].push(i);
  return cols;
}

/** Position für einen Eintrag, der an Stelle `index` in eine Spalte (ohne den Eintrag selbst) kommt. */
export function positionAt(column: FeedbackItem[], index: number): number {
  if (column.length === 0) return 0;
  if (index <= 0) return column[0].position - 1;
  if (index >= column.length) return column[column.length - 1].position + 1;
  return (column[index - 1].position + column[index].position) / 2;
}

/** Verschiebt lokal (für die optimistische Anzeige) und liefert die neue Position für die API. */
export function moveItem(items: FeedbackItem[], id: string, status: FeedbackStatus, index: number): { items: FeedbackItem[]; position: number } {
  const target = byColumn(items.filter((i) => i.id !== id))[status];
  const position = positionAt(target, index);
  return { position, items: items.map((i) => (i.id === id ? { ...i, status, position } : i)) };
}

/** Stiftfarben im Feedback-Modus: Rot für Probleme, Grün für Gefälliges. */
export const STIFTE = {
  rot: { farbe: '#e5002b', label: 'Rot', hinweis: 'stört' },
  gruen: { farbe: '#00a651', label: 'Grün', hinweis: 'gefällt' },
} as const;
export type Stift = keyof typeof STIFTE;

/** Grenzen für Markierungsdaten, gespiegelt aus apps/api/app/main.py (MAX_LINIEN, MAX_PUNKTE). */
export const MAX_LINIEN = 30;
export const MAX_PUNKTE = 200;
/** Mindestabstand zwischen zwei gespeicherten Punkten, relativ zur Screenshot-Breite/-Höhe. */
export const MIN_ABSTAND = 0.004;

/** Eine Linie als Daten: x/y normiert auf 0..1 relativ zum Screenshot. */
export interface Markierung {
  stift: Stift;
  punkte: [number, number][];
}
/** Viewport beim Screenshot (CSS-Pixel). */
export interface Ansicht {
  breite: number;
  hoehe: number;
}

const runde = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 1000) / 1000;

function duenneLinie(punkte: { x: number; y: number }[], breite: number, hoehe: number): [number, number][] {
  const norm = punkte.map((p): [number, number] => [runde(p.x / breite), runde(p.y / hoehe)]);
  const behalten: [number, number][] = [];
  for (const p of norm) {
    const last = behalten[behalten.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= MIN_ABSTAND) behalten.push(p);
  }
  const ende = norm[norm.length - 1];
  const last = behalten[behalten.length - 1];
  if (ende && last && (ende[0] !== last[0] || ende[1] !== last[1])) behalten.push(ende);
  if (behalten.length <= MAX_PUNKTE) return behalten;
  return Array.from({ length: MAX_PUNKTE }, (_, i) => behalten[Math.round((i * (behalten.length - 1)) / (MAX_PUNKTE - 1))]);
}

/**
 * Linien aus Canvas-Pixeln → kompakte Daten für die API: normiert auf 0..1, 3 Nachkommastellen,
 * Mindestabstand, höchstens MAX_PUNKTE je Linie und MAX_LINIEN Linien (die ersten zählen).
 */
export function duenneMarkierungen(
  linien: { stift: Stift; punkte: { x: number; y: number }[] }[], breite: number, hoehe: number,
): Markierung[] {
  if (breite <= 0 || hoehe <= 0) return [];
  return linien
    .filter((l) => l.punkte.length > 0)
    .slice(0, MAX_LINIEN)
    .map((l) => ({ stift: l.stift, punkte: duenneLinie(l.punkte, breite, hoehe) }));
}

/** Feedback als Text zum Kopieren: Seite, Zeit, Name, darunter der Kommentar. */
export function alsText(item: Pick<FeedbackItem, 'page' | 'created_at' | 'name' | 'comment'>): string {
  return `${item.page} · ${formatTime(item.created_at)} · ${item.name}\n${item.comment.trim()}`;
}

/** Dateiname für den heruntergeladenen Screenshot, z. B. feedback-zeitraffer-20261203T101500-ab12cd.jpg */
export function bildName(item: Pick<FeedbackItem, 'id' | 'page'>): string {
  const seite = item.page.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'start';
  return `feedback-${seite}-${item.id}.jpg`;
}
