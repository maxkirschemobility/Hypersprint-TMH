import { describe, expect, it } from 'vitest';
import { ANLAGE_GRENZEN, AUTO, REFERENZ, START, autarkie, bereinige, momente, simuliere, type AnlageWerte, type Einstellungen } from '../lib/zeitraffer';
import basis from './zeitraffer-basis.json';
import { FAELLE } from './zeitraffer-faelle';

const mit = (e: Partial<Einstellungen>): Einstellungen => ({ ...START, ...e });
const ANLAGE: AnlageWerte = { pvKwp: 10, speicherKwh: 0, hausKwhJahr: 4000, autoKwhJahr: 4380, bidi: true };
const anlage = (a: Partial<AnlageWerte>, e: Partial<Einstellungen> = {}) => mit({ ...e, anlage: { ...ANLAGE, ...a } });
const pvSumme = (e: Einstellungen) => simuliere(e).stunden.reduce((a, s) => a + s.pvKw, 0);

describe('Zeitraffer mit Anlage: Rückwärtskompatibilität', () => {
  it('ohne Anlage exakt wie festgehalten (Stand: Flex-Tagesmittel 33 ct, Vergleich 36 ct)', () => {
    FAELLE.forEach((f, i) => {
      const tag = simuliere(mit(f));
      const alt = basis[i];
      expect(tag.kosten).toBe(alt.kosten);
      expect(tag.referenz).toBe(alt.referenz);
      expect(tag.anteilBidi).toBe(alt.anteilBidi);
      expect(tag.akkuBeiAbfahrt).toBe(alt.akkuBeiAbfahrt);
      tag.stunden.forEach((s, h) => expect(s).toMatchObject(alt.stunden[h]));
    });
  });

  it('die Referenz-Anlage des Beispieltags rechnet wie ohne Anlage', () => {
    for (const saison of ['winter', 'sommer'] as const) {
      const ref: AnlageWerte = { pvKwp: REFERENZ.pvKwp[saison], speicherKwh: 0, hausKwhJahr: REFERENZ.hausKwhJahr, autoKwhJahr: AUTO.fahrtKwh * 365, bidi: true };
      const ohne = simuliere(mit({ saison }));
      const mitRef = simuliere(mit({ saison, anlage: ref }));
      expect(mitRef.ersparnis).toBeCloseTo(ohne.ersparnis, 6);
      expect(autarkie(mitRef)).toBe(autarkie(ohne));
    }
  });
});

describe('Zeitraffer mit Anlage: Skalierung und Grenzen', () => {
  it('mehr kWp bringt mehr PV-Ertrag und mehr Autarkie', () => {
    const klein = anlage({ pvKwp: 3 }, { saison: 'sommer' });
    const gross = anlage({ pvKwp: 15 }, { saison: 'sommer' });
    expect(pvSumme(gross)).toBeCloseTo(pvSumme(klein) * 5, 6);
    expect(autarkie(simuliere(gross))).toBeGreaterThan(autarkie(simuliere(klein)));
  });

  it('Hauslast skaliert mit dem Jahresverbrauch, die Fahrt mit dem Auto-Jahresverbrauch', () => {
    const tag = simuliere(anlage({ hausKwhJahr: 8000, autoKwhJahr: 3650 }));
    const tagRef = simuliere(mit({}));
    expect(tag.stunden[18].hausKw).toBeCloseTo(tagRef.stunden[18].hausKw * 2, 6);
    const ankunft = tag.stunden[START.rueckkehr];
    expect(ankunft.akkuStart).toBeCloseTo(tag.akkuBeiAbfahrt - (10 / AUTO.kapazitaetKwh) * 100, 5);
  });

  it('klemmt unsinnige Werte', () => {
    const e = bereinige(anlage({ pvKwp: -5, speicherKwh: 999, hausKwhJahr: Number.NaN, autoKwhJahr: 1e9 }));
    expect(e.anlage).toEqual({
      pvKwp: 0, speicherKwh: ANLAGE_GRENZEN.speicherKwh.max, hausKwhJahr: ANLAGE_GRENZEN.hausKwhJahr.min,
      autoKwhJahr: ANLAGE_GRENZEN.autoKwhJahr.max, bidi: true,
    });
    const tag = simuliere(anlage({ pvKwp: -5, hausKwhJahr: Number.NaN }));
    expect(tag.stunden.every((s) => Number.isFinite(s.kostenCt) && s.pvKw === 0)).toBe(true);
  });

  it('bidi: false → das Auto versorgt das Haus nie, kein Bidi-Anteil', () => {
    const tag = simuliere(anlage({ bidi: false }));
    expect(tag.stunden.every((s) => s.entladenKw === 0)).toBe(true);
    expect(tag.anteilBidi).toBeCloseTo(0, 6);
    expect(simuliere(anlage({ bidi: true })).stunden.some((s) => s.entladenKw > 0)).toBe(true);
  });
});

