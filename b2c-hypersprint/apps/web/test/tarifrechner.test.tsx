import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Tarifrechner from '../components/Tarifrechner';
import BidiRechner from '../components/tarifrechner/BidiRechner';
import HemsRechner from '../components/tarifrechner/HemsRechner';
import LadestromRechner from '../components/tarifrechner/LadestromRechner';
import UpgradeRechner from '../components/tarifrechner/UpgradeRechner';
import { KONDITIONEN as K } from '../lib/konditionen';
import {
  LADE_START, START_INPUT, bonusVergleich, fehlt, hemsFremd, ladeKwh, ladeangebote, posten, summe, upgrade, v2gMoeglich, zusaetze,
} from '../lib/tarifrechner';

describe('Tarifrechner-Logik', () => {
  it('ohne BiDi-Voraussetzungen gibt es keine V2G-Posten und die fehlenden Teile werden genannt', () => {
    const i = { ...START_INPUT, wallbox: 'ac' as const, auto: 'other' as const, smartMeter: 'none' as const };
    expect(v2gMoeglich(i)).toBe(false);
    expect(posten(i)).toHaveLength(0);
    expect(fehlt(i)).toHaveLength(3);
  });

  it('Szenarien sind geordnet und der mittlere Fall liegt um null (Recherche Abschnitt 4.2)', () => {
    const t = summe(posten(START_INPUT));
    expect(t.konservativ.max).toBeLessThan(t.mittel.max);
    expect(t.mittel.max).toBeLessThan(t.optimistisch.max);
    expect(t.konservativ).toEqual({ min: -530, max: -170 });
    expect(t.mittel).toEqual({ min: -10, max: 180 });
    expect(t.optimistisch).toEqual({ min: 557, max: 557 });
  });

  it('vorhandene BiDi-Wallbox hat keine Hardware-Mehrkosten', () => {
    const ids = posten({ ...START_INPUT, wallbox: 'bidi-have' }).map((p) => p.id);
    expect(ids).toEqual(['nutzen', 'messstelle']);
  });

  it('eigener Wert ersetzt die Studienspanne in allen Szenarien', () => {
    const t = summe(posten({ ...START_INPUT, mehrkostenEigen: 1000 }));
    expect(t.mittel).toEqual({ min: 200, max: 200 });
  });

  it('Zusatzeffekte werden nicht in die Summe gerechnet und § 14a braucht eine Wallbox', () => {
    expect(zusaetze({ ...START_INPUT, wallbox: 'none' }).map((z) => z.id)).toEqual(['dynamisch']);
    expect(zusaetze(START_INPUT).map((z) => z.id)).toEqual(['dynamisch', '14a', '14a-modul3']);
  });

  it('Bonusvergleich rechnet Deckel und Schwellen', () => {
    const b = Object.fromEntries(bonusVergleich(12).map((m) => [m.id, m.betrag]));
    expect(b['eon-bmw']).toBe(720);
    expect(b.mercedes).toBe(515);
    expect(b.tibber).toBe(180);
    expect(b['octopus-ford']).toBe(360);
    expect(bonusVergleich(2).find((m) => m.id === 'octopus-ford')?.betrag).toBe(0);
  });
});

