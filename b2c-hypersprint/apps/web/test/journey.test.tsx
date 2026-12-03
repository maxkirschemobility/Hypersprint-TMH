import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import JourneyPage from '../app/service/journey/page';
import { GRUND_ENTWURF, GRUND_KANAL, standZeile, stationen, waehleEintrag } from '../lib/journey';
import { START_EINTRAEGE, type Wissenseintrag } from '../lib/wissensbasis';

const eintrag = (teil: Partial<Wissenseintrag> = {}): Wissenseintrag => ({
  id: 'x', thema: 'Thema X', frage: 'Frage X?', antwort_kunde: 'Antwort für dich', hinweis_installateur: 'Hinweis vom Fach',
  kanaele: ['faq', 'assistent', 'einwand', 'briefing'], status: 'freigegeben',
  version: 3, geaendert_am: '2026-12-03T08:00:00+00:00', geaendert_von: 'Sandra', ...teil,
});
const nachId = (e: Wissenseintrag) => Object.fromEntries(stationen(e).map((s) => [s.id, s]));

describe('stationen', () => {
  it('feste Reihenfolge: Support, Kund:in, KI, Termin, Briefing, Ticket', () => {
    expect(stationen(eintrag()).map((s) => s.id)).toEqual(['pflegen', 'faq', 'assistent', 'einwand', 'briefing', 'ticket']);
  });

  it('nutzt die echten Texte und Links', () => {
    const s = nachId(eintrag());
    expect(s.pflegen.text).toContain('Version 3');
    expect(s.pflegen.text).toContain('Sandra');
    expect(s.pflegen.link?.href).toBe('/service/');
    expect(s.faq.text).toBe('Antwort für dich');
    expect(s.faq.link?.href).toBe('/eyond-home/#fragen');
    expect(s.assistent.link?.href).toBe('/eyond-home/#konfigurator');
    expect(s.briefing.hinweis).toContain('Ausblick');
    expect(JSON.stringify(stationen(eintrag()))).not.toMatch(/bestell/i);
    expect(s.assistent.text).toBe('Antwort für dich');
    expect(s.assistent.hinweis).toContain('nur freigegebenes Wissen');
    expect(s.einwand.text).toBe('Hinweis vom Fach');
    expect(s.einwand.link?.href).toBe('/partner/#einwaende');
    expect(s.briefing.text).toBe('Thema X: Hinweis vom Fach');
    expect(s.ticket.text).toBe('Antwort für dich');
    expect(s.ticket.hinweis).toContain('Odoo');
    expect(stationen(eintrag()).every((s) => s.aktiv)).toBe(true);
  });

  it('graut Stationen ohne Kanal aus, Support bleibt aktiv', () => {
    const s = nachId(eintrag({ kanaele: ['faq'] }));
    expect(s.faq.aktiv).toBe(true);
    for (const id of ['assistent', 'einwand', 'briefing']) {
      expect(s[id].aktiv, id).toBe(false);
      expect(s[id].grund, id).toBe(GRUND_KANAL);
    }
    expect(s.pflegen.aktiv && s.ticket.aktiv).toBe(true);
  });

  it('Entwurf: alle Kund:innen- und Installateur-Stationen ausgegraut', () => {
    const s = stationen(eintrag({ status: 'entwurf' }));
    for (const st of s.filter((x) => x.rolle !== 'Support')) {
      expect(st.aktiv, st.id).toBe(false);
      expect(st.grund, st.id).toBe(GRUND_ENTWURF);
    }
    expect(s.filter((x) => x.rolle === 'Support').every((x) => x.aktiv)).toBe(true);
  });
});

describe('waehleEintrag', () => {
  const liste = [
    eintrag({ id: 'a', kanaele: ['faq'] }),
    eintrag({ id: 'b', kanaele: ['faq', 'einwand'] }),
    eintrag({ id: 'c', kanaele: ['faq', 'assistent', 'einwand', 'briefing'], status: 'entwurf' }),
    eintrag({ id: 'd', kanaele: ['faq', 'assistent'] }),
  ];
  it('nimmt die id, auch einen Entwurf', () => expect(waehleEintrag(liste, 'c')?.id).toBe('c'));
  it('ohne oder mit unbekannter id: erster freigegebener mit den meisten Kanälen', () => {
    expect(waehleEintrag(liste)?.id).toBe('b');
    expect(waehleEintrag(liste, 'gibtsnicht')?.id).toBe('b');
  });
  it('Startbestand: Smart Meter', () => expect(waehleEintrag(START_EINTRAEGE)?.id).toBe('smart-meter'));
  it('leere Liste: undefined', () => expect(waehleEintrag([])).toBeUndefined());
});

it('standZeile', () => {
  expect(standZeile(eintrag())).toBe('Zuletzt geändert von Sandra am 03.12.2026, 09:00, Version 3');
});

describe('Seite /service/journey/', () => {
  it('rendert Titel, Startbestand und alle Stationen', () => {
    const html = renderToString(<JourneyPage />);
    expect(html).toContain('Ein Eintrag, drei Rollen');
    expect(html).toContain('Smart Meter über Metrify');
    expect(html).toContain('/partner/#einwaende');
    expect(html).toContain('Odoo-Anbindung in der Vision');
    expect((html.match(/data-station=/g) ?? []).length).toBe(6);
  });
});
