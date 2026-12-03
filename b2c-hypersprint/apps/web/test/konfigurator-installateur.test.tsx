import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Druckblatt } from '../components/konfigurator/Druckblatt';
import Konfigurator from '../components/konfigurator/Konfigurator';
import { VarianteKontext } from '../components/konfigurator/variante';
import { KONDITIONEN } from '../lib/konditionen';
import {
  ERGEBNIS, SCHRITTE, START_ZUSTAND, berechne, ergebnisIndex, ganz, installateurOptionen, konfigLink, mitStandardtarif, pruefeGeraet, schritteFuer,
  vorbelegungAusUrl, type KonfigZustand,
} from '../lib/konfigurator';

const HEUTE = new Date(2026, 11, 3);
const ENDE = ergebnisIndex('installateur');

/** Passendes Setup mit Tarifangaben, die in der Installateur-Variante nicht zählen dürfen. */
const passend = (teil: Partial<KonfigZustand> = {}): KonfigZustand => ({
  ...START_ZUSTAND,
  plz: '70173', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'ja', speicherKwh: 8, auto: 'ja', marke: 'mercedes', modell: 'glc', wallbox: 'nein',
  hems: 'nein', wp: 'ja', smartMeter: 'ja', wechsel: 'ja', ctEingabe: '45', grundpreisEingabe: '20',
  geraete: { pv: pruefeGeraet('pv', 'SMA'), speicher: pruefeGeraet('speicher', 'BYD'), wp: pruefeGeraet('wp', 'Vaillant') },
  ...teil,
});

const inst = (teil: Partial<KonfigZustand> = {}) =>
  renderToString(<Konfigurator variante="installateur" vorbelegung={passend({ schritt: ENDE, weitester: ENDE, ...teil })} />);

/** Typische Endkunden-Formulierungen, die Installateure nicht sehen sollen. */
const KUNDENSPRACHE = [
  'Dein Home-Check', 'Dein Zuhause', 'Dein Setup', 'Dein Ergebnis', 'dein Installateur', 'Dein Installateur', 'deinem Installateur',
  'Fährst du', 'Hast du', 'Ich fahre', 'Wir zeigen dir', 'deiner Nähe', 'Sag mir Bescheid', 'E-Mail', 'Frag den Energy Manager',
  'So geht es weiter', 'Passende Angebote für dich', 'Würdest du deinen Stromtarif wechseln', 'prüfen wir für dich',
];

describe('Installateur-Variante: Schritte', () => {
  it('hat sechs Fragen ohne Tarif, das Ergebnis folgt direkt', () => {
    expect(schritteFuer('installateur')).toEqual(['house', 'pv', 'speicher', 'wp', 'auto', 'hems', 'result']);
    expect(ENDE).toBe(6);
    expect(schritteFuer()).toEqual(SCHRITTE);
    expect(ergebnisIndex()).toBe(ERGEBNIS);
  });

  it('zählt „Schritt x von 6“, Fortschritt ohne Lücke, Schritt 6 führt ins Ergebnis', () => {
    const e5 = berechne(passend({ schritt: 5 }), HEUTE, 'installateur');
    expect(e5.schritt).toBe('hems');
    expect(e5.fragen).toBe(6);
    expect(e5.fortschritt).toBe(83);
    const e6 = berechne(passend({ schritt: 6 }), HEUTE, 'installateur');
    expect(e6.schritt).toBe('result');
    expect(e6.fortschritt).toBe(100);
    // Kundenvariante: Tarif als siebte Frage
    expect(berechne(passend({ schritt: 6 }), HEUTE).schritt).toBe('tarif');
    expect(berechne(passend({ schritt: 6 }), HEUTE).fragen).toBe(7);
  });

  it.each([0, 1, 2, 3, 4, 5])('Schritt %i rendert ohne Tarif im Stepper', (i) => {
    const html = inst({ schritt: i, weitester: i, hems: 'ja' });
    expect(html).toContain(`Schritt ${i + 1} von 6`);
    expect(html).not.toContain('>Tarif<');
    expect(html).toContain('Haus deines Kunden');
    for (const s of KUNDENSPRACHE) expect(html, s).not.toContain(s);
  });

  it('Schritt 6 hat „Ergebnis ansehen“ statt „Weiter“', () => {
    expect(inst({ schritt: 5, weitester: 5 })).toContain('Ergebnis ansehen');
  });

  it('spricht den Installateur an', () => {
    expect(inst({ schritt: 0, weitester: 0 })).toContain('Wo steht das Haus deines Kunden?');
    expect(inst({ schritt: 3, weitester: 3 })).toContain('Hat dein Kunde eine Wärmepumpe?');
    expect(inst({ schritt: 4, weitester: 4 })).toContain('Welches Fahrzeug fährt dein Kunde?');
    expect(inst({ schritt: 5, weitester: 5, hems: 'ja' })).toContain('Hersteller des Energiemanagers');
    expect(inst({ schritt: 1, weitester: 1 })).toContain('der Wechselrichter deines Kunden');
  });

  it('ohne E-Mail-Benachrichtigung bei nicht unterstützten Fahrzeugen und unbekannten Geräten', () => {
    const html = inst({ schritt: 4, weitester: 4, marke: 'bmw' });
    expect(html).toContain('Für BMW können wir das Laden in beide Richtungen noch nicht anbieten');
    expect(html).not.toMatch(/Bescheid|E-Mail/);
    const geraet = inst({ schritt: 1, weitester: 1, geraete: { ...passend().geraete, pv: pruefeGeraet('pv', 'Unbekannt GmbH') } });
    expect(geraet).toContain('steht noch nicht in unserer Liste');
    expect(geraet).not.toMatch(/Bescheid|E-Mail/);
  });
});

