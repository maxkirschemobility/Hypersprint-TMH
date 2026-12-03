import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPortal from '../components/partner/PartnerPortal';
import { TourKarte } from '../components/partner/Tour';
import { TOUR, TOUR_SCHRITTE } from '../content/partner/tour';
import { navigation } from '../lib/partner';
import {
  RAND, RAND_UNTEN, istSchmal, istTourHash, kartenLage, naechsterSchritt, schrittAnzeige, schrittText, vereinige, vorherigerSchritt,
  zielKlasse, zielNachTour, zielNamen, zielSelektor,
} from '../lib/tour';

const ohneKommentare = (html: string) => html.replaceAll('<!-- -->', '');
const nichts = () => undefined;
const karte = (index: number, schmal = false) => ohneKommentare(renderToString(
  <TourKarte schritt={TOUR_SCHRITTE[index]} index={index} anzahl={TOUR_SCHRITTE.length} schmal={schmal} weiter={nichts} zurueck={nichts} ueberspringen={nichts} />,
));

describe('Onboarding-Tour: Schrittfolge', () => {
  it('hat 4 bis 8 Schritte, beginnt mit Willkommen und zeigt nur Bereiche, die es in der Navigation gibt', () => {
    expect(TOUR_SCHRITTE.length).toBeGreaterThanOrEqual(4);
    expect(TOUR_SCHRITTE.length).toBeLessThanOrEqual(8);
    expect(TOUR_SCHRITTE[0].ziele).toEqual([]);
    const { gruppen, fuss } = navigation();
    const inNavigation = [...gruppen.flatMap((g) => g.bereiche), ...fuss].map((b) => b.id as string);
    for (const s of TOUR_SCHRITTE) for (const z of s.ziele) expect(z === 'navigation' || z === 'konto' || inNavigation.includes(z)).toBe(true);
  });

  it('Kompatibilitäts-Check „vor dem Kundentermin“, eigener Schritt zu „So läuft’s“', () => {
    expect(TOUR_SCHRITTE.find((s) => s.id === 'kompatibilitaet')?.text).toContain('Prüf vor dem Kundentermin');
    expect(TOUR_SCHRITTE.some((s) => s.id === 'onboarding')).toBe(false);
    const soLaeufts = TOUR_SCHRITTE.find((s) => s.id === 'so-laeufts');
    expect(soLaeufts?.titel).toBe('So läuft’s');
    expect(soLaeufts?.ziele).toEqual(['prozesse']);
    expect(soLaeufts?.text).toBe('Hier siehst du Schritt für Schritt, wie Leads, Angebote, Inbetriebnahme und Support ablaufen und wie du jeweils informiert wirst.');
  });

  it('die Bereichs-Schritte folgen der Reihenfolge der Seitenleiste', () => {
    const { gruppen, fuss } = navigation();
    const reihenfolge = [...gruppen.flatMap((g) => g.bereiche), ...fuss].map((b) => b.id as string);
    const ziele: string[] = TOUR_SCHRITTE.flatMap((s) => s.ziele).filter((z) => z !== 'navigation' && z !== 'konto');
    expect(ziele).toEqual(reihenfolge.filter((id) => ziele.includes(id)));
    expect(ziele[0]).toBe('prozesse');
  });

  it('der letzte Schritt zeigt auf das Nutzer-Menü (Profil, Hilfe, Tour)', () => {
    const letzter = TOUR_SCHRITTE[TOUR_SCHRITTE.length - 1];
    expect(letzter.ziele).toEqual(['konto']);
    expect(letzter.text).toContain('Profil');
    expect(letzter.text).toContain('Hilfe');
  });

  it('Ziele treffen Seitenleiste oder Menü-Knopf (je nach Breite sichtbar) bzw. das Nutzer-Menü', () => {
    expect(zielSelektor('navigation')).toBe('.pa-leiste, .pa-menueknopf');
    expect(zielSelektor('leads')).toBe(`.pa-leiste .${zielKlasse('leads')}, .pa-menueknopf`);
    expect(zielSelektor('konto')).toBe('.pa-konto__knopf');
  });

  it('weiter bis zum letzten Schritt, danach Ende; zurück bleibt am Anfang stehen', () => {
    expect(naechsterSchritt(0, 5)).toBe(1);
    expect(naechsterSchritt(3, 5)).toBe(4);
    expect(naechsterSchritt(4, 5)).toBeNull();
    expect(vorherigerSchritt(2)).toBe(1);
    expect(vorherigerSchritt(0)).toBe(0);
    expect(schrittAnzeige(1, 5)).toBe('2 von 5');
  });

  it('nach Ende oder Überspringen geht es zum gemerkten Ziel, ohne Ziel zur Übersicht', () => {
    expect(zielNachTour('kompatibilitaet')).toBe('kompatibilitaet');
    expect(zielNachTour('videos')).toBe('videos');
    expect(zielNachTour('anmeldung')).toBe('uebersicht');
  });

  it('/partner/#tour öffnet die Tour, andere Hashes nicht', () => {
    expect(istTourHash('#tour')).toBe(true);
    expect(istTourHash('tour')).toBe(true);
    expect(istTourHash('#leads')).toBe(false);
    expect(istTourHash('')).toBe(false);
  });

  it('benennt die hervorgehobenen Bereiche für das Handy, unter 720 px ist schmal', () => {
    expect(zielNamen(['kundentermin', 'hilfe'])).toEqual(['Kundentermin', 'Hilfe']);
    expect(zielNamen(['navigation', 'konto'])).toEqual([]);
    expect(istSchmal(390)).toBe(true);
    expect(istSchmal(720)).toBe(false);
  });
});

