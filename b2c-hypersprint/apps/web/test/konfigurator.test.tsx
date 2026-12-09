import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Druckblatt } from '../components/konfigurator/Druckblatt';
import Konfigurator from '../components/konfigurator/Konfigurator';
import { KONDITIONEN } from '../lib/konditionen';
import {
  ERGEBNIS, SCHRITTE, START_ZUSTAND, alsZeitrafferAnlage, berechne, chatFokus, fehlenderHersteller, frageOk, ganz, gruende, konfigLink, plusMonate, pruefeGeraet, setupStatus, startZustand,
  tarifFenster, vorbelegungAusUrl, type KonfigZustand,
} from '../lib/konfigurator';

const HEUTE = new Date(2026, 11, 3);

/** Passendes Setup: PV, Mercedes GLC, Smart Meter vorhanden, Wechsel in den eyond Stromtarif. */
const passend = (teil: Partial<KonfigZustand> = {}): KonfigZustand => ({
  ...START_ZUSTAND,
  plz: '70173', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'nein', auto: 'ja', marke: 'mercedes', modell: 'glc', wallbox: 'nein',
  hems: 'nein', wp: 'nein', smartMeter: 'ja', wechsel: 'ja',
  ...teil,
});

describe('Konfigurator: Rechenmodell', () => {
  it('Autarkie steigt mit eyond Home, Ersparnis ist plausibel', () => {
    const e = berechne(passend(), HEUTE);
    expect(e.vorher.autarkie).toBeLessThan(e.nachher.autarkie);
    expect(e.nachher.autarkie).toBeLessThanOrEqual(1);
    expect(e.ersparnisJahr).toBeGreaterThan(0);
    expect(e.ersparnisJahr).toBeLessThan(e.vorher.netto);
    expect(e.nachher.netto).toBeCloseTo(e.vorher.netto - e.ersparnisJahr, 6);
  });

  it('Kunden-Stromkosten ohne Einspeisevergütung, Installateur-Rechnung unverändert mit', () => {
    const k = berechne(passend(), HEUTE);
    const n = k.nachher;
    expect(n.einspeiseErloes).toBeGreaterThan(0);
    expect(n.netto).toBeCloseTo(n.rechnung - n.par14a + n.gebuehrHems + n.smartMeterJahr, 6);
    expect(k.ersparnisJahr).toBeCloseTo(k.vorher.netto - n.netto, 6);
    const i = berechne(passend(), HEUTE, 'installateur').nachher;
    expect(i.netto).toBeCloseTo(i.rechnung - i.par14a + i.gebuehrHems + i.smartMeterJahr - i.einspeiseErloes, 6);
  });

  it('rechnet das Jahresmodell wie das Original (feste Eingaben)', () => {
    const e = berechne(passend(), HEUTE);
    // PV 9 kWp × 950 = 8.550 kWh; Auto 15.000 km × 18/100 × 80 % = 2.160 kWh; Haushalt 3.400 kWh
    expect(e.nachher.pvErtrag).toBe(8550);
    expect(e.nachher.ev).toBe(2160);
    expect(e.nachher.last).toBe(5560);
    expect(e.nachher.preisCt).toBe(KONDITIONEN.eyondCt);
    expect(e.vorher.preisCt).toBe(KONDITIONEN.vergleichCt);
    // Bonus Auto: 2.160 kWh × 10 ct = 216 €
    expect(e.nachher.bonusTeile.auto).toBeCloseTo((2160 * KONDITIONEN.bonusAutoCt) / 100, 6);
    expect(e.hardware).toBe(KONDITIONEN.emPreis + KONDITIONEN.clPreis);
  });

  it('Bonus nur mit eyond Stromtarif; Smart Meter: Messkosten nur über Metrify, offen = Annahme Metrify', () => {
    const mitSm = berechne(passend(), HEUTE);
    expect(mitSm.nachher.bonusEuro).toBeGreaterThan(0);
    const selbst = berechne(passend({ smartMeter: 'selbst' }), HEUTE);
    expect(selbst.nachher.bonusEuro).toBe(mitSm.nachher.bonusEuro);
    expect(selbst.nachher.smartMeterJahr).toBe(0);
    expect(selbst.bonusErstesJahr).toBeLessThanOrEqual(mitSm.bonusErstesJahr);
    expect(berechne(passend({ smartMeter: 'metrify' }), HEUTE).nachher.smartMeterJahr).toBe(KONDITIONEN.meterJahr);
    expect(berechne(passend({ smartMeter: null }), HEUTE).nachher.smartMeterJahr).toBe(KONDITIONEN.meterJahr);
    const ohneTarif = berechne(passend({ wechsel: 'nein' }), HEUTE);
    expect(ohneTarif.tarifAktiv).toBe(false);
    expect(ohneTarif.nachher.bonusEuro).toBe(0);
    expect(ohneTarif.mitTarif.bonusEuro).toBeGreaterThan(0);
  });

  it('nur Hardware (ohne Tarifwechsel): kein Smart Meter nötig, keine Metrify-Kosten, kein Bonus', () => {
    for (const smartMeter of [null, 'metrify'] as const) {
      const e = berechne(passend({ wechsel: 'nein', smartMeter }), HEUTE);
      expect(e.nachher.smartMeterJahr).toBe(0);
      expect(e.bruecke.smartMeter).toBe(0);
      expect(e.nachher.bonusEuro).toBe(0);
      // Der Vergleich „mit Tarif“ braucht den Smart Meter und rechnet die Messkosten mit (offen = Annahme Metrify).
      expect(e.mitTarif.smartMeterJahr).toBe(KONDITIONEN.meterJahr);
    }
    const ohne = berechne(passend({ wechsel: 'nein', smartMeter: null }), HEUTE);
    expect(ohne.ersparnisJahr).toBeCloseTo(berechne(passend({ wechsel: 'nein', smartMeter: 'metrify' }), HEUTE).ersparnisJahr, 6);
    // Installateur-Variante unverändert: Option 1 ohne Tarifwechsel rechnet weiter mit Smart Meter über Metrify.
    expect(berechne(passend({ wechsel: null }), HEUTE, 'installateur').nachher.smartMeterJahr).toBe(KONDITIONEN.meterJahr);
  });

  it('dynamischer Stromtarif heute: keine eigene Logik, gerechnet wie ein Standardtarif', () => {
    const fest = berechne(passend({ wechsel: 'nein', ctEingabe: '32' }), HEUTE);
    const dynamisch = berechne(passend({ wechsel: 'nein', ctEingabe: '32', tarifArt: 'dynamisch' }), HEUTE);
    expect(dynamisch.ersparnisJahr).toBe(fest.ersparnisJahr);
    expect(dynamisch.vorher.netto).toBe(fest.vorher.netto);
    expect(START_ZUSTAND.tarifArt).toBe('fest');
  });

  it('Speicherbonus nur für ein kompatibles Gerät aus der Liste', () => {
    const ohneGeraet = berechne(passend({ speicher: 'ja' }), HEUTE);
    expect(ohneGeraet.nachher.bonusTeile.speicher).toBe(0);
    const geraete = { ...START_ZUSTAND.geraete, speicher: { name: 'BYD', klasse: 'kompatibel' as const } };
    expect(berechne(passend({ speicher: 'ja', geraete }), HEUTE).nachher.bonusTeile.speicher).toBe(KONDITIONEN.bonusSpeicher * 12);
  });

  it('deckelt den Bonus auf die Arbeitspreiskosten', () => {
    const geraete = { ...START_ZUSTAND.geraete, speicher: { name: 'X', klasse: 'kompatibel' as const }, wp: { name: 'Y', klasse: 'kompatibel' as const } };
    const e = berechne(passend({ kwp: 25, speicher: 'ja', speicherKwh: 20, wp: 'ja', wpKwh: 500, haushaltKwh: 1000, kmJahr: 40000, anteilZuhause: 100, geraete }), HEUTE);
    expect(e.nachher.bonusEuro).toBeLessThanOrEqual(e.nachher.arbeitskosten + 1e-9);
    for (const fall of [passend(), passend({ speicher: 'ja', geraete })]) {
      const n = berechne(fall, HEUTE).nachher;
      expect(n.bonusEuro).toBeLessThanOrEqual(n.arbeitskosten + 1e-9);
    }
  });

  it('Amortisation = Hardware / Ersparnis, ohne Ersparnis keine', () => {
    const e = berechne(passend(), HEUTE);
    expect(e.amortisationJahre).toBeCloseTo(e.hardware / e.ersparnisJahr, 1);
    const ohneNutzen = berechne(passend({ pv: 'nein', auto: 'nein', wechsel: 'nein', smartMeter: 'metrify' }), HEUTE);
    expect(ohneNutzen.ersparnisJahr).toBeLessThanOrEqual(0);
    expect(ohneNutzen.amortisationJahre).toBeNull();
  });

  it('eigener Strompreis nur im plausiblen Bereich', () => {
    expect(berechne(passend({ ctEingabe: '41,5' }), HEUTE).ct).toBe(41.5);
    expect(berechne(passend({ ctEingabe: '5' }), HEUTE).ct).toBe(KONDITIONEN.vergleichCt);
  });
});

