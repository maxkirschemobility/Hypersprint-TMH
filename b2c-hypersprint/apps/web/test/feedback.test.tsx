import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import FeedbackListe from '../components/FeedbackListe';
import FeedbackMode from '../components/feedback/FeedbackMode';
import {
  MAX_SCREENSHOT_CHARS, STIFTE, buildPayload, byColumn, fitJpeg, formatTime, moveItem, positionAt, validateFeedback, type FeedbackItem, type FeedbackStatus,
} from '../lib/feedback';

vi.mock('next/navigation', () => ({ usePathname: () => '/partner/' }));

const item = (id: string, status: FeedbackStatus, position = 0): FeedbackItem => ({
  id, name: 'Käthe', comment: 'x', page: '/partner/', created_at: '2026-11-30T10:00:00+00:00', status, position,
});

describe('validateFeedback', () => {
  it('verlangt Kommentar und Name', () => {
    expect(validateFeedback({ name: 'Käthe', comment: ' ' })).toMatch(/dazu/);
    expect(validateFeedback({ name: '  ', comment: 'Hallo' })).toMatch(/Namen/);
    expect(validateFeedback({ name: 'Käthe', comment: 'Hallo' })).toBeNull();
  });
  it('kennt die Längenlimits der API', () => {
    expect(validateFeedback({ name: 'x'.repeat(61), comment: 'a' })).toMatch(/Name/);
    expect(validateFeedback({ name: 'a', comment: 'x'.repeat(2001) })).toMatch(/Kommentar/);
  });
});

describe('buildPayload', () => {
  it('trimmt Text und ersetzt leere Seite durch /', () => {
    expect(buildPayload({ name: ' A ', comment: ' B ', page: '', screenshot: 's' })).toEqual({ name: 'A', comment: 'B', page: '/', screenshot: 's' });
  });
});

describe('fitJpeg', () => {
  it('nimmt die höchste Qualität unter dem Limit', () => {
    const calls: number[] = [];
    const url = fitJpeg((q) => { calls.push(q); return q > 0.7 ? 'x'.repeat(MAX_SCREENSHOT_CHARS + 1) : 'ok'; });
    expect(url).toBe('ok');
    expect(calls).toEqual([0.85, 0.7]);
  });
  it('gibt null zurück, wenn nichts passt', () => {
    expect(fitJpeg(() => 'x'.repeat(MAX_SCREENSHOT_CHARS + 1))).toBeNull();
  });
});

describe('Board-Logik', () => {
  const all = [item('a', 'new', 2), item('b', 'prio', 5), item('c', 'prio', 1), item('d', 'done', 0)];

  it('sortiert Spalten nach Position', () => {
    const cols = byColumn(all);
    expect(cols.prio.map((i) => i.id)).toEqual(['c', 'b']);
    expect(cols.new.map((i) => i.id)).toEqual(['a']);
    expect(cols.progress).toEqual([]);
    expect(cols.rejected).toEqual([]);
  });

  it('berechnet Positionen oben, unten, dazwischen und in leerer Spalte', () => {
    const col = [item('x', 'prio', 1), item('y', 'prio', 3)];
    expect(positionAt(col, 0)).toBe(0);
    expect(positionAt(col, 1)).toBe(2);
    expect(positionAt(col, 2)).toBe(4);
    expect(positionAt([], 0)).toBe(0);
  });

  it('verschiebt in andere Spalte an eine Stelle', () => {
    const { items, position } = moveItem(all, 'a', 'prio', 1);
    expect(position).toBe(3);
    expect(byColumn(items).prio.map((i) => i.id)).toEqual(['c', 'a', 'b']);
    expect(byColumn(items).new).toEqual([]);
  });

  it('sortiert innerhalb der Spalte um, ohne sich selbst als Nachbar zu nehmen', () => {
    const { items } = moveItem(all, 'b', 'prio', 0);
    expect(byColumn(items).prio.map((i) => i.id)).toEqual(['b', 'c']);
  });
});

describe('Abgelehnt', () => {
  it('lässt sich aus Angelegt in die Spalte Abgelehnt verschieben', () => {
    const { items } = moveItem([item('a', 'new', 1)], 'a', 'rejected', 0);
    expect(byColumn(items).rejected.map((i) => i.id)).toEqual(['a']);
    expect(byColumn(items).new).toEqual([]);
  });
});

describe('Zeit', () => {
  it('formatiert in Berliner Zeit', () => {
    expect(formatTime('2026-11-30T10:00:00+00:00')).toMatch(/30\.11\.2026.*11:00/);
    expect(formatTime('kaputt')).toBe('kaputt');
  });
});

describe('Stifte', () => {
  it('Rot für Probleme, Grün für Gefälliges, mit unterschiedlichen Farben', () => {
    expect(Object.keys(STIFTE)).toEqual(['rot', 'gruen']);
    expect(STIFTE.rot.farbe).not.toBe(STIFTE.gruen.farbe);
    expect(STIFTE.gruen.hinweis).toBe('gefällt');
  });
});

describe('Render-Smoke', () => {
  it('Button erscheint auf normalen Seiten', () => {
    expect(renderToString(<FeedbackMode />)).toContain('Feedback geben');
  });
  it('Liste zeigt zunächst den Ladezustand', () => {
    expect(renderToString(<FeedbackListe />)).toContain('Lade Feedback');
  });
});

describe('Ecke unten rechts', () => {
  it('rendert „Feedback geben“ im gemeinsamen Eckcontainer', async () => {
    const { default: FeedbackWerkzeug } = await import('../components/feedback/FeedbackWerkzeug');
    const html = renderToString(<FeedbackWerkzeug />);
    expect(html).toContain('fb__ecke');
    expect(html).toContain('Feedback geben');
  });
});

describe('Feedback-Board: kopieren und herunterladen', () => {
  it('alsText und bildName', async () => {
    const { alsText, bildName } = await import('../lib/feedback');
    const i = { id: '20261203T101500-ab12cd', page: '/eyond-home/', created_at: '2026-12-03T10:15:00+00:00', name: 'E1 Käthe', comment: ' Preis unklar ' };
    expect(alsText(i).split('\n')[1]).toBe('Preis unklar');
    expect(alsText(i)).toContain('/eyond-home/');
    expect(alsText(i)).toContain('E1 Käthe');
    expect(bildName(i)).toBe('feedback-eyond-home-20261203T101500-ab12cd.jpg');
    expect(bildName({ id: 'x', page: '/' })).toBe('feedback-start-x.jpg');
  });
});

describe('Feedback-Board: automatisches Nachladen', () => {
  it('lädt alle 20 Sekunden nach, pausiert beim Ziehen und im Hintergrund', async () => {
    const { NACHLADEN_MS } = await import('../lib/feedback');
    expect(NACHLADEN_MS).toBe(20_000);
    const src = (await import('node:fs')).readFileSync(new URL('../components/FeedbackListe.tsx', import.meta.url), 'utf8');
    expect(src).toContain('setInterval');
    expect(src).toContain("document.visibilityState === 'visible'");
    expect(src).toContain('ziehtRef.current');
  });
});
