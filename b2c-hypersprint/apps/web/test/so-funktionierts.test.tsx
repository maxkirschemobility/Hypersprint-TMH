import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SoFunktionierts, { SCHRITTE } from '../components/eyond-home/SoFunktionierts';
import SoFunktioniertsSimulation, { SIM_EINSTELLUNGEN, SIM_ZEITEN } from '../components/eyond-home/SoFunktioniertsSimulation';
import { BuehneBei } from '../components/zeitraffer/Abspieler';
import { dunkelheit, simuliere, sonnenstand, status, stundeBei, uhrBei } from '../lib/zeitraffer';

describe('So funktioniert\'s mit vier Standbildern', () => {
  const tag = simuliere(SIM_EINSTELLUNGEN);
  const bei = (i: number) => status(stundeBei(tag, SIM_ZEITEN[i]));

  it('je Schritt ein Standbild, dessen Stromflüsse zum Text passen (echte Simulation)', () => {
    expect(SIM_ZEITEN).toHaveLength(SCHRITTE.length);
    const [verbinden, sonne, zurueck, bonus] = SIM_ZEITEN.map((t) => stundeBei(tag, t));
    // 01 Verbinden: Auto zu Hause, die Sonne versorgt Haus und Auto.
    expect(verbinden.zuhause).toBe(true);
    expect(verbinden.pvKw).toBeGreaterThan(verbinden.hausKw);
    expect(verbinden.ladenKw).toBeGreaterThan(0);
    // 02 Sonne nutzen: Überschuss lädt das Auto, kein Netzbezug.
    expect(bei(1)).toBe('Lädt mit Sonnenstrom');
    expect(sonne.quelle).toBe('pv');
    expect(sonne.netzKw).toBeLessThanOrEqual(0);
    // 03 Zurückgeben: dunkel, das Auto deckt das Haus, nichts geht ins Netz.
    expect(bei(2)).toBe('Auto versorgt das Haus');
    expect(dunkelheit(uhrBei(SIM_ZEITEN[2]), SIM_EINSTELLUNGEN.saison)).toBeGreaterThanOrEqual(0.9);
    expect(sonnenstand(uhrBei(SIM_ZEITEN[2]), SIM_EINSTELLUNGEN.saison)).toBeNull();
    expect(zurueck.pvKw).toBe(0);
    expect(zurueck.entladenKw).toBeCloseTo(zurueck.hausKw);
    expect(zurueck.netzKw).toBe(0);
    // 04 Bonus: das Auto lädt zu Hause (nachts günstig aus dem Netz).
    expect(bonus.zuhause).toBe(true);
    expect(bei(3)).toBe('Lädt günstig aus dem Netz');
    expect(bonus.ladenKw).toBeGreaterThan(0);
  });

  it('die Schritte laufen chronologisch durch einen Tag: Sonne wandert nur in eine Richtung', () => {
    for (let i = 1; i < SIM_ZEITEN.length; i++) expect(SIM_ZEITEN[i]).toBeGreaterThan(SIM_ZEITEN[i - 1]);
    const stand = SIM_ZEITEN.map((t) => sonnenstand(uhrBei(t), SIM_EINSTELLUNGEN.saison));
    expect(stand[0]).not.toBeNull();
    expect(stand[1]!).toBeGreaterThan(stand[0]!);
    expect(stand.slice(2)).toEqual([null, null]);
    expect(dunkelheit(uhrBei(SIM_ZEITEN[0]), SIM_EINSTELLUNGEN.saison)).toBe(0);
    expect(dunkelheit(uhrBei(SIM_ZEITEN[1]), SIM_EINSTELLUNGEN.saison)).toBe(0);
  });

  it('jedes Standbild zeigt seine feste Uhrzeit (12:00, 14:00, 22:30, 02:30)', () => {
    const uhren = SCHRITTE.map((_, i) => renderToString(<SoFunktioniertsSimulation schritt={i} />).match(/data-uhr="([^"]+)"/)?.[1]);
    expect(uhren).toEqual(['12:00', '14:00', '22:30', '02:30']);
  });

  it('zeigt nur die Bühne mit Stromflüssen: ohne Uhrzeit, Strompreis, Zeitleiste, Zähler und Play-Knopf', () => {
    const html = renderToString(<SoFunktionierts />);
    expect(html).toContain('class="zr-buehne"');
    for (const weg of ['zr-uhr', 'zr-preis', 'zr-leiste', 'how-sim-leiste', 'gespart bis', 'Simulation abspielen', 'hw-bonus', 'Akku', 'hw-svg']) {
      expect(html).not.toContain(weg);
    }
  });

  it('„So funktioniert\'s“ als Eyebrow, Schritt-Titel als Überschrift, Stepper unter dem Text, kein Zähler', () => {
    const html = renderToString(<SoFunktionierts />);
    expect(html).toMatch(/<p class="sys-kick how-kick" id="how-title">So funktioniert(&#x27;|')s<\/p>/);
    expect(html).toContain('aria-labelledby="how-title"');
    expect(html).toContain(`<h2 class="h2">${SCHRITTE[0].t}</h2>`);
    expect(html.indexOf('role="tabpanel"')).toBeLessThan(html.indexOf('role="tablist"'));
    expect(html).not.toMatch(/0\d \/ 0\d/);
    expect(html).toContain('aria-label="Schritt 1 von 4: Verbinden"');
  });

  it('Bühne im Zeitraffer und Portal-Check behält Uhrzeit, Strompreis und Werte (Standard)', () => {
    const t = SIM_ZEITEN[1];
    const voll = renderToString(<BuehneBei tag={tag} e={SIM_EINSTELLUNGEN} t={t} />);
    expect(voll).toContain('zr-uhr');
    expect(voll).toContain('Strompreis jetzt');
    expect(voll).toContain(' kW');
    const nur = renderToString(<BuehneBei tag={tag} e={SIM_EINSTELLUNGEN} t={t} nurBuehne />);
    expect(nur).toContain('zr-fluss');
    expect(nur).not.toContain('zr-uhr');
    expect(nur).not.toContain('Strompreis jetzt');
    expect(nur).not.toContain(' kW');
  });

  it('„Jetzt berechnen“ führt direkt auf den Home-Check statt auf den alten Anker', () => {
    const html = renderToString(<SoFunktionierts />);
    expect(html).toMatch(/<a class="btn how-cta" href="\/eyond-home\/home-check\/">Jetzt berechnen<\/a>/);
    expect(html).not.toContain('href="#konfigurator"');
  });
});
