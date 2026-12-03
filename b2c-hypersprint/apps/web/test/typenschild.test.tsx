import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import KompatibilitaetPage from '../app/kompatibilitaet/page';
import ErkanntKarte from '../components/typenschild/ErkanntKarte';
import TypenschildFoto from '../components/typenschild/TypenschildFoto';
import { Check } from '../components/bestellung/Erfassung';
import { zielGroesse } from '../lib/bild';
import { startPassport } from '../lib/bestellung';
import { DEVICES, searchDevices, type Device } from '../lib/kompatibilitaet';
import { MAX_BILD_BYTES, bestePassung, bildFehler, leseTypenschild, uebernimmFoto, type Erkannt } from '../lib/typenschild';

const dev = (p: Partial<Device> & { id: string; model: string }): Device => ({ category: 'wechselrichter', status: 'listed', ...p });
const LISTE: Device[] = [
  dev({ id: 'a', manufacturer: 'SMA', model: 'Sunny Boy' }),
  dev({ id: 'b', manufacturer: 'SMA', model: 'Sunny Tripower STP' }),
  dev({ id: 'c', manufacturer: 'SMA', model: 'Sunny Island', category: 'speicher' }),
  dev({ id: 'd', manufacturer: 'Altgerät', model: 'Box 1', status: 'incompatible' }),
];

describe('bestePassung', () => {
  it('ignoriert Groß-/Kleinschreibung', () => {
    const p = bestePassung(LISTE, { hersteller: 'sma', modell: 'SUNNY BOY', kategorie: null });
    expect(p.treffer.map((d) => d.id)).toEqual(['a']);
    expect(p).toMatchObject({ klasse: 'kompatibel', genau: true });
  });

  it('findet Teiltreffer im Modell und liefert einen Suchbegriff, der genau diese Treffer filtert', () => {
    const p = bestePassung(LISTE, { hersteller: 'SMA Solar Technology AG', modell: 'Sunny Tripower 8.0', kategorie: 'wechselrichter' });
    expect(p.genau).toBe(false);
    expect(p.treffer.map((d) => d.id)).toEqual(['b']);
    expect(p.klasse).toBe('kompatibel');
    expect(searchDevices(LISTE, { q: p.suchbegriff })).toEqual(p.treffer);
  });

  it('bevorzugt die erkannte Kategorie', () => {
    const p = bestePassung(LISTE, { hersteller: 'SMA', modell: 'Sunny X', kategorie: 'speicher' });
    expect(p.treffer.length).toBeGreaterThan(0);
    expect(p.suchbegriff).toBe('SMA Sunny');
    expect(bestePassung(LISTE, { hersteller: 'SMA', modell: 'Island 6.0', kategorie: 'speicher' }).treffer.map((d) => d.id)).toEqual(['c']);
  });

  it('kein Treffer oder nur der Hersteller → nicht gelistet', () => {
    expect(bestePassung(LISTE, { hersteller: 'Gibtsnicht', modell: 'X 9000', kategorie: null })).toMatchObject({ klasse: 'nicht-gelistet', treffer: [] });
    expect(bestePassung(LISTE, { hersteller: 'SMA', modell: 'Hyperion 9', kategorie: null })).toMatchObject({ klasse: 'nicht-gelistet', treffer: [] });
    expect(bestePassung(LISTE, { hersteller: null, modell: null, kategorie: null }).klasse).toBe('nicht-gelistet');
  });

  it('nicht kompatible Geräte bleiben nicht kompatibel', () => {
    expect(bestePassung(LISTE, { hersteller: 'Altgerät', modell: 'Box 1', kategorie: null }).klasse).toBe('nicht-kompatibel');
  });

  it('Demo-Typenschild (Stub-Antwort) ist in der echten Liste kompatibel', () => {
    const p = bestePassung(DEVICES, { hersteller: 'SMA', modell: 'Sunny Tripower 8.0', kategorie: 'wechselrichter' });
    expect(p.klasse).toBe('kompatibel');
    expect(p.treffer.length).toBeGreaterThan(0);
  });
});

