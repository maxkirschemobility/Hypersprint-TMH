import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Details } from '../components/konfigurator/Ergebnis';
import { ERGEBNIS, START_ZUSTAND, berechne, type KonfigZustand } from '../lib/konfigurator';

const HEUTE = new Date(2026, 11, 3);
const z: KonfigZustand = {
  ...START_ZUSTAND, schritt: ERGEBNIS,
  plz: '70173', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'nein', auto: 'ja', marke: 'mercedes', modell: 'glc', wallbox: 'nein',
  hems: 'nein', wp: 'nein', smartMeter: 'ja', wechsel: 'ja',
};

describe('Ergebnis: Dein Elektrofahrzeug', () => {
  it('zeigt keine Grundpreis-Zeile beim Fahrzeugstrom, der Haushalt behält sie', () => {
    const h = renderToString(<Details z={z} e={berechne(z, HEUTE)} setze={() => {}} />);
    const start = h.indexOf('Dein Elektrofahrzeug');
    expect(start).toBeGreaterThan(0);
    const auto = h.slice(start, h.indexOf('Laufende Kosten', start));
    expect(auto).toContain('Gesamtpreis ohne Bonus');
    expect(auto).not.toContain('Grundpreis<');
    expect(auto).not.toContain('+ Grundpreis');
    expect(h.slice(0, start)).toContain('+ Grundpreis');
  });
});