describe('Installateur-Variante: Standardtarif', () => {
  it('ignoriert Tarifangaben und rechnet mit den Startwerten', () => {
    const mit = berechne(passend({ schritt: ENDE }), HEUTE, 'installateur');
    const standard = berechne(passend({ schritt: ENDE, smartMeter: 'metrify', wechsel: null, ctEingabe: '', grundpreisEingabe: '' }), HEUTE, 'installateur');
    expect(mit.ersparnisJahr).toBe(standard.ersparnisJahr);
    expect(mit.tarifAktiv).toBe(false);
    expect(mit.ct).toBe(KONDITIONEN.vergleichCt);
    const z = mitStandardtarif(passend());
    expect(z).toMatchObject({ smartMeter: START_ZUSTAND.smartMeter, wechsel: null, ctEingabe: '', grundpreisEingabe: '' });
  });

  it('Prüfliste in Installateur-Sicht, Kundenausgabe unverändert', () => {
    const i = berechne(passend(), HEUTE, 'installateur').pruefungen;
    const k = berechne(passend(), HEUTE).pruefungen;
    expect(i.find((p) => p.label === 'Wallbox')?.text).toContain('prüfst du vor Ort');
    expect(k.find((p) => p.label === 'Wallbox')?.text).toBe('ChargeLine BiDi vorgesehen. Montageort und Leitungsweg prüft dein Installateur.');
    expect(i.find((p) => p.label === 'PV-Anlage')?.stand).toBe('ok');
    expect(i.find((p) => p.label === 'Wallbox')?.stand).toBe('neu');
  });
});

describe('Installateur-Variante: Optionen gegenüber Grundversorgung', () => {
  it('Option 1 ist die Hardware ohne Tarif, wie bisher gerechnet', () => {
    const v = installateurOptionen(passend(), HEUTE);
    const e = berechne(passend(), HEUTE, 'installateur');
    expect(v.basis).toEqual({ ct: KONDITIONEN.vergleichCt, grundpreis: KONDITIONEN.vergleichGrundpreis });
    expect(v.hardware.ersparnisJahr).toBe(e.ersparnisJahr);
    expect(v.hardware.amortisationJahre).toBe(e.amortisationJahre);
    expect(v.hardware.autarkie).toBe(e.nachher.autarkie);
    expect(v.hardware.bonusJahr).toBe(0);
  });

  it('Option 2 mit eyond Stromtarif spart bei Standardannahmen mehr als Option 1', () => {
    for (const z of [passend(), { ...START_ZUSTAND, plz: '70173', stellplatz: 'ja' as const, pv: 'ja' as const, auto: 'ja' as const, marke: 'mercedes', modell: 'glc', wallbox: 'nein' as const, hems: 'nein' as const }]) {
      const v = installateurOptionen(z, HEUTE);
      expect(v.mitTarif.ersparnisJahr).toBeGreaterThan(v.hardware.ersparnisJahr);
      expect(v.mehrProJahr).toBe(Math.round(v.mitTarif.ersparnisJahr) - Math.round(v.hardware.ersparnisJahr));
      expect(v.mitTarif.amortisationJahre!).toBeLessThan(v.hardware.amortisationJahre!);
      expect(v.mitTarif.bonusJahr).toBeGreaterThan(0);
    }
  });

  it('Tarifangaben des Kunden zählen in keiner Option', () => {
    const a = installateurOptionen(passend(), HEUTE);
    const b = installateurOptionen(passend({ wechsel: null, ctEingabe: '', grundpreisEingabe: '', smartMeter: 'metrify' }), HEUTE);
    expect(a).toEqual(b);
  });
});