describe('Zeitraffer mit Anlage: Heimspeicher', () => {
  const e = anlage({ speicherKwh: 10, pvKwp: 12 }, { saison: 'sommer' });
  const tag = simuliere(e);

  it('lädt mittags aus PV, nie über die Kapazität, und deckt abends die Hauslast', () => {
    expect(tag.stunden.some((s) => s.h >= 6 && s.h <= 15 && s.speicherLadenKw > 0)).toBe(true);
    expect(tag.stunden.every((s) => s.speicherKwh <= 10 + 1e-9 && s.speicherKwh >= -1e-9)).toBe(true);
    const abend = tag.stunden.filter((s) => s.h >= 18);
    expect(abend.reduce((a, s) => a + s.speicherEntladenKw, 0)).toBeGreaterThan(1);
  });

  it('der Speicher kommt vor dem Auto und steigert die Autarkie', () => {
    for (const s of tag.stunden) {
      if (s.entladenKw > 0) expect(s.speicherKwh).toBeLessThan(1e-9);
    }
    const ohne = simuliere(anlage({ speicherKwh: 0, pvKwp: 12 }, { saison: 'sommer' }));
    expect(autarkie(tag)).toBeGreaterThan(autarkie(ohne));
  });

  it('die Referenz hat denselben Speicher, der aber nie ins Auto lädt: Ersparnis bleibt positiv', () => {
    expect(tag.ersparnis).toBeGreaterThan(0);
    for (const saison of ['winter', 'sommer'] as const) {
      expect(simuliere(anlage({ speicherKwh: 10 }, { saison })).ersparnis).toBeGreaterThan(0);
    }
  });

  it('ist eingeschwungen: Speicher endet, wo er beginnt', () => {
    const start = tag.stunden[0].speicherKwh - tag.stunden[0].speicherLadenKw + tag.stunden[0].speicherEntladenKw;
    expect(tag.stunden[23].speicherKwh).toBeCloseTo(start, 1);
  });
});

describe('Zeitraffer: Schlüsselmomente', () => {
  it('5 bis 7 Momente in der Reihenfolge der Vorführung, Fazit zuletzt', () => {
    for (const e of [START, mit({ unterwegs: false }), anlage({ speicherKwh: 8 }, { saison: 'sommer' }), anlage({ bidi: false })]) {
      const m = momente(simuliere(e), e);
      expect(m.length).toBeGreaterThanOrEqual(5);
      expect(m.length).toBeLessThanOrEqual(7);
      for (let i = 1; i < m.length; i++) expect(m[i].p).toBeGreaterThanOrEqual(m[i - 1].p);
      expect(m.every((x) => x.p >= 0 && x.p <= 24 && x.titel && x.text)).toBe(true);
      expect(m[m.length - 1]).toMatchObject({ p: 24, titel: expect.stringContaining('Fazit') });
    }
  });

  it('erzählt Rückkehr, Abend mit Auto, günstiges Laden, Abfahrt und Ersparnis mit Zahlen', () => {
    const m = momente(simuliere(START), START);
    const titel = m.map((x) => x.titel);
    expect(titel).toEqual(expect.arrayContaining(['Zurück zu Hause', 'Abend: Dein Auto versorgt dein Haus', 'Nacht: Günstig laden', 'Morgen: Abfahrbereit']));
    expect(m.find((x) => x.titel === 'Morgen: Abfahrbereit')!.text).toContain('07:00');
    expect(m[m.length - 1].text).toMatch(/sparst du \d+,\d{2}\s€/);
    expect(m.every((x) => !/\bSie\b/.test(x.text))).toBe(true);
  });

  it('formuliert das Fazit ehrlich um, wenn der Tag nichts spart', () => {
    // PV deckt die günstigen Mittagsstunden, übrig bleibt der teure Abend: Der Netzstrom kostet im Schnitt mehr als der feste Tarif.
    const e = anlage({ bidi: false, pvKwp: 5, hausKwhJahr: 8000 }, { unterwegs: false });
    const tag = simuliere(e);
    expect(tag.ersparnis).toBeLessThan(0);
    const fazit = momente(tag, e).at(-1)!;
    expect(fazit.text).toContain('mehr als mit festem Tarif');
    expect(fazit.text).not.toContain('sparst du -');
  });

  it('lässt die Rückkehr weg, wenn das Auto zu Hause bleibt', () => {
    const e = mit({ unterwegs: false });
    expect(momente(simuliere(e), e).some((x) => x.titel === 'Zurück zu Hause')).toBe(false);
  });

  it('ohne Bidi versorgt im Text der Speicher, nicht das Auto', () => {
    const e = anlage({ bidi: false, speicherKwh: 10, pvKwp: 12 }, { saison: 'sommer' });
    const texte = momente(simuliere(e), e).map((x) => `${x.titel} ${x.text}`).join(' ');
    expect(texte).toContain('Dein Speicher versorgt dein Haus');
    expect(texte).not.toContain('Dein Auto versorgt dein Haus');
    expect(texte).not.toContain('weil dein Auto das Haus versorgt');
  });

  it('mittags mit Speicher und Auto unterwegs: die Sonne füllt den Speicher', () => {
    const e = anlage({ speicherKwh: 10, pvKwp: 12 }, { saison: 'sommer' });
    expect(momente(simuliere(e), e)[0].titel).toBe('Mittag: Die Sonne füllt deinen Speicher');
  });
});