describe('Konfigurator: Tarifwechsel relativ zum heutigen Monat', () => {
  it('Fenster beginnt im heutigen Monat und reicht sechs Monate', () => {
    expect(tarifFenster(HEUTE)).toEqual({ start: '2026-12', grenze: '2027-06' });
    expect(tarifFenster(new Date(2027, 2, 15))).toEqual({ start: '2027-03', grenze: '2027-09' });
    expect(plusMonate('2026-12', 1)).toBe('2027-01');
  });

  it('Wechsel ja: eyond Tarif, vorsichtig ab Ende des Fensters; nein oder offen: bisheriger Tarif', () => {
    const ja = berechne(passend({ wechsel: 'ja' }), HEUTE);
    expect(ja.tarifAktiv).toBe(true);
    expect(ja.nachher.preisCt).toBe(KONDITIONEN.eyondCt);
    expect(ja.wartemonate).toBe(6);
    expect(ja.wartezeitAnteil).toBe(0.5);
    expect(ja.ersparnisErstesJahr).toBeLessThan(ja.ersparnisJahr);
    for (const wechsel of ['nein', null] as const) {
      const e = berechne(passend({ wechsel }), HEUTE);
      expect(e.tarifAktiv).toBe(false);
      expect(e.nachher.preisCt).toBe(KONDITIONEN.vergleichCt);
      expect(e.wartemonate).toBe(12);
    }
  });
});

