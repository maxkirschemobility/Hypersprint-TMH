import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPage from '../app/partner/page';
import OfferingSeite from '../components/offering/OfferingSeite';
import PartnerPortal from '../components/partner/PartnerPortal';
import { uebersichtKnopfSichtbar, uebersichtNeuerTab } from '../lib/feedback';
import type { ScreenId } from '../lib/partner';

/**
 * Das Portal hält Anmeldung, Leads und Protokolle nur im Seitenzustand: Links, die aus dem angemeldeten Portal
 * herausführen, öffnen deshalb einen neuen Tab, damit beim Zurückkommen nichts verloren ist.
 */
const portal = (screen: ScreenId) => renderToString(<PartnerPortal start={{ angemeldet: true, screen }} />).replaceAll('<!-- -->', '');
/** Alle <a>-Tags mit diesem href. */
const links = (html: string, href: string) => html.match(new RegExp(`<a [^>]*href="${href.replace(/[?]/g, '\\?')}"[^>]*>`, 'g')) ?? [];
const neuerTab = (tag: string) => tag.includes('target="_blank"') && /rel="[^"]*noopener/.test(tag);

describe('Installateur-Portal: Links nach draußen öffnen einen neuen Tab', () => {
  it('Kopf-Navigation „Für Installateure“ und „Support“ auf /partner/', () => {
    const html = renderToString(<PartnerPage />);
    for (const href of ['/eyond-home/installateur/', '/support/?rolle=installateur']) {
      const tags = links(html, href);
      expect(tags.length).toBeGreaterThan(0);
      for (const t of tags) expect(neuerTab(t)).toBe(true);
    }
    expect(html).toContain('(öffnet in neuem Tab)');
  });

  it('andere Seiten behalten ihre Kopf-Navigation im selben Tab', () => {
    const html = renderToString(<OfferingSeite><p>Inhalt</p></OfferingSeite>);
    const nav = html.match(/<nav aria-label="Hauptnavigation">.*?<\/nav>/)?.[0] ?? '';
    expect(nav).not.toContain('target="_blank"');
  });

  it('Logo und Footer-Links: Logo bleibt im Portal, Footer-Links öffnen neu', () => {
    const html = renderToString(<PartnerPage />);
    expect(html.match(/<a class="logo"[^>]*>/)?.[0]).not.toContain('target=');
    const fuss = html.match(/<footer.*<\/footer>/s)?.[0] ?? '';
    for (const t of fuss.match(/<a [^>]*href="http[^"]*"[^>]*>/g) ?? []) expect(neuerTab(t) || t.includes('rel="noreferrer"')).toBe(true);
  });

  it('„Support kontaktieren“ in „Hilfe jetzt“', () => {
    for (const screen of ['uebersicht', 'hilfe'] as ScreenId[]) {
      const tags = links(portal(screen), '/support/?rolle=installateur');
      expect(tags.length).toBeGreaterThan(0);
      for (const t of tags) expect(neuerTab(t)).toBe(true);
    }
  });

  it('Seitenfremde Ziele in „So läuft’s“, Hash-Ziele bleiben im selben Tab', () => {
    const support = portal('prozess-support');
    for (const t of links(support, '/support/?rolle=installateur')) expect(neuerTab(t)).toBe(true);
    for (const t of links(support, '#hilfe')) expect(t).not.toContain('target=');
  });

  it('„Tarifrechner“ im Zeitraffer (Kundentermin)', () => {
    const tags = links(portal('kundentermin'), '/tarifrechner/');
    expect(tags).toHaveLength(1);
    expect(neuerTab(tags[0] ?? '')).toBe(true);
  });

  it('Portal-Navigation per Hash bleibt im selben Tab', () => {
    const html = portal('uebersicht');
    for (const t of html.match(/<a [^>]*href="#[^"]*"[^>]*>/g) ?? []) expect(t).not.toContain('target=');
  });
});

describe('Feedback-Widget: Knopf „Übersicht“', () => {
  it('fehlt nur auf dem Test-Hub selbst, im Portal ist er da', () => {
    expect(uebersichtKnopfSichtbar('/')).toBe(false);
    expect(uebersichtKnopfSichtbar('/partner/')).toBe(true);
    expect(uebersichtKnopfSichtbar('/eyond-home/')).toBe(true);
  });
  it('öffnet die Übersicht aus dem Portal im neuen Tab, damit Anmeldung und Leads erhalten bleiben', () => {
    expect(uebersichtNeuerTab('/partner/')).toBe(true);
    expect(uebersichtNeuerTab('/partner')).toBe(true);
    expect(uebersichtNeuerTab('/partnerschaft/')).toBe(false);
    expect(uebersichtNeuerTab('/eyond-home/')).toBe(false);
  });
});

describe('Partnershop in der Navigation', () => {
  it('verlinkt den Partnershop im neuen Tab', async () => {
    const { PortalNavigation } = await import('../components/partner/PortalNavigation');
    const html = renderToString(<PortalNavigation sicht={'uebersicht' as ScreenId} zeige={() => {}} />);
    expect(html).toContain('href="https://partner.mobilityhouse.com/de_de/customer/account/login/"');
    expect(html).toContain('Partnershop');
    expect(html).toMatch(/partner\.mobilityhouse\.com[^>]*target="_blank"|target="_blank"[^>]*partner\.mobilityhouse\.com/);
  });
});
