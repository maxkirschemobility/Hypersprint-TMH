import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPortal from '../components/partner/PartnerPortal';
import { PortalNavigation } from '../components/partner/PortalNavigation';
import { LEISTE_SCHLUESSEL, leisteEingeklappt, leisteWert } from '../lib/partner';

const ohneKommentare = (html: string) => html.replaceAll('<!-- -->', '');
const nichts = () => undefined;

describe('Seitenleiste ein-/ausklappen: gespeicherter Zustand', () => {
  it('ohne gespeicherten Wert oder mit unbekanntem Wert ist die Leiste ausgeklappt', () => {
    expect(leisteEingeklappt(null, false)).toBe(false);
    expect(leisteEingeklappt('quatsch', false)).toBe(false);
    expect(leisteEingeklappt(leisteWert(false), false)).toBe(false);
  });

  it('gespeichert eingeklappt bleibt eingeklappt, außer während der Tour', () => {
    expect(leisteEingeklappt(leisteWert(true), false)).toBe(true);
    expect(leisteEingeklappt(leisteWert(true), true)).toBe(false);
  });

  it('hat einen eigenen Schlüssel im Browser-Speicher', () => {
    expect(LEISTE_SCHLUESSEL).toMatch(/leiste/);
  });
});

describe('Seitenleiste ein-/ausklappen: Knopf', () => {
  it('angemeldet gibt es den Knopf „Menü einklappen“ mit aria-expanded und aria-controls', () => {
    const html = ohneKommentare(renderToString(<PartnerPortal start={{ angemeldet: true, screen: 'uebersicht' }} />));
    expect(html).toMatch(/<button[^>]*aria-label="Menü einklappen"[^>]*>/);
    const knopf = html.match(/<button[^>]*aria-label="Menü einklappen"[^>]*>/)![0];
    expect(knopf).toContain('aria-expanded="true"');
    expect(knopf).toContain('aria-controls="pa-leiste-nav"');
    expect(html).toContain('id="pa-leiste-nav"');
  });

  it('ohne Anmeldung keine Seitenleiste und kein Knopf', () => {
    const html = renderToString(<PartnerPortal />);
    expect(html).not.toContain('Menü einklappen');
  });
});

describe('Seitenleiste eingeklappt: Icon-Leiste', () => {
  it('zeigt Namen als Tooltip, behält aktive Markierung und Lead-Zahl, ohne Unterpunkte', () => {
    const html = ohneKommentare(renderToString(<PortalNavigation sicht="kunde" zeige={nichts} neu={{ leads: 2 }} schmal />));
    expect(html).toContain('pa-nav--schmal');
    expect(html).toContain('title="Leads"');
    expect(html).toContain('title="Übersicht"');
    expect(html).toMatch(/class="pa-nav__punkt[^"]*is-aktiv/);
    expect(html).toContain('pa-nav__zahl');
    expect(html).not.toContain('pa-nav__unter');
  });

  it('ausgeklappt ohne Tooltips, mit Unterpunkten', () => {
    const html = ohneKommentare(renderToString(<PortalNavigation sicht="kunde" zeige={nichts} />));
    expect(html).not.toContain('pa-nav--schmal');
    expect(html).not.toContain('title="Leads"');
    expect(html).toContain('pa-nav__unter');
  });
});
