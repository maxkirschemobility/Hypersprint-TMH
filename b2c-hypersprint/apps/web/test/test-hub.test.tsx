import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '../app/page';
import Leitfaden from '../components/test/Leitfaden';
import { STRECKEN, type Gruppe } from '../content/test';
import { BEKANNTE_ROUTEN, gesamtdauer } from '../lib/test';

const GRUPPEN: Gruppe[] = ['endkunde', 'installateur'];

describe('Test-Hub', () => {
  it('zeigt beide Gruppen mit Links auf die Leitfäden', () => {
    const html = renderToString(<Home />);
    expect(html).toContain('Endkunde');
    expect(html).toContain('Installateur');
    expect(html).toContain('/test/endkunde/');
    expect(html).toContain('/test/installateur/');
    expect(html).toContain('/feedback/');
  });

  it('hat für die Moderation den Knopf zum Zurücksetzen vor jedem Interview', () => {
    const html = renderToString(<Home />);
    expect(html).toContain('id="zuruecksetzen"');
    expect(html).toContain('Daten für neues Interview zurücksetzen');
  });

  it.each(GRUPPEN)('Stationen (%s) verlinken bekannte Routen und haben Fragen', (g) => {
    for (const s of STRECKEN[g].stationen) {
      expect(BEKANNTE_ROUTEN.some((r) => s.link.startsWith(r)), s.link).toBe(true);
      expect(s.fragen.some((f) => f.endsWith('?')), s.id).toBe(true);
    }
  });

  it('Leitfäden ohne Bestellstrecke und ohne alte Installateur-Seiten', () => {
    const links = GRUPPEN.flatMap((g) => STRECKEN[g].stationen.map((s) => s.link));
    for (const l of links) expect(l).not.toMatch(/^\/(bestellung|installateur|eyondhome-partner)\//);
    expect(STRECKEN.endkunde.stationen.map((s) => s.id)).not.toContain('bestellung');
    const lp = STRECKEN.endkunde.stationen.find((s) => s.id === 'landingpage');
    expect(lp?.aufgabe).toContain('So geht es weiter');
    expect(lp?.fragen.join(' ')).toContain('Installateur anfragen');
    expect(STRECKEN.installateur.stationen.find((s) => s.id === 'kompatibilitaet')?.link).toBe('/partner/#kompatibilitaet');
  });

  it.each(GRUPPEN)('Gesamtdauer (%s) höchstens 45 Minuten', (g) => {
    expect(gesamtdauer(g)).toBeLessThanOrEqual(45);
  });

  it.each(GRUPPEN)('Leitfaden (%s) zeigt Stationen mit Link in neuem Tab', (g) => {
    const html = renderToString(<Leitfaden gruppe={g} />);
    for (const s of STRECKEN[g].stationen) {
      expect(html).toContain(s.titel.replace(/&/g, '&amp;'));
    }
    expect(html).toContain('target="_blank"');
  });
});

describe('Übersicht: direkte Einstiege', () => {
  it('Endkund:innen: eine Landingpage, direkt oder über den Newsletter; Installateure: Landingpage und Installateur-Portal', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: Home } = await import('../app/page');
    const { EINSTIEGE } = await import('../content/einstiege');
    const html = renderToString(<Home />);
    expect(html).toContain('href="/eyond-home/"');
    expect(html).toContain('href="/eyondhome-waerme/index.html"');
    expect(html).toContain('href="/eyond-home/installateur/"');
    expect(html).toContain('href="/partner/"');
    // keine alten Segment-Landingpages als Einstieg
    expect(html).not.toMatch(/eyondhome-waerme\/(hot|medium|cold)-(mit|ohne)-sm\.html/);
    expect(html).toContain('href="/support/?rolle=endkunde"');
    expect(html).toContain('href="/support/?rolle=installateur"');
    expect(EINSTIEGE.endkunde.links).toHaveLength(3);
  });
});