const mitHersteller = (...felder: ('pv' | 'speicher' | 'wp')[]) => {
  const g = { ...START_ZUSTAND.geraete };
  for (const f of felder) g[f] = { name: 'SMA', klasse: 'kompatibel' };
  return g;
};

describe('Konfigurator: Hersteller ist Pflicht, wenn das Gerät vorhanden ist (Kunde)', () => {
  it('vorhandene PV, Speicher und Wärmepumpe brauchen einen Hersteller', () => {
    for (const [schritt, teil] of [['pv', { pv: 'ja' }], ['speicher', { speicher: 'ja' }], ['wp', { wp: 'ja' }]] as const) {
      const ohne = passend({ ...teil, geraete: START_ZUSTAND.geraete });
      expect(frageOk(ohne, schritt, 'kunde')).toBe(false);
      expect(fehlenderHersteller(ohne, schritt)).toBe(schritt);
      const mit = { ...ohne, geraete: mitHersteller(schritt) };
      expect(frageOk(mit, schritt, 'kunde')).toBe(true);
      expect(fehlenderHersteller(mit, schritt)).toBeNull();
    }
  });

  it('vorhandener Energiemanager braucht einen Hersteller, Leerzeichen zählen nicht', () => {
    expect(frageOk(passend({ hems: 'ja', hemsHersteller: '  ' }), 'hems', 'kunde')).toBe(false);
    expect(fehlenderHersteller(passend({ hems: 'ja', hemsHersteller: '' }), 'hems')).toBe('hems');
    expect(frageOk(passend({ hems: 'ja', hemsHersteller: 'SolarManager' }), 'hems', 'kunde')).toBe(true);
  });

  it('ohne Gerät oder nur geplant bleibt der Hersteller freiwillig', () => {
    expect(frageOk(passend({ pv: 'nein' }), 'pv', 'kunde')).toBe(true);
    expect(frageOk(passend({ pv: 'plan' }), 'pv', 'kunde')).toBe(true);
    expect(frageOk(passend({ speicher: 'nein' }), 'speicher', 'kunde')).toBe(true);
    expect(frageOk(passend({ hems: 'nein' }), 'hems', 'kunde')).toBe(true);
    expect(fehlenderHersteller(passend({ pv: 'plan' }), 'pv')).toBeNull();
  });

  it('ohne Grundantwort fehlt kein Hersteller, sondern die Antwort selbst', () => {
    expect(fehlenderHersteller(passend({ pv: null }), 'pv')).toBeNull();
    expect(frageOk(passend({ pv: null }), 'pv', 'kunde')).toBe(false);
  });

  it('Kunde und Installateur nutzen dieselbe Regel', () => {
    const ohne = passend({ speicher: 'ja', hems: 'ja', hemsHersteller: '' });
    for (const s of ['speicher', 'hems'] as const) expect(frageOk(ohne, s, 'kunde')).toBe(frageOk(ohne, s, 'installateur'));
  });
});

