import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerKarte from '../components/eyond-home/PartnerKarte';
import InstallateurVorOrt from '../components/eyond-home/InstallateurVorOrt';
import { PARTNERSTANDORTE } from '../content/partnerstandorte';
import { KARTE, projektion, standortZurPlz } from '../lib/partnerkarte';

const svg = readFileSync(join(__dirname, '../public/eyond-home/partnerkarte.svg'), 'utf8');
const landpunkte = [...svg.matchAll(/cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
const ort = (name: string) => PARTNERSTANDORTE.find((s) => s.ort === name)!;

describe('projektion (Feedback 20261203T162426-bedd19)', () => {
  it('passt zur Kartenform: Norden oben, Osten rechts', () => {
    const hamburg = projektion(ort('Hamburg'));
    const muenchen = projektion(ort('München'));
    const koeln = projektion(ort('Köln'));
    const berlin = projektion(ort('Berlin'));
    expect(hamburg.y).toBeLessThan(muenchen.y);
    expect(koeln.x).toBeLessThan(berlin.x);
  });

  it('rund 20 Standorte, alle innerhalb der Karte und auf deutschem Gebiet (nahe einem Landpunkt der SVG)', () => {
    expect(PARTNERSTANDORTE.length).toBeGreaterThanOrEqual(18);
    expect(PARTNERSTANDORTE.length).toBeLessThanOrEqual(24);
    for (const s of PARTNERSTANDORTE) {
      const p = projektion(s);
      expect(p.x).toBeGreaterThan(0);
      expect(p.x).toBeLessThan(KARTE.breite);
      expect(p.y).toBeGreaterThan(0);
      expect(p.y).toBeLessThan(KARTE.hoehe);
      const abstand = Math.min(...landpunkte.map(([x, y]) => Math.hypot(x - p.x, y - p.y)));
      expect(abstand, s.ort).toBeLessThan(7.5);
    }
  });
});

describe('standortZurPlz', () => {
  it('findet den Standort zum Beispiel-Partner der PLZ, sonst null', () => {
    expect(standortZurPlz('10115')?.ort).toBe('Berlin');
    expect(standortZurPlz('80331')?.ort).toBe('München');
    expect(standortZurPlz('1')).toBeNull();
  });

  it('jeder Beispiel-Partner der PLZ-Suche hat einen Kartenpunkt', () => {
    for (const ziffer of '0123456789') expect(standortZurPlz(`${ziffer}0000`), ziffer).not.toBeNull();
  });
});

describe('PartnerKarte', () => {
  it('zeigt die Karte mit rund 20 Punkten und dem Hinweis auf Beispieldaten', () => {
    const html = renderToString(<InstallateurVorOrt />);
    expect(html).toContain('partnerkarte.svg');
    expect(html.match(/class="eh-pin(?: |")/g)).toHaveLength(PARTNERSTANDORTE.length);
    expect(html).toContain('Kartenpunkte: Beispieldaten');
    expect(html).not.toContain('eh-pin aktiv');
  });

  it('hebt den Standort der PLZ-Suche hervor', () => {
    const html = renderToString(<PartnerKarte aktiv="Berlin" />);
    expect(html.match(/eh-pin aktiv/g)).toHaveLength(1);
    expect(html).toMatch(/eh-pin aktiv[^>]*>.*Berlin/);
  });
});
