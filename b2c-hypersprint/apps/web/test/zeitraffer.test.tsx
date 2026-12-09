import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ZeitrafferPage from '../app/zeitraffer/page';
import { BEISPIELTAGE } from '../content/zeitraffer';
import { KONDITIONEN } from '../lib/konditionen';
import { AUTO, FESTPREIS_CT, START, aufTagesmittel, autarkie, anteileBis, beispieltag, TAG_BEGINN, dunkelheit, ersparnisBis, simuliere, status, stundeBei, uhrBei, type Einstellungen } from '../lib/zeitraffer';

const mit = (e: Partial<Einstellungen>): Einstellungen => ({ ...START, ...e });

describe('Zeitraffer: Simulation eines Tages', () => {
  it('hat 24 Stunden und ist eingeschwungen (Akku am Ende wie am Anfang)', () => {
    const tag = simuliere(START);
    expect(tag.stunden).toHaveLength(24);
    expect(Math.abs(tag.stunden[0].akkuStart - tag.stunden[23].akku)).toBeLessThan(0.5);
  });

  it('Flex-Preis: Tagesmittel = 33 ct (eyond Stromtarif), Verlauf bleibt erhalten', () => {
    for (const saison of ['winter', 'sommer'] as const) {
      const preise = beispieltag(saison).preisCt;
      expect(preise).toHaveLength(24);
      expect(preise.reduce((a, b) => a + b, 0) / 24).toBe(KONDITIONEN.eyondCt);
      expect(preise.every(Number.isInteger)).toBe(true);
      const roh = BEISPIELTAGE[saison].preisCt;
      const versatz = preise.map((p, h) => p - roh[h]);
      expect(Math.max(...versatz) - Math.min(...versatz)).toBeLessThanOrEqual(1);
      expect(simuliere(mit({ saison })).stunden.map((s) => s.preisCt)).toEqual(preise);
    }
  });

  it('aufTagesmittel verschiebt auf den Zielwert und lässt einen passenden Verlauf unverändert', () => {
    expect(aufTagesmittel([10, 20, 30], 33)).toEqual([23, 33, 43]);
    expect(aufTagesmittel([32, 33, 34], 33)).toEqual([32, 33, 34]);
    expect(aufTagesmittel([10, 10, 10, 11], 33)).toEqual([32, 33, 33, 34]);
    const krumm = aufTagesmittel([1, 2, 4, 8, 16, 31], 33);
    expect(krumm.reduce((a, b) => a + b, 0)).toBe(33 * 6);
  });

  it('Referenz ist der Vergleichstarif (36 ct), Einspeisung die Einspeisevergütung der Konditionen', () => {
    expect(FESTPREIS_CT).toBe(KONDITIONEN.vergleichCt);
    const winter = simuliere(mit({ unterwegs: false, minAkku: 100, zielAkku: 100 }));
    const s = winter.stunden[3];
    expect(s.referenzCt).toBeCloseTo(s.hausKw * KONDITIONEN.vergleichCt, 6);
    const sommer = simuliere(mit({ saison: 'sommer' }));
    const ein = sommer.stunden.find((x) => x.netzKw < 0)!;
    expect(ein.kostenCt).toBeCloseTo(ein.netzKw * KONDITIONEN.einspeiseCt, 6);
  });

  it('das Auto ist zur Abfahrt mindestens auf dem gewünschten Stand', () => {
    for (const saison of ['winter', 'sommer'] as const) {
      const tag = simuliere(mit({ saison }));
      expect(tag.zielErreicht).toBe(true);
      expect(tag.akkuBeiAbfahrt).toBeGreaterThanOrEqual(START.zielAkku - 0.01);
    }
  });

  it('unterwegs ist das Auto nicht am Haus, nach der Rückkehr fehlt die Fahrt im Akku', () => {
    const tag = simuliere(START);
    const weg = tag.stunden.filter((s) => !s.zuhause).map((s) => s.h);
    expect(weg[0]).toBe(START.abfahrt);
    expect(weg[weg.length - 1]).toBe(START.rueckkehr - 1);
    const ankunft = tag.stunden[START.rueckkehr];
    expect(ankunft.akkuStart).toBeCloseTo(tag.akkuBeiAbfahrt - (AUTO.fahrtKwh / AUTO.kapazitaetKwh) * 100, 5);
  });

  it('der Akku fällt nie unter den Mindest-Akku', () => {
    for (const minAkku of [10, 30, 60]) {
      const tag = simuliere(mit({ minAkku }));
      for (const s of tag.stunden) if (s.zuhause) expect(s.akku).toBeGreaterThanOrEqual(minAkku - 0.01);
    }
  });

  it('das Auto versorgt das Haus nur zu teuren Stunden und lädt nicht gleichzeitig', () => {
    const tag = simuliere(START);
    const entlade = tag.stunden.filter((s) => s.entladenKw > 0);
    expect(entlade.length).toBeGreaterThan(0);
    const schnitt = tag.stunden.reduce((a, s) => a + s.preisCt, 0) / 24;
    for (const s of entlade) {
      expect(s.preisCt).toBeGreaterThanOrEqual(schnitt);
      expect(s.ladenKw).toBe(0);
    }
  });

  it('im Sommer lädt das Auto zu Hause mit Sonnenstrom', () => {
    const tag = simuliere(mit({ saison: 'sommer', unterwegs: false }));
    expect(tag.stunden.some((s) => s.quelle === 'pv' && s.ladenKw > 0)).toBe(true);
  });

  it('Ersparnis = Referenz minus Kosten, aufgeteilt in Flex-Tarif und Bidi', () => {
    const tag = simuliere(START);
    expect(tag.ersparnis).toBeCloseTo(tag.referenz - tag.kosten, 5);
    expect(tag.anteilFlex + tag.anteilBidi).toBeCloseTo(tag.ersparnis, 5);
    expect(tag.anteilBidi).toBeGreaterThan(0);
    expect(tag.ersparnis).toBeGreaterThan(0);
  });

  // Review Installateur-Portal: Beim Start stand „Gespart bis 12:00: 0,00 €“, darunter schon die Tageswerte der Posten.
  it('die Posten wachsen mit dem Zähler: ihre Summe ist immer die Ersparnis bis dahin', () => {
    for (const e of [START, mit({ saison: 'sommer' }), mit({ minAkku: 100, zielAkku: 100 })]) {
      const tag = simuliere(e);
      expect(anteileBis(tag, 0)).toEqual({ flex: 0, bidi: 0 });
      for (const p of [0.5, 3, 7.25, 12, 18.5, 23.9]) {
        const a = anteileBis(tag, p);
        expect(a.flex + a.bidi).toBeCloseTo(ersparnisBis(tag, p), 6);
      }
      const ende = anteileBis(tag, 24);
      expect(ende.flex).toBeCloseTo(tag.anteilFlex, 6);
      expect(ende.bidi).toBeCloseTo(tag.anteilBidi, 6);
    }
  });

  it('ohne Bidi-Entladung gibt es keinen Bidi-Anteil', () => {
    const tag = simuliere(mit({ minAkku: 100, zielAkku: 100 }));
    expect(tag.stunden.every((s) => s.entladenKw === 0)).toBe(true);
    expect(tag.anteilBidi).toBeCloseTo(0, 5);
  });

  it('der Euro-Zähler läuft von 0 bis zur Tagesersparnis', () => {
    const tag = simuliere(START);
    expect(ersparnisBis(tag, 0)).toBe(0);
    expect(ersparnisBis(tag, 24)).toBeCloseTo(tag.ersparnis, 5);
    const halb = ersparnisBis(tag, 10.5);
    const davor = ersparnisBis(tag, 10);
    const danach = ersparnisBis(tag, 11);
    expect(halb).toBeCloseTo((davor + danach) / 2, 5);
  });

  it('die Vorführung läuft von Mittag bis Mittag, der Zähler wird dabei nie spürbar negativ', () => {
    expect(uhrBei(0)).toBe(TAG_BEGINN);
    expect(uhrBei(13)).toBe((TAG_BEGINN + 13) % 24);
    for (const saison of ['winter', 'sommer'] as const) {
      const tag = simuliere(mit({ saison }));
      expect(stundeBei(tag, 0).h).toBe(TAG_BEGINN);
      for (let p = 0; p <= 24; p += 0.5) expect(ersparnisBis(tag, p)).toBeGreaterThanOrEqual(-0.05);
    }
  });

  it('nimmt unsinnige Zeiten nicht an (Rückkehr vor Abfahrt)', () => {
    const tag = simuliere(mit({ abfahrt: 9, rueckkehr: 3 }));
    expect(tag.stunden.filter((s) => !s.zuhause).length).toBeGreaterThan(0);
    expect(tag.stunden.every((s) => Number.isFinite(s.akku))).toBe(true);
  });
});

