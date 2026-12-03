import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Kompatibilitaet from '../components/kompatibilitaet/Kompatibilitaet';
import { DEVICES, type Device } from '../lib/kompatibilitaet';
import {
  BUCHSTABEN_BEREICHE, PRO_SEITE, anfangsbuchstabe, bereichZaehler, imBereich, seite, sortiereAlphabetisch,
} from '../lib/kompatibilitaet/liste';

const g = (manufacturer: string | undefined, model: string): Device =>
  ({ id: `${manufacturer}-${model}`, category: 'wallbox', manufacturer, model, status: 'listed' });

describe('Geräteliste: Buchstaben, Sortierung, Seiten', () => {
  it('Anfangsbuchstabe kommt vom Hersteller, sonst vom Modell, ohne Akzente, Ziffern und Zeichen werden #', () => {
    expect(anfangsbuchstabe(g('sma', 'Tripower'))).toBe('S');
    expect(anfangsbuchstabe(g(undefined, 'OCPP-Ladestation'))).toBe('O');
    expect(anfangsbuchstabe(g('Škoda', 'X'))).toBe('S');
    expect(anfangsbuchstabe(g('Ökofen', 'X'))).toBe('O');
    expect(anfangsbuchstabe(g('3S Solar', 'X'))).toBe('#');
  });

  it('Bereiche decken A–Z und # vollständig ab, jeder Buchstabe genau einmal', () => {
    const ohneAlle = BUCHSTABEN_BEREICHE.filter((b) => b.id !== 'alle');
    for (const b of [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ#']) {
      expect(ohneAlle.filter((r) => r.buchstaben.includes(b)), b).toHaveLength(1);
    }
    expect(imBereich(g('ABB', 'X'), 'a-e')).toBe(true);
    expect(imBereich(g('ABB', 'X'), 'f-j')).toBe(false);
    expect(imBereich(g('ABB', 'X'), 'alle')).toBe(true);
  });

  it('sortiert nach Hersteller, dann Modell, deutsch und ohne Groß-/Kleinschreibung', () => {
    const s = sortiereAlphabetisch([g('sma', 'B'), g('ABB', 'Z'), g('SMA', 'A'), g(undefined, 'Generisch')]);
    expect(s.map((d) => `${d.manufacturer ?? ''}|${d.model}`)).toEqual(['ABB|Z', '|Generisch', 'SMA|A', 'sma|B']);
  });

  it('zählt Geräte je Bereich, die Summe ergibt alle', () => {
    const z = bereichZaehler(DEVICES);
    const summe = BUCHSTABEN_BEREICHE.filter((b) => b.id !== 'alle').reduce((a, b) => a + z[b.id], 0);
    expect(summe).toBe(DEVICES.length);
    expect(z.alle).toBe(DEVICES.length);
  });

  it('Seiten: 25 pro Seite, Seitennummer wird auf den gültigen Bereich begrenzt', () => {
    const liste = Array.from({ length: 60 }, (_, i) => i);
    expect(PRO_SEITE).toBe(25);
    expect(seite(liste, 1)).toMatchObject({ nr: 1, seiten: 3, von: 1, bis: 25 });
    expect(seite(liste, 3).eintraege).toHaveLength(10);
    expect(seite(liste, 99).nr).toBe(3);
    expect(seite([], 1)).toMatchObject({ nr: 1, seiten: 1, von: 0, bis: 0 });
  });
});

describe('Geräteliste: Darstellung', () => {
  it('zeigt Suchfeld, Buchstabenbereiche, Seitenangabe und höchstens 25 Geräte', () => {
    const html = renderToString(<Kompatibilitaet />);
    expect(html).toContain('A–E');
    expect(html).toContain('Seite 1 von');
    expect((html.match(/class="kl-geraet"/g) ?? []).length).toBe(25);
    expect(html).not.toContain('compat-table');
  });
});
