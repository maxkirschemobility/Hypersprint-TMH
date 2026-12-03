import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import KompatibilitaetPage from '../app/kompatibilitaet/page';
import Kompatibilitaet from '../components/kompatibilitaet/Kompatibilitaet';
import devicesJson from '../content/compat/devices.json';
import metaJson from '../content/compat/meta.json';
import {
  CATEGORIES, DEVICES, GATEWAYS, STATUSES, classify, classifyResult, fasseZusammen, fromParams, pruefeZeile, searchDevices, toParams,
} from '../lib/kompatibilitaet';

const byId = (id: string) => DEVICES.find((d) => d.id === id)!;

describe('Kompatibilität: Suche und Klassifizierung', () => {
  it('findet nach Hersteller, Modell und Variante, tolerant bei Groß-/Kleinschreibung, Leerzeichen und Bindestrichen', () => {
    expect(searchDevices(DEVICES, { q: 'sma tripower' }).map((d) => d.id)).toContain('SMA TRIPOWER SE');
    expect(searchDevices(DEVICES, { q: 'SMA-TRIPOWER' }).map((d) => d.id)).toContain('SMA TRIPOWER SE');
    // Variante steht nur im Feld variants (AlphaESS SMILE & STAX)
    expect(searchDevices(DEVICES, { q: 'smile-hi5' }).length).toBeGreaterThan(0);
  });

  it('filtert nach Kategorie, Gateway und Status', () => {
    const wr = searchDevices(DEVICES, { category: 'wechselrichter' });
    expect(wr.length).toBeGreaterThan(100);
    expect(wr.every((d) => d.category === 'wechselrichter')).toBe(true);
    const flux = searchDevices(DEVICES, { gateway: 'flux' });
    expect(flux.length).toBeLessThan(DEVICES.length);
    expect(flux.every((d) => d.gateway?.includes('flux'))).toBe(true);
    expect(searchDevices(DEVICES, { status: 'incompatible' })).toHaveLength(0);
  });

  it('unbekanntes Gerät ist nicht gelistet, nie inkompatibel', () => {
    const t = searchDevices(DEVICES, { q: 'gibt es nicht 9000' });
    expect(t).toHaveLength(0);
    expect(classifyResult(t)).toBe('nicht-gelistet');
  });

  it('Status wird getrennt ausgewiesen', () => {
    const base = byId('SMA TRIPOWER SE');
    expect(classify(base)).toBe('kompatibel');
    expect(classify({ ...base, status: 'unverified' })).toBe('nicht-gelistet');
    expect(classify({ ...base, status: 'incompatible' })).toBe('nicht-kompatibel');
    expect(classifyResult([base, { ...base, status: 'incompatible' }])).toBeNull();
  });

  it('Filter lassen sich verlustfrei in die URL schreiben und lesen, Ungültiges fällt weg', () => {
    const f = { q: 'speicher a', category: 'speicher' as const, gateway: 'connect2' as const, status: 'listed' as const };
    expect(fromParams(toParams(f))).toEqual(f);
    expect(fromParams('?kategorie=quatsch&status=x')).toEqual({ q: '', category: '', gateway: '', status: '' });
  });
});