describe('Konfigurator: Gründe und Fragen', () => {
  it('nennt die Gründe, warum es nicht passt', () => {
    expect(gruende(passend())).toEqual([]);
    expect(gruende(passend({ stellplatz: 'nein', pv: 'nein', auto: 'nein' }))).toEqual(['stellplatz', 'pv', 'auto']);
    expect(gruende(passend({ marke: 'bmw', modell: '' }))).toEqual(['marke']);
    expect(gruende(passend({ marke: 'vw', modell: '' }))).toEqual([]);
  });

  it('questionOk je Schritt', () => {
    expect(frageOk(START_ZUSTAND, 'house')).toBe(false);
    expect(frageOk({ ...START_ZUSTAND, plz: '7017', stellplatz: 'ja' }, 'house')).toBe(false);
    expect(frageOk({ ...START_ZUSTAND, plz: '70173', stellplatz: 'ja' }, 'house')).toBe(true);
    expect(frageOk({ ...START_ZUSTAND, pv: 'plan' }, 'pv')).toBe(true);
    expect(frageOk({ ...START_ZUSTAND, speicher: null }, 'speicher')).toBe(false);
    expect(frageOk({ ...START_ZUSTAND, auto: 'nein' }, 'auto')).toBe(true);
    expect(frageOk(passend({ modell: '' }), 'auto')).toBe(false);
    expect(frageOk(passend({ wallbox: null }), 'auto')).toBe(false);
    expect(frageOk(passend(), 'auto')).toBe(true);
    expect(frageOk(passend({ wp: null }), 'wp')).toBe(false);
    expect(frageOk(passend({ wp: 'ja', geraete: mitHersteller('wp') }), 'wp')).toBe(true);
    expect(frageOk(passend({ hems: null }), 'hems')).toBe(false);
    // Smart-Meter-Frage steht im Tarif-Schritt und ist nur mit Tarifwechsel Pflicht (Feedback 04.12.).
    expect(frageOk(passend({ smartMeter: null }), 'hems')).toBe(true);
    expect(frageOk(passend({ smartMeter: null }), 'tarif')).toBe(false);
    expect(frageOk(passend({ smartMeter: 'selbst' }), 'tarif')).toBe(true);
    expect(frageOk(passend({ smartMeter: null, wechsel: 'nein' }), 'tarif')).toBe(true);
    expect(START_ZUSTAND.smartMeter).toBeNull();
    expect(frageOk(passend({ hems: 'ja', hemsHersteller: '' }), 'hems')).toBe(false);
    expect(frageOk(passend({ hems: 'ja', hemsHersteller: 'SolarManager' }), 'hems')).toBe(true);
    // Tarif: Wechsel ist als Empfehlung vorausgewählt
    expect(startZustand('kunde').wechsel).toBe('ja');
    expect(startZustand('installateur').wechsel).toBeNull();
    expect(startZustand('kunde').smartMeter).toBeNull();
    expect(frageOk(passend({ wechsel: null, smartMeter: null }), 'tarif')).toBe(true);
  });

  it('Schritte: Wärmepumpe nach dem Speicher, Energiemanager nach dem E-Auto, Tarif zuletzt', () => {
    expect(SCHRITTE).toEqual(['house', 'pv', 'speicher', 'wp', 'auto', 'hems', 'tarif', 'result']);
    expect(berechne(passend({ schritt: 3 }), HEUTE).schritt).toBe('wp');
    expect(berechne(passend({ schritt: 5 }), HEUTE).fragen).toBe(7);
  });

  it('Setup-Status: kompatibel, Fahrzeug bald/in Prüfung, Gerät laut Liste nicht kompatibel', () => {
    expect(setupStatus(passend())).toBe('kompatibel');
    expect(setupStatus(passend({ modell: 'cla' }))).toBe('fahrzeugBald');
    expect(setupStatus(passend({ modell: 'other' }))).toBe('fahrzeugPruefen');
    const geraete = { ...START_ZUSTAND.geraete, pv: { name: 'X', klasse: 'nicht-kompatibel' as const } };
    expect(setupStatus(passend({ geraete }))).toBe('geraetPruefen');
    expect(setupStatus(passend({ geraete, pv: 'nein' }))).toBe('kompatibel');
  });

  it('prüft Geräte gegen die Liste', () => {
    expect(pruefeGeraet('pv', '').klasse).toBeNull();
    expect(pruefeGeraet('pv', 'Gibtsnicht XYZ 9000').klasse).toBe('nicht-gelistet');
  });
});

