import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TypenschildFotoPage from '../app/typenschild-foto/page';
import { HandyFotoInhalt } from '../components/typenschild/HandyFoto';
import TypenschildFoto from '../components/typenschild/TypenschildFoto';
import type { Erkannt } from '../lib/typenschild';
import { ABFRAGE_MS, CODE_MUSTER, abholen, amComputer, ablegen, beobachte, codeGueltig, neuerCode, uebergabeLink } from '../lib/uebergabe';

const ERKANNT: Erkannt = { hersteller: 'SMA', modell: 'Sunny Tripower 8.0', kategorie: 'wechselrichter', sicherheit: 'hoch' };
const CODE = 'abcDEF123_-abcDEF12345';
const antwort = (body: unknown, status = 200) => new Response(body === undefined ? null : JSON.stringify(body), { status });

describe('Code und Link', () => {
  it('neuerCode: 22 Zeichen, passt zum Muster der API, jedes Mal anders', () => {
    const codes = Array.from({ length: 50 }, neuerCode);
    for (const c of codes) {
      expect(c).toHaveLength(22);
      expect(c).toMatch(CODE_MUSTER);
    }
    expect(new Set(codes).size).toBe(50);
  });

  it('codeGueltig spiegelt die API (16–64 Zeichen, A–Z a–z 0–9 _ -)', () => {
    expect(codeGueltig(CODE)).toBe(true);
    expect(codeGueltig('a'.repeat(64))).toBe(true);
    for (const c of [null, undefined, '', 'kurz', 'a'.repeat(65), 'mit.punkt.und.genug.zeichen', '../../etc/passwd-12345']) expect(codeGueltig(c)).toBe(false);
  });

  it('uebergabeLink zeigt auf die Handy-Seite mit Schrägstrich am Ende', () => {
    expect(uebergabeLink(CODE, 'https://example.org')).toBe(`https://example.org/typenschild-foto/?code=${CODE}`);
  });
});

describe('ablegen / abholen', () => {
  it('ablegen schickt nur die vier Ergebnisfelder per PUT', async () => {
    const fetcher = vi.fn(async () => antwort(undefined, 204));
    await ablegen(CODE, { ...ERKANNT, bild: 'data:…' } as Erkannt, fetcher as unknown as typeof fetch);
    const [url, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`/api/uebergabe/${CODE}`);
    expect(init.method).toBe('PUT');
    expect(JSON.parse(String(init.body))).toEqual(ERKANNT);
  });

  it('ablegen wirft freundliche Meldungen bei Netz- und Serverfehler', async () => {
    await expect(ablegen(CODE, ERKANNT, (async () => { throw new TypeError('offline'); }) as unknown as typeof fetch)).rejects.toThrow('Keine Verbindung');
    await expect(ablegen(CODE, ERKANNT, (async () => antwort({ detail: 'x' }, 422)) as unknown as typeof fetch)).rejects.toThrow('nicht an deinen Computer');
  });

  it('abholen liefert das Ergebnis oder null (auch bei Fehlern)', async () => {
    expect(await abholen(CODE, (async () => antwort({ ergebnis: ERKANNT })) as unknown as typeof fetch)).toEqual(ERKANNT);
    expect(await abholen(CODE, (async () => antwort({ ergebnis: null })) as unknown as typeof fetch)).toBeNull();
    expect(await abholen(CODE, (async () => antwort({}, 500)) as unknown as typeof fetch)).toBeNull();
    expect(await abholen(CODE, (async () => { throw new TypeError('offline'); }) as unknown as typeof fetch)).toBeNull();
  });
});

