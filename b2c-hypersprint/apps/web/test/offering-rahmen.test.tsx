import { readFileSync } from 'node:fs';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ChangelogPage from '../app/changelog/page';
import EyondHomeInstallateurPage from '../app/eyond-home/installateur/page';
import HomeCheckPage from '../app/eyond-home/home-check/page';
import EyondHomePage from '../app/eyond-home/page';
import FeedbackHeatmapPage from '../app/feedback/heatmap/page';
import FeedbackPage from '../app/feedback/page';
import KompatibilitaetPage from '../app/kompatibilitaet/page';
import NotFound from '../app/not-found';
import Home from '../app/page';
import PartnerPage from '../app/partner/page';
import ServicePage from '../app/service/page';
import TarifrechnerPage from '../app/tarifrechner/page';
import LeitfadenPage from '../app/test/[gruppe]/page';
import ZeitrafferPage from '../app/zeitraffer/page';
import OfferingSeite from '../components/offering/OfferingSeite';

const SEITEN: [string, () => ReactElement][] = [
  ['/', Home],
  ['/changelog/', ChangelogPage],
  ['/feedback/', FeedbackPage],
  ['/feedback/heatmap/', FeedbackHeatmapPage],
  ['/service/', ServicePage],
  ['/tarifrechner/', TarifrechnerPage],
  ['/partner/', PartnerPage],
  ['/zeitraffer/', ZeitrafferPage],
  ['/kompatibilitaet/', KompatibilitaetPage],
  ['/eyond-home/', EyondHomePage],
  ['/eyond-home/installateur/', EyondHomeInstallateurPage],
  ['/eyond-home/home-check/', HomeCheckPage],
  ['404', NotFound],
];
const WERKZEUG = ['/', '/changelog/', '/feedback/', '/feedback/heatmap/', '/service/', '/tarifrechner/', '404'];
const OHNE_RAHMEN = ['/zeitraffer/'];

describe('Offering-Rahmen', () => {
  it.each(SEITEN)('%s liegt im Offering-Design (.of)', (_, Seite) => {
    expect(renderToString(<Seite />)).toMatch(/class="of[ "]/);
  });

  it('der Leitfaden liegt im Offering-Design', async () => {
    const html = renderToString(await LeitfadenPage({ params: Promise.resolve({ gruppe: 'endkunde' }) }));
    expect(html).toMatch(/<div class="of os">/);
  });

  it.each(SEITEN.filter(([pfad]) => WERKZEUG.includes(pfad)))('%s: Werkzeug-Seite mit Kopf, Inhalt in .ofb und Fuß', (_, Seite) => {
    const html = renderToString(<Seite />);
    expect(html).toMatch(/<div class="of os"><header class="hdr solid"/);
    expect(html).toContain('<main id="top" class="ofb">');
    expect(html).toContain('<footer class="footer"');
    expect(html).not.toContain('class="btn btn-sm"');
  });

  it.each(SEITEN.filter(([pfad]) => OHNE_RAHMEN.includes(pfad)))('%s: App-Seite ohne Kopf und Fuß, Bereichsklasse am Inhalt', (pfad, Seite) => {
    const html = renderToString(<Seite />);
    const klasse = { '/zeitraffer/': 'zr' }[pfad];
    expect(html).toContain(`<div class="of os os--app"><main id="top" class="ofb ${klasse}">`);
    expect(html).not.toContain('class="hdr');
    expect(html).not.toContain('<footer');
  });

  it('/partner/: Installateur-Portal als normale Seite mit Kopf und Fuß, ohne Endkunden-CTA', () => {
    const html = renderToString(<PartnerPage />);
    expect(html).toMatch(/<div class="of os"><header class="hdr solid"/);
    expect(html).toContain('<main id="top" class="ofb pa">');
    expect(html).toContain('<footer class="footer"');
    expect(html).not.toContain('os--app');
    expect(html).not.toContain('Jetzt berechnen');
  });

  it('/partner/: Logo führt zur Portal-Übersicht, nicht zur Endkunden-Seite (Feedback 20261203T151811-57e737)', () => {
    const html = renderToString(<PartnerPage />);
    expect(html.match(/<a class="logo" href="([^"]*)"/)?.[1]).toBe('/partner/#uebersicht');
  });

  it('andere Seiten behalten ihr Logo-Ziel', () => {
    const html = renderToString(<OfferingSeite><p>Inhalt</p></OfferingSeite>);
    expect(html.match(/<a class="logo" href="([^"]*)"/)?.[1]).toBe('/eyond-home/');
  });

  it('ohne „schlicht“ zeigt der Rahmen die Marketing-Navigation mit CTA', () => {
    const html = renderToString(<OfferingSeite><p>Inhalt</p></OfferingSeite>);
    expect(html).toContain('href="/eyond-home/home-check/"');
    expect(html).toContain('Jetzt berechnen');
  });

  it('offering.css nimmt die Element-Grundregeln in .ofb zurück, ohne die Spezifität zu ändern', () => {
    const css = readFileSync(new URL('../components/offering/offering.css', import.meta.url), 'utf8');
    for (const element of ['img', 'h1', 'p', 'a', 'button']) {
      expect(css).toContain(`\n${element}:where(:not(.ofb *))`);
      expect(css).not.toMatch(new RegExp(`\\n${element}[,{]`));
    }
  });
});