describe('Konfigurator: Vorbelegung und Schnittstellen', () => {
  it('belegt PV, Speicher und Smart Meter je Segment vor', () => {
    expect(vorbelegungAusUrl('?segment=hot&sm=mit')).toEqual({ pv: 'ja', speicher: 'ja', smartMeter: 'ja' });
    expect(vorbelegungAusUrl('?segment=medium&sm=ohne')).toEqual({ pv: 'ja', speicher: 'nein', smartMeter: 'metrify' });
    expect(vorbelegungAusUrl('?segment=cold')).toEqual({ pv: 'nein', speicher: 'nein' });
    expect(vorbelegungAusUrl('?segment=foo')).toEqual({});
    // Ältere Links: „ohne Smart Meter“ heißt heute Einbau in Eigenregie.
    expect(vorbelegungAusUrl('?zaehler=nein').smartMeter).toBe('selbst');
  });

  it('Vorbelegung mit Verbrauch, PV und E-Auto beantwortet den PV-Schritt und belegt das E-Auto vor', () => {
    const z = { ...START_ZUSTAND, haushaltKwh: 4500, pv: 'ja' as const, auto: 'ja' as const };
    expect(z).toMatchObject({ haushaltKwh: 4500, pv: 'ja', auto: 'ja' });
    // Beantwortet ist der Schritt, nur der Hersteller des Wechselrichters fehlt noch.
    expect(fehlenderHersteller(z, 'pv')).toBe('pv');
    expect(frageOk({ ...z, geraete: mitHersteller('pv') }, 'pv')).toBe(true);
  });

  it('erkennt den Installateur und reicht Zeitraffer-Werte geklemmt durch', () => {
    const v = vorbelegungAusUrl('?quelle=installateur&ab=6&zu=18&ziel=85&min=200');
    expect(v.empfohlenVonInstallateur).toBe(true);
    expect(v.zeitraffer).toEqual({ abfahrt: 6, rueckkehr: 18, zielAkku: 85, minAkku: 80 });
    expect(vorbelegungAusUrl('?quelle=installateur').zeitraffer).toBeUndefined();
  });

  it('liefert die Werte für die Tagessimulation', () => {
    expect(alsZeitrafferAnlage(passend({ speicher: 'ja', speicherKwh: 8, wp: 'ja', wpKwh: 2000 }))).toEqual({
      pvKwp: 9, speicherKwh: 8, hausKwhJahr: 5400, autoKwhJahr: 2160, bidi: true,
    });
    expect(alsZeitrafferAnlage(passend({ pv: 'nein', auto: 'nein' }))).toMatchObject({ pvKwp: 0, autoKwhJahr: 0, bidi: false });
  });

  it('Prüfliste nennt den Hersteller des vorhandenen Energiemanagers', () => {
    const p = berechne(passend({ hems: 'ja', hemsHersteller: 'SolarManager' }), HEUTE).pruefungen.find((x) => x.label === 'Energiemanager');
    expect(p).toMatchObject({ stand: 'pruefen' });
    expect(p?.text).toContain('SolarManager');
  });

  it('Kontext für den Energy Manager ist kurz und enthält das Ergebnis', () => {
    const f = chatFokus(passend(), berechne(passend(), HEUTE));
    expect(f).toContain('PV 9 kWp');
    expect(f).toContain('Mercedes-Benz GLC elektrisch');
    expect(f).toContain('Autarkie');
    expect(f.length).toBeLessThanOrEqual(600);
  });
});