describe('beobachte', () => {
  afterEach(() => vi.useRealTimers());

  const aufbau = (antworten: (Erkannt | null)[]) => {
    vi.useFakeTimers();
    const fetcher = vi.fn(async () => antwort({ ergebnis: antworten.shift() ?? null }));
    const onErgebnis = vi.fn();
    const onAbgelaufen = vi.fn();
    const stopp = beobachte(CODE, { onErgebnis, onAbgelaufen, fetcher: fetcher as unknown as typeof fetch });
    return { fetcher, onErgebnis, onAbgelaufen, stopp };
  };

  it('fragt alle 2 s nach und hört beim ersten Ergebnis auf', async () => {
    const t = aufbau([null, null, ERKANNT]);
    await vi.advanceTimersByTimeAsync(ABFRAGE_MS * 2);
    expect(t.fetcher).toHaveBeenCalledTimes(2);
    expect(t.onErgebnis).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(ABFRAGE_MS * 5);
    expect(t.onErgebnis).toHaveBeenCalledExactlyOnceWith(ERKANNT);
    expect(t.fetcher).toHaveBeenCalledTimes(3);
    expect(t.onAbgelaufen).not.toHaveBeenCalled();
  });

  it('gibt nach 10 Minuten auf', async () => {
    const t = aufbau([]);
    await vi.advanceTimersByTimeAsync(10 * 60 * 1000 + ABFRAGE_MS);
    expect(t.onAbgelaufen).toHaveBeenCalledTimes(1);
    const aufrufe = t.fetcher.mock.calls.length;
    await vi.advanceTimersByTimeAsync(60_000);
    expect(t.fetcher).toHaveBeenCalledTimes(aufrufe);
    expect(t.onErgebnis).not.toHaveBeenCalled();
  });

  it('nach dem Abbrechen (Dialog zu) wird nicht mehr gefragt', async () => {
    const t = aufbau([null, ERKANNT]);
    await vi.advanceTimersByTimeAsync(ABFRAGE_MS);
    t.stopp();
    await vi.advanceTimersByTimeAsync(ABFRAGE_MS * 5);
    expect(t.fetcher).toHaveBeenCalledTimes(1);
    expect(t.onErgebnis).not.toHaveBeenCalled();
  });
});

describe('Komponenten (Smoke)', () => {
  it('TypenschildFoto: genau ein Foto-Knopf (eine Dateiauswahl ohne capture), danach Beispielfoto', () => {
    const html = renderToString(<TypenschildFoto onErkannt={() => {}} />);
    expect(html.split('Typenschild fotografieren').length - 1).toBe(1);
    expect(html.indexOf('Typenschild fotografieren')).toBeLessThan(html.indexOf('Beispielfoto verwenden'));
    // Handy bietet selbst Kamera oder Galerie an, der Computer den Dateidialog
    expect(html.split('type="file"').length - 1).toBe(1);
    expect(html).toContain('accept="image/*"');
    expect(html).not.toContain('capture');
    // die früheren Extra-Knöpfe gibt es nicht mehr
    expect(html).not.toContain('Bild hochladen');
    expect(html).not.toContain('(QR-Code)');
  });

  it('nurFoto zeigt nur den Foto-Knopf, ohne Beispielfoto', () => {
    const html = renderToString(<TypenschildFoto nurFoto onErkannt={() => {}} />);
    expect(html.split('Typenschild fotografieren').length - 1).toBe(1);
    expect(html.split('type="file"').length - 1).toBe(1);
    expect(html).not.toContain('capture');
    expect(html).not.toContain('QR-Code');
    expect(html).not.toContain('Beispielfoto');
  });

  it('amComputer: feiner Zeiger (Maus) = Computer, sonst Handy/Tablet oder ohne window', () => {
    expect(amComputer()).toBe(false);
    for (const fein of [true, false]) {
      vi.stubGlobal('window', { matchMedia: (q: string) => ({ matches: q === '(pointer: fine)' && fein }) });
      expect(amComputer()).toBe(fein);
      vi.unstubAllGlobals();
    }
  });

  it('Handy-Seite: Offering-Wurzel, mit gültigem Code der Foto-Knopf, sonst ein Hinweis', () => {
    expect(renderToString(<TypenschildFotoPage />)).toContain('class="of tf"');
    const mit = renderToString(<HandyFotoInhalt code={CODE} />);
    expect(mit).toContain('Typenschild fotografieren');
    expect(mit).toContain('type="file"');
    expect(mit).not.toContain('capture');
    expect(mit).not.toContain('QR-Code');
    for (const code of [null, 'kurz']) {
      const ohne = renderToString(<HandyFotoInhalt code={code} />);
      expect(ohne).toContain('Dieser Link passt leider nicht');
      expect(ohne).not.toContain('type="file"');
    }
  });
});