describe('devices.json Schema (sichert den Datentausch ab)', () => {
  const raw = devicesJson as Record<string, unknown>[];

  it('Pflichtfelder, gültige Kategorie und Status', () => {
    expect(raw.length).toBeGreaterThan(0);
    for (const d of raw) {
      for (const k of ['id', 'model'] as const) {
        expect(typeof d[k], `${String(d.id)}.${k}`).toBe('string');
        expect((d[k] as string).length).toBeGreaterThan(0);
      }
      // Hersteller darf fehlen (generische Einträge), aber nicht leer sein
      if (d.manufacturer !== undefined) expect((d.manufacturer as string).length).toBeGreaterThan(0);
      expect(CATEGORIES as readonly string[]).toContain(d.category);
      expect(STATUSES as readonly string[]).toContain(d.status);
      if (d.gateway !== undefined) for (const g of d.gateway as string[]) expect(GATEWAYS as readonly string[]).toContain(g);
      if (d.functions !== undefined) expect(Array.isArray(d.functions)).toBe(true);
    }
  });

  it('ids sind eindeutig', () => {
    expect(new Set(raw.map((d) => d.id)).size).toBe(raw.length);
  });

  it('echte Daten: kein Mock, Quelle und Datum gesetzt, Liste hat die erwartete Größenordnung', () => {
    expect(metaJson.isMock).toBe(false);
    expect(metaJson.source).toContain('solarmanager.ch');
    expect(metaJson.retrievedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(DEVICES.some((d) => d.mock)).toBe(false);
    expect(DEVICES.length).toBeGreaterThan(800);
    // Wiki: 842 Geräte in der Solarmanager-Liste (Interview 13.11.2026)
    expect(new Set(DEVICES.map((d) => d.category)).size).toBe(CATEGORIES.length);
  });
});

describe('Import-Skript', () => {
  it('mapDevice benennt Felder um und zeigt den Hersteller nicht doppelt', async () => {
    const { mapDevice } = await import('../scripts/import-compat.mjs');
    const d = mapDevice({
      deviceKey: 'X1', type: 'Inverter', manufacturer: 'SMA', commInterfaces: ['LAN'], supportedGateways: ['Flux', 'Connect 2'],
      labels: { de: 'SMA Sunny Boy' }, models: { de: '' }, notes: { de: '' }, docs: { kb: 'https://example.org/kb' },
      operationStatus: 'ok', feedInManagement: true, loadManagement: false, subMeterAllowed: false, batteryActiveControl: [],
    });
    expect(d).toEqual({
      id: 'X1', category: 'wechselrichter', manufacturer: 'SMA', model: 'Sunny Boy', connection: 'LAN',
      gateway: ['flux', 'connect2'], functions: ['Einspeisemanagement'], status: 'listed', docUrl: 'https://example.org/kb',
    });
    expect(() => mapDevice({ deviceKey: 'X2', type: 'Neu', manufacturer: 'A', labels: {}, docs: {} })).toThrow(/Unbekannter Typ/);
  });
});

describe('Kompatibilität: Rendering', () => {
  it('Seite zeigt Tabelle, Fußhinweis mit Quelle und Erklärung, kein Beispiel-Banner', () => {
    const html = renderToString(<KompatibilitaetPage />);
    for (const t of ['ohne Gewähr', 'So liest du das Ergebnis', 'solarmanager.ch', 'Stand der Liste']) expect(html).toContain(t);
    expect(html).not.toContain('Beispieldaten, nicht geprüft');
  });

  it('Seite im Offering-Design: neuer Check oben, alte Liste mit Buchstaben und Seiten darunter, alter Check entfernt', () => {
    const html = renderToString(<KompatibilitaetPage />);
    expect(html).toContain('class="of kp"');
    expect(html).toContain('role="combobox"');
    expect(html).toContain('href="/eyond-home/home-check/"');
    expect(html).toContain('Jetzt Potenzial berechnen');
    expect(html).toContain('Alle Geräte durchsuchen');
    expect(html).toContain('A–E');
    expect(html).toContain('Seite 1 von');
    expect((html.match(/class="kl-geraet"/g) ?? []).length).toBe(25);
    expect(html).not.toContain('Dein Zuhause im Check');
  });

  it('compact blendet Einleitung und Erklärabschnitt aus und nimmt initialQuery', () => {
    const html = renderToString(<Kompatibilitaet compact initialQuery="SMA Tripower" />);
    expect(html).not.toContain('So liest du das Ergebnis');
    expect(html).toContain('Tripower');
    expect(html).toContain('Kompatibel');
  });
});

describe('Kompatibilität: Mein Zuhause', () => {
  it('leere Eingabe gibt keine Aussage, Unbekanntes ist nicht gelistet, nie nicht kompatibel', () => {
    expect(pruefeZeile(DEVICES, 'wallbox', '  ')).toBeNull();
    expect(pruefeZeile(DEVICES, 'wallbox', 'Gibtesnicht XY-1')).toMatchObject({ klasse: 'nicht-gelistet', anzahl: 0, treffer: [], teiltreffer: [] });
  });

  it('sucht nur in der Kategorie der Zeile', () => {
    const e = pruefeZeile(DEVICES, 'wechselrichter', 'SMA Tripower');
    expect(e?.klasse).toBe('kompatibel');
    expect(pruefeZeile(DEVICES, 'wallbox', 'SMA Tripower')?.klasse).toBe('nicht-gelistet');
  });

  it('liefert die Treffer, damit man das genaue Modell prüfen kann', () => {
    const e = pruefeZeile(DEVICES, 'wechselrichter', 'SMA Tripower');
    expect(e?.treffer?.length).toBe(e?.anzahl);
    expect(e?.treffer?.every((d) => d.manufacturer === 'SMA')).toBe(true);
    expect(e?.teiltreffer).toEqual([]);
  });

  it('zeigt bei zu genauer Eingabe Teiltreffer, bleibt aber nicht gelistet', () => {
    const e = pruefeZeile(DEVICES, 'wallbox', 'Volkswagen ID7 2025');
    expect(e?.klasse).toBe('nicht-gelistet');
    expect(e?.anzahl).toBe(0);
    expect(e?.teiltreffer?.length).toBeGreaterThan(0);
    expect(e?.teiltreffer?.every((d) => d.manufacturer === 'Volkswagen')).toBe(true);
  });

  it('fasst zusammen und ignoriert leere Zeilen', () => {
    const z = fasseZusammen([
      { klasse: 'kompatibel', anzahl: 2 }, { klasse: 'nicht-gelistet', anzahl: 0 }, { klasse: 'nicht-kompatibel', anzahl: 1 }, null,
    ]);
    expect(z).toEqual({ geprueft: 3, kompatibel: 1, nichtGelistet: 1, nichtKompatibel: 1 });
  });
});