describe('Konfigurator: Render-Smoke', () => {
  const z = (schritt: number, teil: Partial<KonfigZustand> = {}) => passend({ schritt, weitester: schritt, ...teil });

  it.each(SCHRITTE.slice(0, ERGEBNIS).map((s, i) => [s, i] as const))('Schritt %s', (_s, i) => {
    const html = renderToString(<Konfigurator vorbelegung={z(i, { speicher: 'ja', wp: 'ja', hems: 'ja' })} />);
    expect(html).toContain('id="cfg"');
    expect(html).toContain(`Schritt ${i + 1} von 7`);
    expect(html).toContain('Dein Zuhause');
  });

  it('Wärmepumpe als eigener Schritt mit Verbrauch und optionalem Kompatibilitätsfeld', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('wp'), { wp: 'ja' })} />);
    expect(html).toContain('Hast du eine Wärmepumpe?');
    expect(html).toContain('Strombedarf deiner Wärmepumpe pro Jahr');
    expect(html).toContain('Hersteller deiner Wärmepumpe');
  });

  it('Energiemanager-Schritt fragt nur das vorhandene HEMS und optional den Hersteller', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('hems'), { hems: 'ja', hemsHersteller: 'SolarManager' })} />);
    expect(html).toContain('Hast du schon einen Energiemanager?');
    expect(html).toContain('Hersteller deines Energiemanagers');
    expect(html).toContain('value="SolarManager"');
    expect(html).not.toContain('Hersteller deiner Wärmepumpe');
  });

  it('Energiemanager-Hersteller ist Pflicht: kein „Optional“, kein Pflichtfeld-Tag, Hinweis aufs Typenschild, Fehler nur nach Weiter', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('hems'), { hems: 'ja', hemsHersteller: '' })} />);
    expect(html).toContain('Hersteller deines Energiemanagers');
    expect(html).not.toContain('Optional');
    expect(html).not.toContain('lass das');
    expect(html).not.toContain('Pflichtfeld');
    expect(html).toContain('Typenschild');
    expect(html).not.toContain('Bitte gib den Hersteller deines Energiemanagers an.');
    // „Weiter“ bleibt klickbar, damit die Fehlermeldung am Feld erscheinen kann.
    expect(html).toMatch(/<button type="button" class="btn">Weiter<\/button>/);
  });

  it('Tarif-Schritt: Wechsel bis zum Termin in sechs Monaten als Empfehlung, ohne Überspringen', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'), { wechsel: startZustand('kunde').wechsel })} />);
    expect(html).toContain('Schritt 7 von 7');
    expect(html).toMatch(/Kannst du deinen Stromtarif bis \S+ \d{4} wechseln\?/);
    expect(html).toContain('eyond Home ist auf den eyond Home Stromtarif ausgelegt');
    expect(html).toMatch(/aria-pressed="true"><span class="seg-t">Ja, bis /);
    expect(html).not.toContain('Überspringen');
    expect(html).not.toContain('class="months"');
  });

  it('Smart Meter nur im Tarif-Schritt und nur mit Tarifwechsel: Ja / Nein, bei Nein Partner oder selbst', () => {
    const hems = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('hems'), { smartMeter: null })} />);
    expect(hems).not.toContain('Smart Meter');
    expect(hems).toContain('<button type="button" class="btn">Weiter</button>');

    const tarif = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'), { smartMeter: null })} />);
    expect(tarif).toContain('Hast du schon einen Smart Meter?');
    expect(tarif).toContain('Für den eyond Home Stromtarif brauchst du einen Smart Meter.');
    expect(tarif).toMatch(/<span class="seg-t">Ja<small>/);
    expect(tarif).toMatch(/<span class="seg-t">Nein<small>/);
    expect(tarif).not.toContain('Über unseren Partner Metrify');
    expect(tarif).toContain('<button type="button" class="btn" disabled="">Ergebnis ansehen</button>');

    const nein = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'), { smartMeter: 'metrify' })} />);
    expect(nein).toMatch(/aria-pressed="true"><span class="seg-t">Nein<small>/);
    for (const t of ['Über unseren Partner Metrify', 'Selbst beantragen', 'kostenfrei ein']) expect(nein).toContain(t);

    const ohneTarif = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'), { wechsel: 'nein', smartMeter: null })} />);
    expect(ohneTarif).not.toContain('Hast du schon einen Smart Meter?');
    expect(ohneTarif).toContain('Ohne den eyond Home Stromtarif brauchst du keinen Smart Meter.');
    expect(ohneTarif).toContain('<button type="button" class="btn">Ergebnis ansehen</button>');
  });

  it('Heutiger Strompreis: eingeklappt, mit Auswahl „Dynamischer Stromtarif“', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'))} />);
    expect(html).toMatch(/<details class="ux-disclosure kf-strompreis"><summary>/);
    expect(html).toContain('Dein heutiger Strompreis');
    expect(html).toContain('Dynamischer Stromtarif');
    expect(renderToString(<Konfigurator vorbelegung={z(SCHRITTE.indexOf('tarif'), { ctEingabe: '30' })} />))
      .toMatch(/<details class="ux-disclosure kf-strompreis" open="">/);
  });

  it('Zuhause: „ohne E-Auto und Wärmepumpe“ steht in der Überschrift des Verbrauchs', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(0)} />);
    expect(html).toMatch(/<label for="hh">[^<]*ohne E-Auto und Wärmepumpe/);
  });

  it('Ergebnis: ganz oben die Kompatibilität, kein Smart-Meter-Abschnitt in den Kosten', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS)} />);
    expect(html).toContain('Dein Setup ist kompatibel mit eyond Home');
    expect(html.indexOf('kf-kompatibel')).toBeLessThan(html.indexOf('r-hero'));
    expect(html).not.toContain('class="cmeter"');
    expect(html).not.toContain('class="c-hdr"');
    const bald = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS, { modell: 'cla' })} />);
    expect(bald).not.toContain('Dein Setup ist kompatibel mit eyond Home');
    expect(bald).toContain('in Kürze freigegeben');
  });

  it('Ergebnis: Haus-Karte mit Haushalt, Wärmepumpe, Heimspeicher und Energiemanager, Summen in der Leiste statt unten', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS, { speicher: 'ja', wp: 'ja' })} />);
    const haus = html.slice(html.indexOf('Dein Haus<'), html.indexOf('Dein Elektrofahrzeug'));
    for (const t of ['>Haushalt<', '>Wärmepumpe<', 'Heimspeicher, ', '>eyond Energiemanager<', 'Kosten fürs Haus']) expect(haus).toContain(t);
    expect(html).not.toContain('Laufende Kosten und Einnahmen');
    expect(html).not.toContain('class="rtotal');
    expect(html).toContain('class="kf-leiste"');
  });

  it('Ergebnis: keine Einspeisevergütung als Betrag, nur grauer EEG-Hinweis (Feedback 20261204T072439-7db441, 20261204T091542-ad063a)', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS)} />);
    expect(html).not.toContain('Vergütung für eingespeisten');
    expect(html).not.toContain('und Einspeisung');
    expect(html).toContain('Deine EEG-Einspeisevergütung bekommst du weiter.');
  });

  it('Ergebnis: wiederkehrende Preise pro Jahr, kein Umschalter Monatlich (Feedback 20261204T072536-cf6934)', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS, { speicher: 'ja', wp: 'ja' })} />);
    const ergebnis = html.slice(html.indexOf('id="kf-kosten"'), html.indexOf('id="kf-handoff"'));
    expect(ergebnis).not.toContain('pro Monat');
    expect(ergebnis).not.toContain('Monatlich');
    expect(ergebnis).toContain(`${ganz(KONDITIONEN.hemsMonat * 12)} €</b><span>pro Jahr`);
    expect(ergebnis).toContain(`${ganz(KONDITIONEN.grundpreis * 12)} €</b><span>Grundpreis pro Jahr`);
  });

  it('Ergebnis betont bidirektionales Laden (Feedback 20261204T091945-bd6fb8, 20261204T092008-6a3810)', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS)} />);
    expect(html).toContain('Mit bidirektionalem Laden wird dein Zuhause deutlich unabhängiger.');
    expect(html).toContain('Lädt dein Auto bidirektional und holt Strom zurück ins Haus');
  });

  it('Ergebnis-Hero: grün = bezahlte kWh, grau = weniger als heute, ohne Kleingedrucktes', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS)} />);
    expect(html).toContain('bezahlst du noch');
    expect(html).toContain('weniger als heute');
    for (const t of ['Gesamtverbrauch', 'eigener PV-Strom, auch über dein Auto', 'Aufschlüsselung ansehen', 'Wie wir genau rechnen']) expect(html).not.toContain(t);
  });

  it('Ergebnis ohne Tarifwechsel: voller Nutzen mit dem eyond Home Stromtarif', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS, { wechsel: 'nein' })} />);
    expect(html).toContain('Den vollen Nutzen bringt eyond Home mit dem eyond Home Stromtarif');
    expect(html).not.toContain('Optional, wechselbar');
  });

  it('Ergebnis ohne Simulation', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS)} />);
    expect(html).toContain('Autarkie');
    expect(html).toContain('Deine Stromkosten im Detail');
    expect(html).not.toContain('id="kf-setup"');
    expect(html).toContain('So geht es weiter');
    // Chat ist nicht im Ergebnis eingebettet (schwebender Knopf, im Nutzertest abgeschaltet).
    expect(html).not.toContain('Frag den Energy Manager');
    expect(html).not.toContain('aria-label="Nachricht"');
    expect(html).not.toContain('Dein Tag mit eyond Home');
  });

  it('Ergebnis mit Simulation bekommt Anlage und Zeitraffer-Werte', () => {
    let erhalten: unknown;
    const html = renderToString(
      <Konfigurator vorbelegung={z(ERGEBNIS, { zeitraffer: { abfahrt: 6 } })}
        simulation={(anlage, einstellungen) => { erhalten = { anlage, einstellungen }; return <p>SIMULATION</p>; }} />,
    );
    expect(html).toContain('id="kf-simulation"');
    expect(html).toContain('SIMULATION');
    expect(erhalten).toMatchObject({ anlage: { pvKwp: 9, bidi: true }, einstellungen: { abfahrt: 6 } });
  });

  it('Alternativ-Ansicht, wenn es nicht passt', () => {
    const html = renderToString(<Konfigurator vorbelegung={z(ERGEBNIS, { pv: 'nein', marke: 'bmw' })} simulation={() => <p>SIMULATION</p>} />);
    expect(html).toContain('Für dein Zuhause gibt es einen anderen Weg.');
    expect(html).toContain('Keine PV-Anlage');
    expect(html).toContain('BMW noch nicht unterstützt');
    expect(html).not.toContain('SIMULATION');
  });

  it('zeigt die Empfehlung durch den Installateur', () => {
    expect(renderToString(<Konfigurator vorbelegung={{ empfohlenVonInstallateur: true }} />)).toContain('Empfohlen von deinem Installateur');
  });
});

