import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPortal from '../components/partner/PartnerPortal';
import { PROZESSE, SO_LAEUFTS } from '../content/partner/prozesse';
import { SCREENS } from '../content/partner/onboarding';
import { PARTNER_SHOP_HREF } from '../content/eyond-home-installateur';
import { PROZESS_SCREENS, aktuellerEintrag, ausHash, bereichVon, brotkrumen, navigation, sichtbarerScreen, unterpunkte, type ScreenId } from '../lib/partner';
import { istProzess, nachbarn, zielHref } from '../lib/prozesse';

const portal = (screen: ScreenId, angemeldet = true) => renderToString(<PartnerPortal start={{ angemeldet, screen }} />).replaceAll('<!-- -->', '');
const ohneModeration = (html: string) => html.split('<details class="pa-wrap pa-mod"')[0];
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

describe('So läuft’s: Logik', () => {
  it('jeder Prozess hat einen eigenen Hash, Reihenfolge wie in den Inhalten', () => {
    expect(PROZESSE.map((p) => p.id)).toEqual([...PROZESS_SCREENS]);
    for (const id of ['prozesse', ...PROZESS_SCREENS]) expect(ausHash(`#${id}`)).toBe(id);
    expect(istProzess('prozess-lead')).toBe(true);
    expect(istProzess('prozesse')).toBe(false);
    expect(istProzess('videos')).toBe(false);
  });

  it('blättert zwischen den Prozessen, am Rand ist Schluss', () => {
    expect(nachbarn('prozess-lead')).toEqual({ zurueck: null, weiter: 'prozess-kunde' });
    expect(nachbarn('prozess-auftrag')).toEqual({ zurueck: 'prozess-kunde', weiter: 'prozess-support' });
    expect(nachbarn('prozess-lernen')).toEqual({ zurueck: 'prozess-support', weiter: null });
  });

  it('Ziele: Portal-Ansichten als Hash, sonst die Adresse', () => {
    expect(zielHref({ label: 'x', screen: 'leads' })).toBe('#leads');
    expect(zielHref({ label: 'x', href: '/support/?rolle=installateur' })).toBe('/support/?rolle=installateur');
  });

  it('jeder Prozess liegt hinter der Anmeldung und hat eine Testfrage für die Moderation', () => {
    for (const id of ['prozesse', ...PROZESS_SCREENS] as ScreenId[]) {
      expect(sichtbarerScreen(id, false)).toBe('anmeldung');
      expect(SCREENS.find((s) => s.id === id)?.testfrage).toMatch(/\?$/);
    }
    expect(SCREENS.find((s) => s.id === 'prozess-lead')?.testfrage).toBe('Versteht er ohne Erklärung, wie er von einem neuen Lead erfährt und was er dann tut?');
  });

  it('jeder Prozess: kurz, mit Info-Zeile, mindestens ein Schritt mit Glocke und ein Knopf ins Portal', () => {
    for (const p of PROZESSE) {
      expect(p.schritte.length, p.id).toBeGreaterThanOrEqual(4);
      expect(p.schritte.length, p.id).toBeLessThanOrEqual(8);
      expect(p.info.soll.length).toBeGreaterThan(10);
      expect(p.schritte.some((s) => s.ziel), p.id).toBe(true);
      if (p.id !== 'prozess-kunde') expect(p.schritte.some((s) => s.meldung), p.id).toBe(true);
    }
  });
});

describe('So läuft’s: Navigation', () => {
  it('„So läuft’s“ ersetzt „Onboarding“ in der Gruppe Wissen, mit Prozesse, Erklärvideos, Erstprojekt', () => {
    const wissen = navigation().gruppen.find((g) => g.id === 'wissen')!;
    expect(wissen.bereiche.map((b) => b.titel)).toEqual(['So läuft’s']);
    expect(wissen.bereiche[0].screens[0].id).toBe('prozesse');
    expect(unterpunkte(bereichVon('prozesse')!, 'prozess-lead').map((s) => s.id)).toEqual(['prozesse', 'videos', 'projekt']);
    expect(brotkrumen('prozess-support')).toEqual(['Wissen', 'So läuft’s']);
    expect(aktuellerEintrag('prozess-support')).toEqual({ bereich: 'prozesse', unterpunkt: 'prozesse' });
    expect(aktuellerEintrag('videos')).toEqual({ bereich: 'prozesse', unterpunkt: 'videos' });
    const html = ohneModeration(portal('prozess-lead'));
    expect(html).toMatch(/aria-current="page">Prozesse</);
    for (const t of ['Prozesse</a>', 'Erklärvideos</a>', 'Erstprojekt</a>']) expect(html).toContain(t);
    expect(html).not.toContain('>Onboarding<');
  });

  it('alte Hashes #videos und #projekt zeigen weiter Erklärvideos und Erstprojekt', () => {
    expect(portal('videos')).toContain('Bidi-ready in');
    expect(portal('projekt')).toContain('Dein erstes Bidi-Projekt machen wir gemeinsam');
  });
});

describe('So läuft’s: Ansichten', () => {
  it('die Übersicht zeigt alle Prozesse mit „Wie wirst du informiert?“ und Direktlink', () => {
    const html = ohneModeration(portal('prozesse'));
    expect(html).toContain(`${esc(SO_LAEUFTS.titel)}</h1>`);
    expect(html.match(/Wie wirst du informiert\?/g)?.length).toBe(PROZESSE.length);
    for (const p of PROZESSE) {
      expect(html).toContain(esc(p.titel));
      expect(html).toContain(`href="#${p.id}"`);
    }
    expect(html).toContain('Im Prototyp: nur im Portal unter „Leads“');
  });

  it.each(PROZESSE.map((p) => [p.id, p]))('#%s zeigt die nummerierte Schrittfolge mit Knöpfen auf die richtigen Ziele', (id, p) => {
    const html = ohneModeration(portal(id));
    expect(html).toContain(`${esc(p.titel)}</h1>`);
    expect(html).toContain('Wie wirst du informiert?');
    expect(html.match(/class="pz-schritt__nr"/g)?.length).toBe(p.schritte.length);
    p.schritte.forEach((s, i) => expect(html).toContain(`Schritt ${i + 1}: </span>${esc(s.titel)}`));
    for (const s of p.schritte) if (s.ziel) expect(html).toContain(`href="${esc(zielHref(s.ziel))}"`);
    expect(html).toContain('href="#prozesse"');
  });

  it('Knöpfe führen in die passenden Bereiche', () => {
    expect(ohneModeration(portal('prozess-lead'))).toContain('href="#leads"');
    expect(ohneModeration(portal('prozess-kunde'))).toContain('href="#kunde"');
    const auftrag = ohneModeration(portal('prozess-auftrag'));
    for (const h of ['#kompatibilitaet', '#kundentermin', '#inbetriebnahme', PARTNER_SHOP_HREF]) expect(auftrag).toContain(`href="${h}"`);
    expect(auftrag).toContain('target="_blank"');
    const support = ohneModeration(portal('prozess-support'));
    for (const h of ['/support/?rolle=installateur', '#hilfe', '#inbetriebnahme']) expect(support).toContain(`href="${h}"`);
    const lernen = ohneModeration(portal('prozess-lernen'));
    for (const h of ['#videos', '#projekt']) expect(lernen).toContain(`href="${h}"`);
  });

  it('ohne Anmeldung zeigt kein Prozess-Hash Inhalte', () => {
    for (const id of ['prozesse', ...PROZESS_SCREENS] as ScreenId[]) expect(ohneModeration(portal(id, false))).not.toContain('Wie wirst du informiert?');
  });
});