describe('Installateur-Variante: Ergebnis', () => {
  const html = inst();

  it('zeigt zuerst das Hardware-Setup, dann Prüfliste und Richtwert mit zwei Optionen', () => {
    expect(html).toContain('Empfohlenes Setup für deinen Kunden');
    expect(html).toContain('ChargeLine BiDi');
    expect(html).toContain(`${ganz(KONDITIONEN.clPreis)} €`);
    expect(html).toContain('Beim Kunden vorhanden');
    expect(html).toContain('Das prüfst du vor Ort');
    expect(html).toContain('Laut Liste kompatibel');
    expect(html).toContain('Ersparnis-Richtwert gegenüber dem bisherigen Setup');
    expect(html.indexOf('Empfohlenes Setup')).toBeLessThan(html.indexOf('Ersparnis-Richtwert'));
    expect(html).toContain('Grundversorgung (Annahme)');
    expect(html).toContain('Option 1: Vehicle-to-Home Lösung');
    expect(html).toContain('Option 2: Vehicle-to-Home Lösung + eyond Home Stromtarif');
    expect(html).toContain('Add-on');
    expect(html).toContain('vorläufig');
    const v = installateurOptionen(passend(), HEUTE);
    expect(html).toContain(`${ganz(v.hardware.ersparnisJahr)} €`);
    expect(html).toContain(`${ganz(v.mitTarif.ersparnisJahr)} €`);
    expect(html).toContain(`+ ${ganz(v.mehrProJahr)} € pro Jahr gegenüber Option 1`);
    expect(html.indexOf('Option 1')).toBeLessThan(html.indexOf('Option 2'));
    expect(html).toContain('Angaben zum Kunden');
    expect(html).toContain('Als PDF speichern oder drucken');
  });

  it('ohne Tarif-Abschluss, Kostenaufstellung, Chat und Endkunden-Texte', () => {
    expect(html).not.toContain('Deine Stromkosten im Detail');
    expect(html).not.toContain('Stromtarif und Smart Meter');
    for (const s of KUNDENSPRACHE) expect(html, s).not.toContain(s);
  });

  it('Alternativ-Ansicht ohne Angebote und ohne E-Mail', () => {
    const h = inst({ pv: 'nein' });
    expect(h).toContain('Bidirektionales Laden passt bei diesem Kunden noch nicht.');
    expect(h).toContain('Keine PV-Anlage');
    expect(h).not.toContain('Passende Angebote');
    expect(h).not.toMatch(/E-Mail|Bescheid/);
  });
});

describe('Installateur-Variante: Druckblatt und QR-Link', () => {
  const z = passend({ schritt: ENDE, weitester: ENDE });
  const e = berechne(z, HEUTE, 'installateur');
  const link = konfigLink(z, 'https://beispiel.test', 'installateur');
  const html = renderToString(
    <VarianteKontext.Provider value="installateur"><Druckblatt z={z} e={e} link={link} datum={HEUTE} /></VarianteKontext.Provider>,
  );

  it('Texte in Installateur-Sicht mit Freifeld und Richtwert', () => {
    expect(html).toContain('eyond Home – Kompatibilitäts-Check für deinen Kunden');
    expect(html).toContain('Angaben zum Kunden');
    expect(html).toContain('Empfehlung');
    expect(html).toContain('Das prüfst du vor Ort');
    expect(html).toContain('Betrieb / Stempel');
    expect(html).toContain('Grundversorgung (Annahme)');
    expect(html).toContain('Option 1: Vehicle-to-Home Lösung');
    expect(html).toContain('Option 2: Vehicle-to-Home Lösung + eyond Home Stromtarif');
    expect(html).toContain(`+ ${ganz(installateurOptionen(z, HEUTE).mehrProJahr)} € pro Jahr gegenüber Option 1`);
    expect(html).not.toContain('>Stromtarif<');
    expect(html).not.toContain('Dein Installateur');
    expect(html).not.toContain('deine Konfiguration');
  });

  it('QR-Link führt den Kunden in den öffentlichen Konfigurator, mit Standardtarif und ohne Portal', () => {
    const url = new URL(link);
    expect(url.pathname).toBe('/eyond-home/home-check/');
    expect(url.hash).toBe('');
    expect(link).not.toContain('partner');
    const zurueck = vorbelegungAusUrl(url.search);
    expect(zurueck.empfohlenVonInstallateur).toBe(true);
    expect(zurueck.ctEingabe ?? '').toBe('');
    expect(zurueck.smartMeter).toBe(START_ZUSTAND.smartMeter);
    expect(html).toContain(link.replace(/&/g, '&amp;'));
  });
});

describe('Installateur: Kompatibilität vor dem Weiter', () => {
  it('vorhandene PV braucht in beiden Varianten einen Hersteller', async () => {
    const { frageOk, START_ZUSTAND } = await import('../lib/konfigurator');
    const ohne = { ...START_ZUSTAND, pv: 'ja' as const };
    expect(frageOk(ohne, 'pv', 'kunde')).toBe(false);
    expect(frageOk(ohne, 'pv', 'installateur')).toBe(false);
    const mit = { ...ohne, geraete: { ...START_ZUSTAND.geraete, pv: { ...START_ZUSTAND.geraete.pv, name: 'SMA' } } };
    expect(frageOk(mit, 'pv', 'installateur')).toBe(true);
    expect(frageOk({ ...START_ZUSTAND, pv: 'nein' as const }, 'pv', 'installateur')).toBe(true);
  });
});
