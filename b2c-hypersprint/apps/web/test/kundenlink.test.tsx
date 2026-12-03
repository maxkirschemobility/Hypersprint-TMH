import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ZeitrafferAnsicht from '../components/zeitraffer/ZeitrafferAnsicht';
import { GRENZEN, anfrageLink, ausParams, kundenLink, zuParams } from '../lib/kundenlink';
import { qrPfad } from '../lib/qr';
import { START, type Einstellungen } from '../lib/zeitraffer';

const BEISPIEL: Einstellungen = { saison: 'sommer', unterwegs: false, abfahrt: 6, rueckkehr: 19, zielAkku: 90, minAkku: 40 };

describe('Kunden-Link: URL und Zustand', () => {
  it('Roundtrip: was der Installateur einstellt, sieht der Kunde', () => {
    for (const e of [START, BEISPIEL]) {
      const { kunde, einstellungen } = ausParams(`?${zuParams(e)}`);
      expect(kunde).toBe(true);
      expect(einstellungen).toEqual(e);
    }
  });

  it('erzeugt ein lesbares Link-Format', () => {
    expect(zuParams(START)).toBe('fuer=kunde&saison=winter&auto=weg&ab=7&zu=17&ziel=80&min=30');
  });

  it('ohne fuer=kunde ist es die Installateur-Ansicht mit Standardwerten', () => {
    expect(ausParams('')).toEqual({ kunde: false, einstellungen: START });
    expect(ausParams('?fuer=installateur').kunde).toBe(false);
  });

  it('ungültige Werte fallen auf den Standard zurück', () => {
    const { einstellungen } = ausParams('?fuer=kunde&saison=herbst&auto=vielleicht&ab=abc&zu=&ziel=NaN&min=Infinity');
    expect(einstellungen).toEqual(START);
  });

  it('Werte außerhalb der Regler werden geklemmt und auf die Schrittweite gerundet', () => {
    const { einstellungen: e } = ausParams('?fuer=kunde&ab=0&zu=99&ziel=12&min=83');
    expect(e.abfahrt).toBe(GRENZEN.abfahrt.min);
    expect(e.rueckkehr).toBe(GRENZEN.rueckkehr.max);
    expect(e.zielAkku).toBe(GRENZEN.zielAkku.min);
    expect(e.minAkku).toBe(GRENZEN.minAkku.max);
    expect(ausParams('?ziel=72&ab=7.6').einstellungen).toMatchObject({ zielAkku: 70, abfahrt: 8 });
  });

  it('kundenLink nutzt die Origin und die Route mit Schrägstrich', () => {
    expect(kundenLink('https://example.cloudfront.net/', START))
      .toBe(`https://example.cloudfront.net/zeitraffer/?${zuParams(START)}`);
  });

  it('der CTA führt zum Konfigurator der Endkunden-Landingpage und reicht die Zeiten durch', () => {
    expect(anfrageLink(BEISPIEL)).toBe('/eyond-home/home-check/?quelle=installateur&ab=6&zu=19&ziel=90&min=40');
  });

  it('ohne Werte führt der CTA nur mit Quelle zum Konfigurator', () => {
    expect(anfrageLink()).toBe('/eyond-home/home-check/?quelle=installateur');
  });
});

describe('Kunden-Link: QR-Code', () => {
  it('liefert einen quadratischen Pfad mit Ruhezone', () => {
    const { groesse, d } = qrPfad(kundenLink('http://localhost:3000', START));
    expect(groesse).toBeGreaterThanOrEqual(21 + 4);
    expect(d).toMatch(/^M\d+ \d+h1v1h-1z/);
  });
});

describe('Kunden-Link: Ansichten', () => {
  it('Kundenansicht zeigt Überschrift, Kennzahlen und CTA, aber keine Installateur-Elemente', () => {
    const html = renderToString(<ZeitrafferAnsicht kunde start={BEISPIEL} />);
    expect(html).toContain('Dein Tag mit Bidi');
    expect(html).toContain('Angebot für mein Haus anfragen');
    expect(html).toContain('href="/eyond-home/home-check/?quelle=installateur&amp;ab=6&amp;zu=19&amp;ziel=90&amp;min=40"');
    expect(html).toContain('Selbst versorgt');
    expect(html).not.toContain('Für den Kunden mitgeben');
    expect(html).not.toContain('Zum Installateur-Portal');
  });

  it('Installateur-Ansicht bietet den Kunden-Link an', () => {
    const html = renderToString(<ZeitrafferAnsicht kunde={false} start={START} />);
    expect(html).toContain('Ein Tag mit Bidi');
    expect(html).toContain('Für den Kunden mitgeben');
    expect(html).not.toContain('Angebot für mein Haus anfragen');
  });
});

describe('Kundenansicht im Zeitraffer gibt die Zeiten an den Konfigurator weiter', () => {
  it('CTA enthält die Werte aus dem Link (nach dem Umbau auf ZeitrafferModi)', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: ZeitrafferModi } = await import('../components/zeitraffer/ZeitrafferModi');
    const html = renderToString(<ZeitrafferModi kunde einstellungen={{ abfahrt: 6, rueckkehr: 18 }} />);
    expect(html).toMatch(/href="\/eyond-home\/home-check\/\?quelle=installateur[^"]*ab=6[^"]*zu=18/);
  });
});
