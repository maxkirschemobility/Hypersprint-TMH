import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SoFunktionierts, { SCHRITTE } from '../components/eyond-home/SoFunktionierts';
import { SIM_EINSTELLUNGEN, SIM_ZEITEN } from '../components/eyond-home/SoFunktioniertsSimulation';
import { weiter } from '../components/zeitraffer/useWiedergabe';
import { simuliere, status, stundeBei } from '../lib/zeitraffer';

describe('weiter (Wiedergabe)', () => {
  it('ohne Schleife hält der Tag bei 24 an', () => {
    expect(weiter(23.5, 1, false)).toEqual({ t: 24, ende: true });
    expect(weiter(10, 1, false)).toEqual({ t: 11, ende: false });
  });
  it('mit Schleife beginnt der Tag von vorn', () => {
    expect(weiter(23.5, 1, true)).toEqual({ t: 0.5, ende: false });
  });
  it('die Dauer bestimmt das Tempo', () => {
    expect(weiter(0, 15, false, 30).t).toBe(12);
  });
});

describe('So funktioniert\'s mit Tagessimulation', () => {
  const tag = simuliere(SIM_EINSTELLUNGEN);
  const bei = (i: number) => status(stundeBei(tag, SIM_ZEITEN[i]));

  it('je Slider-Schritt eine Uhrzeit, die zum Text passt', () => {
    expect(SIM_ZEITEN).toHaveLength(SCHRITTE.length);
    expect(bei(1)).toBe('Lädt mit Sonnenstrom');
    expect(bei(2)).toBe('Auto versorgt das Haus');
    expect(bei(3)).toBe('Lädt mit Sonnenstrom');
  });

  it('zeigt die Simulation statt des statischen Schaubilds', () => {
    const html = renderToString(<SoFunktionierts />);
    expect(html).toContain('class="zr-buehne"');
    expect(html).toContain('class="zr-leiste"');
    expect(html).toContain('aria-label="Simulation abspielen"');
    expect(html).not.toContain('hw-svg');
  });

  it('„Jetzt berechnen“ führt direkt auf den Home-Check statt auf den alten Anker', () => {
    const html = renderToString(<SoFunktionierts />);
    expect(html).toMatch(/<a class="btn how-cta" href="\/eyond-home\/home-check\/">Jetzt berechnen<\/a>/);
    expect(html).not.toContain('href="#konfigurator"');
  });
});
