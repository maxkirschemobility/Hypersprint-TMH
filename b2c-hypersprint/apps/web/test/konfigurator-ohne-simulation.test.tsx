import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const props: Record<string, unknown>[] = [];
vi.mock('../components/konfigurator/Konfigurator', () => ({
  default: (p: Record<string, unknown>) => { props.push(p); return null; },
}));

const { default: KonfiguratorMitSimulation } = await import('../components/konfigurator/KonfiguratorMitSimulation');
const { default: KonfiguratorInstallateur } = await import('../components/konfigurator/KonfiguratorInstallateur');

describe('Tagessimulation im Konfigurator-Ergebnis', () => {
  it('Kunden-Variante ohne „Dein Tag mit eyond Home“ (läuft auf der Landingpage)', () => {
    props.length = 0;
    renderToString(<KonfiguratorMitSimulation />);
    expect(props[0].simulation).toBeUndefined();
  });

  it('Installateur-Variante behält die Simulation', () => {
    props.length = 0;
    renderToString(<KonfiguratorInstallateur />);
    expect(props[0].variante).toBe('installateur');
    expect(typeof props[0].simulation).toBe('function');
  });
});
