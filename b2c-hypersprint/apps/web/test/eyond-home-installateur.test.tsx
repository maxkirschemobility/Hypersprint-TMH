import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import InstallateurLandingpagePage from '../app/eyond-home/installateur/page';
import { HERO, PARTNER_WERDEN_HREF, PORTAL, SCHRITTE, TECHNIK, VORTEILE } from '../content/eyond-home-installateur';

const html = renderToString(<InstallateurLandingpagePage />);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'");

describe('Installateur-Landingpage /eyond-home/installateur/', () => {
  it('liegt im Offering-Design (Wurzel .of)', () => {
    expect(html).toMatch(/<div class="of ins"( id="top")?>/);
  });

  it('zeigt die fünf behaltenen Inhalte der alten Partner-Seite', () => {
    for (const titel of [
      'Was du von der Partnerschaft hast',
      'Alles für deine Projekte an einem Ort',
      'In vier Schritten zum ersten Bidi-Projekt',
      'Hardware zu Partnerpreisen',
      'Werde einer der ersten Bidi-Partner',
    ]) {
      expect(text).toContain(titel);
    }
    expect(text).toContain('Partnershop');
    expect(html).toContain('href="https://www.mobilityhouse.com/de_de/partners"');
    expect(VORTEILE.karten).toHaveLength(6);
    expect(VORTEILE.karten[1].titel).toBe('Erfahrener Partner mit starker Marke');
    expect(VORTEILE.karten[0].titel).toBe('Mehrwert für deine Kunden, Bindung für dich');
    expect(PORTAL.karten).toHaveLength(7);
    expect(SCHRITTE.schritte).toHaveLength(4);
  });

  it('nennt Reseller-Konditionen, Vertrieb nur über Partner und kostenlose Leads, aber keine Rabattaktion', () => {
    const marge = VORTEILE.karten.find((k) => k.icon === 'marge');
    expect(marge?.titel).toBe('Attraktive Konditionen, Vertrieb nur über Partner');
    expect(marge?.text).toContain('Reseller-Konditionen');
    expect(marge?.text).toContain('kostenlos');
    for (const k of VORTEILE.karten) expect(k.text).not.toContain('Rabatt');
    for (const k of VORTEILE.karten) expect(k.text).not.toContain('Pro Score');
  });

  it('„Partner werden“ führt wie bisher zur Anmeldung im Installateur-Portal, im Hero und am Seitenende', () => {
    expect(PARTNER_WERDEN_HREF).toBe('/partner/#anmeldung');
    const links = html.match(/href="\/partner\/#anmeldung"/g) ?? [];
    expect(links.length).toBeGreaterThanOrEqual(2);
    expect(html.indexOf('href="/partner/#anmeldung"')).toBeLessThan(html.indexOf('Was du von der Partnerschaft hast'));
    expect(html.lastIndexOf('href="/partner/#anmeldung"')).toBeGreaterThan(html.indexOf('Werde einer der ersten Bidi-Partner'));
  });

  it('Ergänzungen aus dem Original: Hero und Solar-Manager-Technik', () => {
    expect(text).toContain(HERO.titel);
    expect(text).toContain(TECHNIK.titel);
  });

  it('Feedback 03.12.: keine direkten Links in Check oder Kundenkonfigurator, Einstieg über Anmeldung/Partner werden', () => {
    expect(html).not.toContain('href="/kompatibilitaet/"');
    expect(html).not.toContain('href="/partner/#kompatibilitaet"');
    expect(html).not.toContain('href="#i-kompat"');
    expect(html).not.toContain('href="/eyond-home/#konfigurator"');
    expect(text).not.toContain('Kundenkonfigurator ausprobieren');
    expect(text).not.toContain('Check ausprobieren');
    expect(text).not.toContain('Anmelden und Kompatibilität prüfen');
    expect(text).toContain('Anmelden oder Partner werden');
    expect(text).toContain('Zum Partnerbereich: anmelden oder Partner werden');
    const kompat = PORTAL.karten.find((k) => k.titel === 'Kompatibilitäts-Check');
    expect(kompat && 'link' in kompat).toBe(false);
  });

  it('Feedback 03.12.: Zeitraffer nur im Portal, die Karte heißt „Für deinen Kundentermin“ und hat keinen Link', () => {
    expect(html).not.toContain('href="/zeitraffer/"');
    expect(text).not.toContain('Zeitraffer zeigen');
    const karte = PORTAL.karten.find((k) => k.icon === 'zeitraffer');
    expect(karte?.titel).toBe('Für deinen Kundentermin');
    expect(karte && 'link' in karte).toBe(false);
  });

  it('Geführte Inbetriebnahme nennt eyond Energiemanager, Ladestation und Seriennummern', () => {
    const p = TECHNIK.installer.punkte.find((x) => x.stichwort === 'Geführte Inbetriebnahme');
    expect(p?.text).toContain('aktuelle Installation und Inbetriebnahme von eyond Energiemanager und Ladestation');
    expect(p?.text).toContain('Seriennummern für spätere Supportprozesse');
    expect(text).toContain('Seriennummern für spätere Supportprozesse');
  });

  it('Bilder existieren und haben Alt-Text', () => {
    for (const bild of [HERO.bild, TECHNIK.kunde.bild]) {
      expect(existsSync(join(__dirname, '../public', bild))).toBe(true);
    }
    const imgs = html.match(/<img[^>]*>/g) ?? [];
    expect(imgs.length).toBeGreaterThan(0);
    expect(imgs.every((i) => /alt="[^"]+"/.test(i))).toBe(true);
  });
});

describe('Abschnitt „Zwei Apps. Ein System.“', () => {
  it('stellt beide Apps gleichwertig vor, keine „Geplant“-Aussage mehr', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: Technik } = await import('../components/eyond-home-installateur/Technik');
    const html = renderToString(<Technik />);
    expect(html).toContain('Zwei Apps. Ein System. Weniger Aufwand für dich.');
    expect(html).toContain('eyond Installer App');
    expect(html).toContain('Für dich');
    expect(html).toContain('eyond home App');
    expect(html).toContain('Für deinen Kunden');
    for (const p of TECHNIK.installer.punkte) expect(html).toContain(p.stichwort);
    expect((html.match(/class="ins-app"/g) ?? []).length).toBe(2);
    expect(html).not.toContain('Geplant');
    expect(html).not.toContain('Bewährte Technik von Solar Manager.');
  });
});

