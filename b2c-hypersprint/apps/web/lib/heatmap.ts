/** Heatmap aus dem Feedback: Kennzahlen und Gruppierung nach Seite und Gerätetyp (reine Logik). */
import type { Ansicht, FeedbackItem, Markierung } from './feedback';

/** Unter dieser Viewport-Breite gilt ein Screenshot als Handy (schmal). */
export const GRENZE_SCHMAL = 720;

export type Geraet = 'schmal' | 'breit';
export const GERAETE: Record<Geraet, string> = { schmal: 'Handy (schmal)', breit: 'Desktop (breit)' };

export interface Kennzahlen {
  feedbacks: number;
  personen: string[];
  rot: number;
  gruen: number;
}

export interface HeatmapGruppe {
  geraet: Geraet;
  /** Id des neuesten Feedbacks dieser Gruppe: sein Screenshot ist der Hintergrund. */
  hintergrund: string;
  markierungen: Markierung[];
  /** Neueste zuerst. */
  feedbacks: FeedbackItem[];
}

export interface SeitenGruppe {
  page: string;
  rot: number;
  gruen: number;
  /** Alle Feedbacks der Seite, neueste zuerst (auch alte ohne Markierungsdaten). */
  feedbacks: FeedbackItem[];
  /** Je Gerätetyp eine Heatmap, nur wenn es Feedbacks mit Ansicht gibt; schmal vor breit. */
  heatmaps: HeatmapGruppe[];
}

export function geraetVon(ansicht: Ansicht | undefined): Geraet | null {
  if (!ansicht) return null;
  return ansicht.breite < GRENZE_SCHMAL ? 'schmal' : 'breit';
}

/** '/partner' und '/partner/' sind dieselbe Seite. */
export function seitenSchluessel(page: string): string {
  const p = page.trim() || '/';
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
}

function zaehle(markierungen: Markierung[]): { rot: number; gruen: number } {
  let rot = 0, gruen = 0;
  for (const m of markierungen) {
    if (m.stift === 'rot') rot++;
    else gruen++;
  }
  return { rot, gruen };
}

const neuesteZuerst = (a: FeedbackItem, b: FeedbackItem) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id);

export function kennzahlen(items: FeedbackItem[]): Kennzahlen {
  const personen = new Map<string, string>();
  for (const i of items) {
    const n = i.name.trim();
    if (n && !personen.has(n.toLowerCase())) personen.set(n.toLowerCase(), n);
  }
  const { rot, gruen } = zaehle(items.flatMap((i) => i.markierungen ?? []));
  return { feedbacks: items.length, personen: [...personen.values()].sort((a, b) => a.localeCompare(b, 'de')), rot, gruen };
}

function heatmapsVon(feedbacks: FeedbackItem[]): HeatmapGruppe[] {
  const gruppen: HeatmapGruppe[] = [];
  for (const geraet of ['schmal', 'breit'] as Geraet[]) {
    const fs = feedbacks.filter((f) => geraetVon(f.ansicht) === geraet);
    if (fs.length === 0) continue;
    gruppen.push({ geraet, hintergrund: fs[0].id, markierungen: fs.flatMap((f) => f.markierungen ?? []), feedbacks: fs });
  }
  return gruppen;
}

/** Seiten mit ihren Heatmaps, meiste Markierungen zuerst (dann meiste Feedbacks, dann Pfad). */
export function seitenGruppen(items: FeedbackItem[]): SeitenGruppe[] {
  const proSeite = new Map<string, FeedbackItem[]>();
  for (const i of items) {
    const k = seitenSchluessel(i.page);
    proSeite.set(k, [...(proSeite.get(k) ?? []), i]);
  }
  return [...proSeite.entries()]
    .map(([page, fs]) => {
      const feedbacks = [...fs].sort(neuesteZuerst);
      return { page, ...zaehle(feedbacks.flatMap((f) => f.markierungen ?? [])), feedbacks, heatmaps: heatmapsVon(feedbacks) };
    })
    .sort((a, b) => b.rot + b.gruen - (a.rot + a.gruen) || b.feedbacks.length - a.feedbacks.length || a.page.localeCompare(b.page));
}

/** SVG-Polyline-Punkte im Einheitsquadrat; ein Einzelpunkt wird minimal verlängert, damit er sichtbar ist. */
export function polylinePunkte(punkte: [number, number][]): string {
  const ps = punkte.length === 1 ? [punkte[0], [punkte[0][0] + 0.001, punkte[0][1]] as [number, number]] : punkte;
  return ps.map(([x, y]) => `${x},${y}`).join(' ');
}