describe('Zeitraffer: Anzeige', () => {
  it('nachts dunkel, mittags hell', () => {
    expect(dunkelheit(2, 'winter')).toBe(1);
    expect(dunkelheit(12, 'winter')).toBe(0);
    expect(dunkelheit(12, 'sommer')).toBe(0);
    expect(dunkelheit(21, 'sommer')).toBeGreaterThan(0);
    expect(dunkelheit(21, 'sommer')).toBeLessThan(1);
  });

  it('beschreibt in Klartext, was das Auto gerade tut', () => {
    const tag = simuliere(START);
    expect(status(tag.stunden[START.abfahrt + 1])).toBe('Unterwegs');
    const bidi = tag.stunden.find((s) => s.entladenKw > 0)!;
    expect(status(bidi)).toBe('Auto versorgt das Haus');
    const netz = tag.stunden.find((s) => s.quelle === 'netz')!;
    expect(status(netz)).toBe('Lädt günstig aus dem Netz');
  });

  it('Seite rendert Bühne, Regler und Hinweis auf Beispieldaten', () => {
    const html = renderToString(<ZeitrafferPage />);
    expect(html).toContain('Ein Tag mit Bidi');
    expect(html).toContain('/img/baukasten.jpg');
    expect(html).toContain('Abfahrt');
    expect(html).toContain('Mindest-Akku');
    expect(html).toMatch(/Beispiel/);
    expect(html).toContain('eyond Energiemanager aktiv');
  });
});

describe('Zeitraffer: Autarkie', () => {
  const winter = autarkie(simuliere(mit({ saison: 'winter' })));
  const sommer = autarkie(simuliere(mit({ saison: 'sommer' })));
  it('liegt zwischen 0 und 100 und ist eine ganze Zahl', () => {
    for (const v of [winter, sommer]) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
      expect(Number.isInteger(v)).toBe(true);
    }
  });
  it('ist im Sommer höher als im Winter', () => {
    expect(sommer).toBeGreaterThan(winter);
  });
  it('Seite zeigt die Kennzahl und den Hinweis auf Kontrolle', () => {
    const html = renderToString(<ZeitrafferPage />);
    expect(html).toContain('Selbst versorgt');
    expect(html).toContain('Du behältst die Kontrolle');
  });
});