describe('Portal-Karte VNB- und Smart-Meter-Prozess', () => {
  it('ersetzt „Kundenerklärungen“ und zeigt die drei Schritte aufklappbar', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: Portal } = await import('../components/eyond-home-installateur/Portal');
    const html = renderToString(<Portal />);
    expect(html).toContain('VNB- und Smart-Meter-Prozess');
    expect(html).not.toContain('Kundenerklärungen');
    expect(html).toContain('<details class="ins-ablauf">');
    expect((html.match(/<li>/g) ?? []).length).toBeGreaterThanOrEqual(3);
    expect(html).toContain('metrify');
  });
});

describe('Abschnitt Stromspeicher fürs Haus', () => {
  it('zeigt drei Komponenten mit Bildern aus dem Offering, nach den Vorteilen', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: Seite } = await import('../app/eyond-home/installateur/page');
    const html = renderToString(<Seite />);
    const ab = html.indexOf('id="system"');
    expect(ab).toBeGreaterThan(html.indexOf('id="vorteile"'));
    for (const b of ['icon-wallbox.png', 'icon-energiemanager.png', 'icon-stromtarif.png']) expect(html).toContain(b);
    expect(html).toContain('Stromspeicher fürs Haus');
    expect(html).toContain('Du möchtest Unterstützung? Auf Anfrage begleitet dich ein Technik-Coach');
  });
});