describe('Konfigurator: Link zur Konfiguration (QR-Code)', () => {
  const voll = passend({
    schritt: ERGEBNIS, weitester: ERGEBNIS, personen: 4, haushaltKwh: 4100, kwp: 11.5, speicher: 'ja', speicherKwh: 7.5,
    kmJahr: 22000, anteilZuhause: 65, wallbox: 'ja', hems: 'ja', hemsHersteller: 'SolarManager', wp: 'ja', wpKwh: 4200, smartMeter: 'metrify',
    tarifArt: 'dynamisch', ctEingabe: '34,5', grundpreisEingabe: '12', empfohlenVonInstallateur: true, zeitraffer: { abfahrt: 6, rueckkehr: 18, zielAkku: 90, minAkku: 20 },
    geraete: { pv: pruefeGeraet('pv', 'SMA'), speicher: pruefeGeraet('speicher', 'BYD'), wp: pruefeGeraet('wp', 'Vaillant') },
  });
  const zurueck = (z: KonfigZustand) => {
    const url = new URL(konfigLink(z, 'https://beispiel.test/'));
    return { url, z: { ...START_ZUSTAND, ...vorbelegungAusUrl(url.search) } };
  };

  it('Round-Trip: Zustand → Link → Vorbelegung ergibt dieselben Werte', () => {
    const { url, z } = zurueck(voll);
    expect(url.origin + url.pathname + url.hash).toBe('https://beispiel.test/eyond-home/home-check/');
    expect(z).toEqual(voll);
  });

  it('Round-Trip für andere Marke, geplante PV, Wechsel offen oder nein', () => {
    for (const wechsel of ['ja', 'nein'] as const) {
      const z0 = passend({ schritt: ERGEBNIS, weitester: ERGEBNIS, pv: 'plan', auto: 'bald', marke: 'other', markeAndere: 'Polestar', modell: '', wechsel, smartMeter: 'selbst' });
      expect(zurueck(z0).z).toEqual(z0);
    }
  });

  it('Hersteller des Energiemanagers nur mit vorhandenem HEMS im Link', () => {
    const url = konfigLink(passend({ hems: 'nein', hemsHersteller: 'Alt' }), 'https://beispiel.test');
    expect(url).not.toContain('hemsx');
    expect(vorbelegungAusUrl('?hems=ja&hemsx=SolarManager')).toEqual({ hems: 'ja', hemsHersteller: 'SolarManager' });
  });

  it('enthält keine E-Mail und springt nur mit vollständigen Angaben ins Ergebnis', () => {
    expect(konfigLink(voll, 'https://beispiel.test')).not.toMatch(/@|mail/i);
    const halb = vorbelegungAusUrl('?ansicht=ergebnis&pv=ja&kwp=12');
    expect(halb).toEqual({ pv: 'ja', kwp: 12 });
  });

  it('klemmt und verwirft manipulierte Werte', () => {
    expect(vorbelegungAusUrl('?kwp=999&hh=abc&pv=vielleicht&plz=12&marke=tesla&km=1&wechsel=monat&hems=unbekannt&ct=<b>')).toEqual({ kwp: 25, kmJahr: 5000 });
  });
});

