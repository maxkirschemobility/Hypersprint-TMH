import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ZeitrafferPage from '../app/zeitraffer/page';
import Schritte from '../components/zeitraffer/Schritte';
import ZeitrafferAnsicht from '../components/zeitraffer/ZeitrafferAnsicht';
import ZeitrafferModi from '../components/zeitraffer/ZeitrafferModi';
import { PREIS_SCHWELLE_CT, START, momente, preisStufe, preisText, simuliere, type Einstellungen } from '../lib/zeitraffer';

/** Ein Cent-Wert im Text, z. B. „46 ct/kWh“ oder „36 ct“. */
const CENT = /\bct\b|ct\/kWh/;

const FAELLE: Einstellungen[] = [
  START,
  { ...START, saison: 'sommer' },
  { ...START, unterwegs: false },
  { ...START, anlage: { pvKwp: 12, speicherKwh: 10, hausKwhJahr: 5000, autoKwhJahr: 3000, bidi: true } },
  { ...START, saison: 'sommer', anlage: { pvKwp: 8, speicherKwh: 0, hausKwhJahr: 4000, autoKwhJahr: 2000, bidi: false } },
  { ...START, anlage: { pvKwp: 0, speicherKwh: 0, hausKwhJahr: 4000, autoKwhJahr: 3000, bidi: true } },
];

describe('Preisstufe statt Cent-Werten', () => {
  it('Schwelle 30 ct: bis einschließlich günstig, darüber teuer', () => {
    expect(PREIS_SCHWELLE_CT).toBe(30);
    expect(preisStufe(30)).toBe('guenstig');
    expect(preisStufe(30.1)).toBe('teuer');
    expect(preisStufe(12)).toBe('guenstig');
    expect(preisStufe(46)).toBe('teuer');
    expect(preisText(46)).toBe('Strom ist gerade teuer');
    expect(preisText(25)).toBe('Strom ist gerade günstig');
  });

  it('Schritt-für-Schritt-Texte nennen keine Strompreise in Cent', () => {
    for (const e of FAELLE) {
      for (const m of momente(simuliere(e), e)) {
        expect(m.text, m.titel).not.toMatch(CENT);
        expect(m.titel).not.toMatch(CENT);
      }
    }
  });

  it('Schritt für Schritt: kein „ct“ auf Bühne und Text, Preis als teuer/günstig', () => {
    for (const e of FAELLE) {
      const tag = simuliere(e);
      const liste = momente(tag, e);
      liste.forEach((_, i) => {
        const html = renderToString(<Schritte tag={tag} e={e} momente={liste} index={i} setIndex={() => {}} />);
        expect(html).not.toMatch(CENT);
        expect(html).toMatch(/Strom ist gerade (teuer|günstig)/);
      });
    }
  });

  it('Simulation, Kompakt-, Kunden- und Seitenansicht ohne „ct“', () => {
    const htmls = [
      renderToString(<ZeitrafferModi />),
      renderToString(<ZeitrafferModi anlage={FAELLE[3].anlage} kompakt />),
      renderToString(<ZeitrafferAnsicht kunde start={START} />),
      renderToString(<ZeitrafferPage />),
    ];
    for (const html of htmls) {
      expect(html).not.toMatch(CENT);
      expect(html).toContain('Strompreis jetzt');
    }
    expect(htmls[0]).toContain('zr-schwelle');
  });
});
