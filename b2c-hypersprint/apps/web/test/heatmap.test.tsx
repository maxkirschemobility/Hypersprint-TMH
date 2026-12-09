import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FeedbackHeatmap from '../components/feedback/FeedbackHeatmap';
import HeatmapSeite from '../components/feedback/HeatmapSeite';
import { MAX_LINIEN, MAX_PUNKTE, buildPayload, duenneMarkierungen, type FeedbackItem, type Markierung } from '../lib/feedback';
import { geraetVon, kennzahlen, polylinePunkte, seitenGruppen, seitenSchluessel } from '../lib/heatmap';

const fb = (id: string, over: Partial<FeedbackItem> = {}): FeedbackItem => ({
  id, name: 'Käthe', comment: `Kommentar ${id}`, page: '/partner/', created_at: `2026-12-04T10:00:0${id.length}+00:00`, status: 'new', position: 0, ...over,
});
const rot: Markierung = { stift: 'rot', punkte: [[0.1, 0.1], [0.2, 0.2]] };
const gruen: Markierung = { stift: 'gruen', punkte: [[0.5, 0.5]] };

describe('duenneMarkierungen', () => {
  it('normiert auf 0..1 mit 3 Nachkommastellen und begrenzt auf den Rand', () => {
    const [m] = duenneMarkierungen([{ stift: 'rot', punkte: [{ x: 0, y: 0 }, { x: 123.4567, y: 50 }, { x: 1200, y: -5 }] }], 1000, 500);
    expect(m).toEqual({ stift: 'rot', punkte: [[0, 0], [0.123, 0.1], [1, 0]] });
  });

  it('lässt Punkte unter dem Mindestabstand weg, behält aber den Endpunkt', () => {
    const punkte = Array.from({ length: 11 }, (_, i) => ({ x: i, y: 0 })); // je 0,001 auseinander
    const [m] = duenneMarkierungen([{ stift: 'gruen', punkte }], 1000, 1000);
    expect(m.punkte[0]).toEqual([0, 0]);
    expect(m.punkte[m.punkte.length - 1]).toEqual([0.01, 0]);
    expect(m.punkte.length).toBeLessThan(5);
  });

  it('begrenzt Punkte je Linie und Anzahl Linien wie die API', () => {
    const lang = Array.from({ length: 1000 }, (_, i) => ({ x: i, y: (i % 2) * 500 }));
    const linien = Array.from({ length: 40 }, () => ({ stift: 'rot' as const, punkte: lang }));
    const ms = duenneMarkierungen(linien, 1000, 1000);
    expect(ms).toHaveLength(MAX_LINIEN);
    expect(ms[0].punkte).toHaveLength(MAX_PUNKTE);
    expect(ms[0].punkte[MAX_PUNKTE - 1]).toEqual([0.999, 0.5]);
    expect(JSON.stringify(ms).length).toBeLessThan(150_000);
  });

  it('ignoriert leere Linien und ungültige Größen', () => {
    expect(duenneMarkierungen([{ stift: 'rot', punkte: [] }], 100, 100)).toEqual([]);
    expect(duenneMarkierungen([{ stift: 'rot', punkte: [{ x: 1, y: 1 }] }], 0, 100)).toEqual([]);
  });
});

describe('buildPayload mit Markierungen', () => {
  it('hängt Markierungen, Ansicht und Scrollposition an', () => {
    const p = buildPayload({ name: 'A', comment: 'B', page: '/x/', screenshot: 's', markierungen: [rot], ansicht: { breite: 390, hoehe: 844 }, scroll_y: 120.6 });
    expect(p).toEqual({ name: 'A', comment: 'B', page: '/x/', screenshot: 's', markierungen: [rot], ansicht: { breite: 390, hoehe: 844 }, scroll_y: 121 });
  });
});

describe('Heatmap-Gruppierung', () => {
  it('trennt schmal (< 720 px) und breit', () => {
    expect(geraetVon({ breite: 719, hoehe: 800 })).toBe('schmal');
    expect(geraetVon({ breite: 720, hoehe: 800 })).toBe('breit');
    expect(geraetVon(undefined)).toBeNull();
  });

  it('behandelt Pfade mit und ohne Schrägstrich gleich', () => {
    expect(seitenSchluessel('/partner/')).toBe('/partner');
    expect(seitenSchluessel('/')).toBe('/');
  });

  it('zählt Feedbacks, Personen (ohne Doppelte) und Linien je Farbe', () => {
    const k = kennzahlen([fb('a', { markierungen: [rot, rot, gruen] }), fb('bb', { name: 'käthe ' }), fb('ccc', { name: 'Ali', markierungen: [gruen] })]);
    expect(k).toEqual({ feedbacks: 3, personen: ['Ali', 'Käthe'], rot: 2, gruen: 2 });
  });

  it('gruppiert nach Seite und Gerät, meiste Markierungen zuerst, neuester Screenshot als Hintergrund', () => {
    const items = [
      fb('a', { page: '/partner/', ansicht: { breite: 1440, hoehe: 900 }, markierungen: [rot] }),
      fb('bb', { page: '/partner', ansicht: { breite: 1280, hoehe: 800 }, markierungen: [gruen] }),
      fb('ccc', { page: '/partner/', ansicht: { breite: 390, hoehe: 844 }, markierungen: [rot] }),
      fb('dddd', { page: '/partner/' }), // alt, ohne Daten
      fb('eeeee', { page: '/service/', ansicht: { breite: 390, hoehe: 844 }, markierungen: [] }),
    ];
    const [partner, service] = seitenGruppen(items);
    expect(partner.page).toBe('/partner');
    expect([partner.rot, partner.gruen]).toEqual([2, 1]);
    expect(partner.feedbacks.map((f) => f.id)).toEqual(['dddd', 'ccc', 'bb', 'a']);
    expect(partner.heatmaps.map((h) => h.geraet)).toEqual(['schmal', 'breit']);
    const breit = partner.heatmaps[1];
    expect(breit.hintergrund).toBe('bb');
    expect(breit.markierungen).toEqual([gruen, rot]);
    expect(breit.feedbacks.map((f) => f.id)).toEqual(['bb', 'a']);
    expect(service.heatmaps).toHaveLength(1);
  });

  it('Seiten nur mit alten Einträgen haben keine Heatmap', () => {
    expect(seitenGruppen([fb('a')])[0].heatmaps).toEqual([]);
  });

  it('macht Einzelpunkte als Linie sichtbar', () => {
    expect(polylinePunkte([[0.5, 0.5]])).toBe('0.5,0.5 0.501,0.5');
    expect(polylinePunkte([[0, 0], [1, 1]])).toBe('0,0 1,1');
  });
});

describe('Render-Smoke Heatmap', () => {
  it('zeigt zunächst den Ladezustand', () => {
    expect(renderToString(<FeedbackHeatmap />)).toContain('Lade Feedback');
  });
  it('zeigt Seite, Zähler und Heatmap je Gerät', () => {
    const [gruppe] = seitenGruppen([fb('a', { ansicht: { breite: 390, hoehe: 844 }, markierungen: [rot, gruen] })]);
    const html = renderToString(<HeatmapSeite gruppe={gruppe} />);
    expect(html).toContain('/partner');
    expect(html).toContain('Handy (schmal)');
    expect(html).toContain('<polyline');
    expect(html).toContain('/api/feedback/a/screenshot');
  });
});