describe('Konfigurator: Druckblatt', () => {
  const z = passend({ schritt: ERGEBNIS, weitester: ERGEBNIS, modell: 'cla', kmJahr: 22000 });
  const e = berechne(z, HEUTE);
  const link = konfigLink(z, 'https://beispiel.test');
  const html = renderToString(<Druckblatt z={z} e={e} link={link} datum={HEUTE} />);

  it('zeigt Angaben, Ergebnis, Preise, Hinweise, Freifeld und QR-Code mit Link', () => {
    expect(html).toContain('eyond Home – dein Home-Check');
    expect(html).toContain('3. Dezember 2026');
    expect(html).toContain('Vorläufiger Check');
    expect(html).toContain('70173');
    expect(html).toContain('Mercedes-Benz CLA elektrisch');
    expect(html).toContain('22.000 km');
    expect(html).toContain(`${ganz(Math.abs(e.ersparnisJahr))} €`);
    expect(html).toContain(`${ganz(KONDITIONEN.clPreis)} € einmalig`);
    expect(html).toContain(`${ganz(e.hardware)} €`);
    expect(html).toContain('Bald verfügbar');
    expect(html).toContain('Wärmepumpe');
    expect(html).toContain('Energiemanager');
    expect(html).toContain('Wechsel bis Juni 2027');
    expect(html).toContain('Dein Installateur');
    expect(html).toContain('Code scannen und deine Konfiguration online öffnen');
    expect(html).toContain('<svg');
    expect(html).toContain(link.replace(/&/g, '&amp;'));
  });

  it('nennt die Gründe, wenn es nicht passt', () => {
    const zn = passend({ schritt: ERGEBNIS, pv: 'nein' });
    const h = renderToString(<Druckblatt z={zn} e={berechne(zn, HEUTE)} link={link} datum={HEUTE} />);
    expect(h).toContain('Keine PV-Anlage');
    expect(h).not.toContain('Empfohlenes Setup');
  });

  it('Ergebnis der Kunden-Variante hat keinen Knopf zum Drucken und keine Prüfliste, dafür „Angebot vormerken“', () => {
    const h = renderToString(<Konfigurator vorbelegung={z} />);
    expect(h).not.toContain('Als PDF speichern oder drucken');
    expect(h).not.toContain('Was dein Installateur noch prüft');
    expect(h).toContain('Angebot vormerken');
    expect(h).toContain('Wir schicken dir dein Angebot per E-Mail zu.');
    // Kundenversion des Druckblatts über „Angebot als PDF speichern“ in der Leiste
    expect(h).toContain('Angebot als PDF speichern');
  });
});

describe('Konfigurator: Ergebnis nur Hardware (ohne Tarifwechsel)', () => {
  const z = passend({ schritt: ERGEBNIS, weitester: ERGEBNIS, wechsel: 'nein', smartMeter: 'metrify' });
  const e = berechne(z, HEUTE);

  it('keine Smart-Meter-Kosten, Smart Meter nur als Voraussetzung für einen späteren Tarif', () => {
    const html = renderToString(<Konfigurator vorbelegung={z} />);
    expect(html).not.toContain('Smart Meter über Metrify');
    expect(html).toContain('Dafür brauchst du einen Smart Meter.');
    expect(html).not.toContain('dazu Smart Meter und eyond Home Stromtarif');
    expect(chatFokus(z, e)).toContain('Smart Meter: nicht nötig ohne Tarifwechsel');
  });

  it('Druckblatt ohne Metrify-Zeile', () => {
    const h = renderToString(<Druckblatt z={z} e={e} link="https://beispiel.test" datum={HEUTE} />);
    expect(h).not.toContain('Smart Meter über Metrify');
    expect(h).toContain('Nicht nötig ohne Tarifwechsel');
  });
});
