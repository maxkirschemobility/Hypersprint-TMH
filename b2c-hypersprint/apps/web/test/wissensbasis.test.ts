import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KANAELE, START_EINTRAEGE, fuerKanal, ladeWissen, pruefe, speichereWissen, type Wissenseintrag } from '../lib/wissensbasis';

const eintrag = (teil: Partial<Wissenseintrag>): Wissenseintrag => ({
  id: 'x', thema: 'T', frage: 'F?', antwort_kunde: 'A', hinweis_installateur: 'H', kanaele: ['faq'], status: 'freigegeben',
  version: 1, geaendert_am: '2026-12-03T08:00:00+00:00', geaendert_von: 'S', ...teil,
});

afterEach(() => vi.unstubAllGlobals());

describe('Startbestand', () => {
  it('kommt aus der einzigen Quelle, dem Startbestand der API (keine Kopie im Web)', () => {
    const api = readFileSync(join(__dirname, '../../api/app/wissen_start.json'), 'utf8');
    expect(START_EINTRAEGE).toEqual(JSON.parse(api).eintraege);
    expect(existsSync(join(__dirname, '../content/wissen-start.json'))).toBe(false);
  });
  it('hat eindeutige IDs, gültige Kanäle und hält die Grenzen ein', () => {
    expect(new Set(START_EINTRAEGE.map((e) => e.id)).size).toBe(START_EINTRAEGE.length);
    for (const e of START_EINTRAEGE) {
      expect(e.kanaele.every((k) => (KANAELE as readonly string[]).includes(k)), e.id).toBe(true);
      expect(pruefe(e), e.id).toBeNull();
    }
  });
  it('enthält für jeden Kanal mindestens einen freigegebenen Eintrag und einen Entwurf für die Freigabe-Demo', () => {
    for (const k of KANAELE) expect(fuerKanal(START_EINTRAEGE, k).length, k).toBeGreaterThan(0);
    expect(START_EINTRAEGE.some((e) => e.status === 'entwurf')).toBe(true);
  });
});

describe('fuerKanal', () => {
  it('liefert nur freigegebene Einträge des Kanals, Reihenfolge bleibt', () => {
    const liste = [eintrag({ id: 'a' }), eintrag({ id: 'b', status: 'entwurf' }), eintrag({ id: 'c', kanaele: ['einwand'] }), eintrag({ id: 'd' })];
    expect(fuerKanal(liste, 'faq').map((e) => e.id)).toEqual(['a', 'd']);
    expect(fuerKanal(liste, 'einwand').map((e) => e.id)).toEqual(['c']);
  });
});

describe('pruefe', () => {
  it('verlangt alle Felder und hält die Grenzen ein', () => {
    expect(pruefe(eintrag({ thema: ' ' }))).toContain('Thema');
    expect(pruefe(eintrag({ antwort_kunde: 'x'.repeat(601) }))).toContain('zu lang');
    expect(pruefe(eintrag({}))).toBeNull();
  });
});

describe('ladeWissen und speichereWissen', () => {
  it('fällt bei API-Fehler auf den Startbestand zurück', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('kaputt', { status: 500 })));
    const r = await ladeWissen();
    expect(r.quelle).toBe('start');
    expect(r.eintraege.length).toBe(START_EINTRAEGE.length);
  });
  it('liefert die API-Einträge, wenn die API antwortet', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ eintraege: [eintrag({ id: 'neu' })] })));
    expect(await ladeWissen()).toEqual({ eintraege: [eintrag({ id: 'neu' })], quelle: 'api' });
  });
  it('meldet einen Versionskonflikt mit dem aktuellen Stand', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ detail: 'Konflikt', aktuell: eintrag({ version: 3 }) }, { status: 409 })));
    expect(await speichereWissen(eintrag({}))).toEqual({ art: 'konflikt', aktuell: eintrag({ version: 3 }) });
  });
  it('schickt nur die änderbaren Felder samt Version per PUT', async () => {
    const f = vi.fn(async () => Response.json(eintrag({ version: 2 })));
    vi.stubGlobal('fetch', f);
    const r = await speichereWissen(eintrag({}));
    expect(r).toEqual({ art: 'ok', eintrag: eintrag({ version: 2 }) });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/wissen/x');
    expect(init.method).toBe('PUT');
    expect(Object.keys(JSON.parse(String(init.body))).sort()).toEqual(['antwort_kunde', 'geaendert_von', 'hinweis_installateur', 'kanaele', 'frage', 'status', 'thema', 'version'].sort());
  });
});
