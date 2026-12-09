import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import KonfiguratorMitSimulation from '../components/konfigurator/KonfiguratorMitSimulation';
import { alsZeitrafferAnlage, START_ZUSTAND } from '../lib/konfigurator';
import type { AnlageWerte } from '../lib/zeitraffer';

describe('Konfigurator mit Simulation', () => {
  it('rendert den Konfigurator', () => {
    expect(renderToString(<KonfiguratorMitSimulation />)).toContain('id="cfg"');
  });
  it('die Anlage aus dem Konfigurator passt zum Zeitraffer', () => {
    const anlage: AnlageWerte = alsZeitrafferAnlage(START_ZUSTAND);
    expect(Object.keys(anlage).sort()).toEqual(['autoKwhJahr', 'bidi', 'hausKwhJahr', 'pvKwp', 'speicherKwh']);
  });
});