describe('Onboarding-Tour: Lage der Karte', () => {
  const ansicht = { breite: 1366, hoehe: 768 };
  const groesse = { breite: 380, hoehe: 220 };

  it('ohne Ziel mittig', () => {
    expect(kartenLage(null, ansicht, groesse)).toEqual({ top: 274, left: 493 });
  });

  it('unter dem Navigationspunkt, am rechten Rand eingeklemmt', () => {
    const lage = kartenLage({ top: 100, left: 1200, width: 120, height: 40 }, ansicht, groesse);
    expect(lage.top).toBe(154);
    expect(lage.left).toBe(1366 - 380 - RAND);
  });

  it('weicht nach oben aus, wenn unten kein Platz ist, und bleibt über den Feedback-Knöpfen', () => {
    const lage = kartenLage({ top: 600, left: 40, width: 200, height: 60 }, ansicht, groesse);
    expect(lage.top).toBe(600 - 14 - 220);
    expect(lage.top + groesse.hoehe).toBeLessThanOrEqual(ansicht.hoehe - RAND_UNTEN);
  });

  it('überdeckt das Ziel nie: ist oben und unten kein Platz, steht die Karte daneben', () => {
    const ziel = { top: 258, left: 16, width: 264, height: 50 };
    const lage = kartenLage(ziel, { breite: 1280, hoehe: 631 }, { breite: 380, hoehe: 260 });
    expect(lage.left).toBeGreaterThanOrEqual(ziel.left + ziel.width);
    expect(lage.top + 260).toBeLessThanOrEqual(631 - RAND_UNTEN);
  });

  it('vereinigt mehrere Elemente zu einem Rechteck', () => {
    expect(vereinige([])).toBeNull();
    expect(vereinige([{ top: 10, left: 100, width: 50, height: 20 }, { top: 12, left: 300, width: 80, height: 30 }]))
      .toEqual({ top: 10, left: 100, width: 280, height: 32 });
  });
});

describe('Onboarding-Tour: Karte', () => {
  it('zeigt Schrittanzeige, Titel, Überspringen und Weiter, am Anfang kein Zurück', () => {
    const html = karte(0);
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain(`1 von ${TOUR_SCHRITTE.length}`);
    expect(html).toContain(TOUR_SCHRITTE[0].titel);
    expect(html).toContain(TOUR.ueberspringen);
    expect(html).toContain(`>${TOUR.weiter}<`);
    expect(html).not.toContain(`>${TOUR.zurueck}<`);
  });

  it('im letzten Schritt Zurück und „Los geht’s“', () => {
    const html = karte(TOUR_SCHRITTE.length - 1);
    expect(html).toContain(`>${TOUR.zurueck}<`);
    expect(html).toContain(`>${TOUR.fertig}<`);
  });

  it('ohne Seitenleiste nennt die Karte den Bereich im Menü', () => {
    const i = TOUR_SCHRITTE.findIndex((s) => s.id === 'leads');
    expect(karte(i, true)).toContain(`${TOUR.ort} „Leads“`);
    expect(karte(i, false)).not.toContain(TOUR.ort);
    const tablet = ohneKommentare(renderToString(
      <TourKarte schritt={TOUR_SCHRITTE[i]} index={i} anzahl={TOUR_SCHRITTE.length} schmal={false} ortZeigen weiter={nichts} zurueck={nichts} ueberspringen={nichts} />,
    ));
    expect(tablet).toContain(`${TOUR.ort} „Leads“`);
  });

  it('ohne Seitenleiste spricht der Navigationsschritt vom Menü statt von „links“', () => {
    const i = TOUR_SCHRITTE.findIndex((s) => s.id === 'navigation');
    const mitLeiste = ohneKommentare(renderToString(
      <TourKarte schritt={TOUR_SCHRITTE[i]} index={i} anzahl={TOUR_SCHRITTE.length} schmal={false} ortZeigen={false} weiter={nichts} zurueck={nichts} ueberspringen={nichts} />,
    ));
    expect(mitLeiste).toContain('Links findest du alle Bereiche');
    const handy = karte(i, true);
    expect(handy).not.toContain('Links findest du');
    expect(handy).toContain('Im Menü (☰) oben links findest du alle Bereiche');
    expect(schrittText(TOUR_SCHRITTE[i], true)).toBe(TOUR_SCHRITTE[i].textOhneLeiste);
    expect(schrittText(TOUR_SCHRITTE[0], true)).toBe(TOUR_SCHRITTE[0].text);
  });

  it('das Portal markiert die Navigationspunkte für die Tour und bietet „Tour erneut starten“', () => {
    const html = renderToString(<PartnerPortal start={{ angemeldet: true, screen: 'hilfe' }} />);
    const { gruppen, fuss } = navigation();
    for (const b of [...gruppen.flatMap((g) => g.bereiche), ...fuss]) expect(html).toContain(zielKlasse(b.id));
    expect(html).toContain('pa-menueknopf');
    expect(html).toContain('pa-konto__knopf');
    expect(html.split(TOUR.erneut).length - 1).toBe(2);
  });
});