describe('Bild: Grenzen und Größe', () => {
  it('spiegelt die API-Grenzen', () => {
    expect(bildFehler('data:image/jpeg;base64,/9j/')).toBeNull();
    expect(bildFehler('data:image/gif;base64,R0lG')).toMatch(/JPEG, PNG oder WebP/);
    expect(bildFehler(`data:image/png;base64,${'A'.repeat(Math.ceil((MAX_BILD_BYTES * 4) / 3) + 8)}`)).toMatch(/zu groß/);
  });

  it('verkleinert auf die längste Kante, kleine Bilder bleiben', () => {
    expect(zielGroesse(4000, 3000)).toEqual({ breite: 1280, hoehe: 960 });
    expect(zielGroesse(3000, 4000)).toEqual({ breite: 960, hoehe: 1280 });
    expect(zielGroesse(800, 600)).toEqual({ breite: 800, hoehe: 600 });
  });
});

describe('leseTypenschild', () => {
  const BILD = 'data:image/jpeg;base64,/9j/';
  const antwort = (status: number, body: unknown) => vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

  it('liefert das Ergebnis der API', async () => {
    const e: Erkannt = { hersteller: 'SMA', modell: 'Sunny Boy', kategorie: 'wechselrichter', sicherheit: 'hoch' };
    await expect(leseTypenschild(BILD, antwort(200, e))).resolves.toEqual(e);
  });

  it('zeigt die deutsche Meldung der API oder eine freundliche Standardmeldung', async () => {
    await expect(leseTypenschild(BILD, antwort(413, { detail: 'Das Foto ist zu groß.' }))).rejects.toThrow('Das Foto ist zu groß.');
    await expect(leseTypenschild(BILD, antwort(500, 'kaputt'))).rejects.toThrow(/noch einmal/);
    const offline = vi.fn(async () => { throw new TypeError('fetch failed'); }) as unknown as typeof fetch;
    await expect(leseTypenschild(BILD, offline)).rejects.toThrow(/Verbindung/);
  });
});

describe('Bestellung: Übernahme aus dem Foto', () => {
  it('trägt das Gerät ins passende Feld ein', () => {
    const p = startPassport(null, null);
    expect(uebernimmFoto(p, { hersteller: 'SMA', modell: 'Sunny Boy', kategorie: 'wechselrichter', sicherheit: 'hoch' })).toBe('pv');
    expect(p.check.pv).toBe('ja');
    expect(p.ausFoto.pv).toBe('SMA Sunny Boy');
    expect(uebernimmFoto(p, { hersteller: 'X', modell: 'Y', kategorie: 'waermepumpe', sicherheit: 'hoch' })).toBeNull();
    expect(uebernimmFoto(p, { hersteller: null, modell: null, kategorie: 'wallbox', sicherheit: 'niedrig' })).toBeNull();
    expect(p.check.wallbox).toBe('');
  });

  it('zeigt die Marke „aus Foto erkannt“ im Schritt', () => {
    const p = startPassport(null, null);
    uebernimmFoto(p, { hersteller: 'SMA', modell: 'Sunny Boy', kategorie: 'wechselrichter', sicherheit: 'hoch' });
    const html = renderToString(<Check p={p} aendern={() => {}} />);
    expect(html).toContain('aus Foto erkannt');
    expect(html).toContain('SMA Sunny Boy');
    expect(html).toContain('Typenschild fotografieren');
  });
});

describe('Komponenten (Smoke)', () => {
  it('rendert Knopf, Bild-Eingabe und Demo-Link', () => {
    const html = renderToString(<TypenschildFoto onErkannt={() => {}} />);
    expect(html).toContain('Typenschild fotografieren');
    expect(html).toContain('accept="image/*"');
    expect(html).toContain('Beispielfoto verwenden');
  });

  it('Knopf steht im Kompatibilitäts-Check und genau einmal über der Suche der Geräteliste', () => {
    const html = renderToString(<KompatibilitaetPage />);
    const [check, liste] = html.split('id="alle-geraete"');
    expect(check).toContain('Typenschild fotografieren');
    expect(liste.split('Typenschild fotografieren').length - 1).toBe(1);
    expect(liste.indexOf('Typenschild fotografieren')).toBeLessThan(liste.indexOf('Gerät suchen'));
  });

  it('rendert die Ergebniskarte mit Klasse', () => {
    const e: Erkannt = { hersteller: 'SMA', modell: 'Sunny Tripower 8.0', kategorie: 'wechselrichter', sicherheit: 'mittel' };
    const html = renderToString(<ErkanntKarte erkannt={e} passung={bestePassung(DEVICES, e)} />);
    expect(html).toContain('Erkannt:');
    expect(html).toContain('compat-result--kompatibel');
    expect(html).toContain('Kompatibel');
  });
});