describe('Ladestrom, Upgrade und Fremd-HEMS', () => {
  it('rechnet mit den Konditionen: eyond 33 ct minus 10 ct Bonus, Vergleich 36 ct, Messkosten 99 €', () => {
    expect(ladeKwh(LADE_START)).toBeCloseTo(2070);
    const l = Object.fromEntries(ladeangebote(LADE_START).map((a) => [a.id, a]));
    expect(l.normal.arbeitspreisCt).toBe(K.vergleichCt);
    expect(l.eyond.arbeitspreisCt).toBe(K.eyondCt);
    expect(l.normal.kosten).toBeCloseTo(2070 * 0.36);
    expect(l.eyond.kosten).toBeCloseTo(2070 * 0.33 - 2070 * 0.1);
    expect(l.eyond.zusatz).toBe(K.meterJahr);
    expect(l.eyond.quelle).toContain('Arbeitsstand Offering Studio, 03.12.2026');
  });

  it('der Bonus zählt nur für den zu Hause geladenen Anteil', () => {
    const e = ladeangebote({ ...LADE_START, anteilSmart: 50 }).find((a) => a.id === 'eyond')!;
    expect(e.kosten).toBeCloseTo(2070 * 0.33 - 1035 * 0.1);
  });

  it('ohne Smart Meter gibt es keinen Bonus und keine Messkosten', () => {
    const e = ladeangebote({ ...LADE_START, smartMeter: 'none' }).find((a) => a.id === 'eyond')!;
    expect(e.kosten).toBeCloseTo(2070 * 0.33);
    expect(e.zusatz).toBe(0);
  });

  it('der fremde Anbieter ist als Vergleich gekennzeichnet', () => {
    expect(ladeangebote(LADE_START).find((a) => a.id === 'eon')!.anbieter).toContain('Vergleich');
  });

  it('Upgrade: ohne BiDi-Auto kein Upgrade, mit BiDi-Auto ohne doppeltes Messentgelt', () => {
    const lade = { ...LADE_START };
    expect(upgrade({ lade, auto: 'other', mehrkostenEigen: null }).upgrade).toBeNull();
    const u = upgrade({ lade, auto: 'bidi', mehrkostenEigen: null });
    expect(u.upgradePosten.map((p) => p.id)).toEqual(['nutzen', 'hardware']);
    expect(u.upgrade!.mittel).toEqual({ min: 350 - 310, max: 350 - 120 });
  });

  it('Upgrade ohne Smart Meter rechnet das Nachrüsten als eigenen Posten', () => {
    const u = upgrade({ lade: { ...LADE_START, smartMeter: 'none' }, auto: 'bidi', mehrkostenEigen: null });
    expect(u.upgradePosten[0].id).toBe('smartmeter-nachruesten');
    expect(u.upgradePosten[0].werte.mittel.min).toBeCloseTo(2070 * 0.1 - K.meterJahr);
  });

  it('Fremd-HEMS: Netto = Nutzen minus Abo und Hardware pro Jahr', () => {
    const h = hemsFremd({ abo: 'basic', eAutoSteuerbar: false });
    expect(h.netto.min).toBeCloseTo(20 - (48 + 69.9));
    expect(h.netto.max).toBeCloseTo(70 - (48 + 69.9));
  });

  it('Bonusvergleich: E.ON mit Rückspeisung, Rückfluss in Jahren, Elli ohne Rückspeisung', () => {
    const b = Object.fromEntries(bonusVergleich(12, 1000).map((m) => [m.id, m]));
    expect(b['eon-bmw'].rueckspeisung).toBe(400);
    expect(b['eon-bmw'].gesamt).toBe(1120);
    expect(b['eon-bmw'].amortisationJahre).toBeCloseTo(2095 / 1120);
    expect(b.elli.rueckspeisung).toBe(0);
    expect(b.tibber.amortisationJahre).toBeNull();
  });
});

describe('Tarifrechner-Seite', () => {
  it('zeigt die Umschaltung und die Grenzen', () => {
    const html = renderToString(<Tarifrechner />);
    for (const t of ['Ladestrom im Vergleich', 'Ohne BiDi, mit Upgrade', 'Nettovorteil BiDi', 'Fremd-HEMS', 'Grenzen dieser Rechner', 'Arbeitsstand Offering Studio, 03.12.2026']) {
      expect(html).toContain(t);
    }
    expect(html).not.toMatch(/27,7|35 ct|Tarifseite/);
  });

  it('jeder Rechner rendert seine Kernbegriffe', () => {
    const erwartet: [ReactElement, string[]][] = [
      [<LadestromRechner />, ['eyond Stromtarif mit Bonus', 'Normaler Tarif (Vergleich)', 'Vergleich am Markt: E.ON', 'Annahme', '33,00', '36,00']],
      [<UpgradeRechner />, ['Stufe 1', 'Stufe 2', 'Schätzung']],
      [<BidiRechner />, ['Konservativ', 'Optimistisch', 'Ansteckbonus am Markt', 'Rückspeisung']],
      [<HemsRechner />, ['Solar Manager', 'eyond Stromtarif mit Bonus', 'Netto']],
    ];
    for (const [el, texte] of erwartet) {
      const html = renderToString(el);
      for (const t of texte) expect(html).toContain(t);
    }
  });
});
