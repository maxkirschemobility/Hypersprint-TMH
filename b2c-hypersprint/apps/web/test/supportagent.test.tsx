import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ServicePage from '../app/service/page';
import AnfrageBearbeiten from '../components/service/AnfrageBearbeiten';
import AnfrageErgebnis from '../components/service/AnfrageErgebnis';
import { OffeneThemenAnzeige } from '../components/service/OffeneThemen';
import {
  ABSENDER_LABEL, alsKopiertext, ANFRAGE_MAX, ANGABE_LABEL, anfrageZaehler, BEISPIEL_ANFRAGEN, datumKurz, label, lueckenLaden,
  quellenLink, THEMA_LABEL, vorschlagHolen, WEITERLEITUNG_LABEL, type Luecke, type Vorschlag,
} from '../lib/supportagent';

const vorschlag: Vorschlag = {
  zusammenfassung: 'Kundin fragt, ob sie den Smart Meter selbst beim Netzbetreiber anmelden muss.',
  kategorie: 'installation',
  dringlichkeit: 'hoch',
  quellen: [{ id: 'smart-meter', thema: 'Smart Meter über Metrify' }],
  handlungsschritte: ['Prüf den Auftrag in Odoo.', 'Antworte mit dem Entwurf.'],
  antwort: '\r\nHallo Jana,\r\ndas übernehmen wir.\n\nViele Grüße\nDein eyond Team\n',
  wissensluecke: null,
  sicherheit: 'mittel',
  quelle: 'ki',
};

afterEach(() => vi.unstubAllGlobals());

describe('vorschlagHolen', () => {
  it('schickt Anfrage und Kanal per POST und liefert den Vorschlag', async () => {
    const fetchMock = vi.fn(async () => Response.json(vorschlag));
    vi.stubGlobal('fetch', fetchMock);
    expect(await vorschlagHolen('Frage', 'chat')).toEqual({ art: 'ok', vorschlag });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/support/vorschlag');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ anfrage: 'Frage', kanal: 'chat' });
  });
  it('zeigt bei 422 die Meldung der API', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ detail: 'Die Anfrage ist leer.' }, { status: 422 })));
    expect(await vorschlagHolen('', 'mail')).toEqual({ art: 'fehler', meldung: 'Die Anfrage ist leer.' });
  });
  it('nutzt bei 422 ohne Textmeldung einen Standardtext', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ detail: [{ msg: 'x' }] }, { status: 422 })));
    const r = await vorschlagHolen('', 'mail');
    expect(r.art === 'fehler' && r.meldung).toContain('3000 Zeichen');
  });
  it('meldet Serverfehler und Netzfehler freundlich', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('kaputt', { status: 500 })));
    const r1 = await vorschlagHolen('Frage', 'mail');
    expect(r1.art === 'fehler' && r1.meldung).toContain('nicht erreichbar');
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline'); }));
    const r2 = await vorschlagHolen('Frage', 'mail');
    expect(r2.art === 'fehler' && r2.meldung).toContain('nicht erreichbar');
  });
});

describe('Hilfsfunktionen', () => {
  it('alsKopiertext vereinheitlicht Umbrüche und trimmt den Rand', () => {
    expect(alsKopiertext(vorschlag)).toBe('Hallo Jana,\ndas übernehmen wir.\n\nViele Grüße\nDein eyond Team');
  });
  it('anfrageZaehler zählt getrimmt und meldet Überlänge', () => {
    expect(anfrageZaehler(' abc ')).toEqual({ text: `3/${ANFRAGE_MAX}`, zuLang: false });
    expect(anfrageZaehler('a'.repeat(ANFRAGE_MAX + 1)).zuLang).toBe(true);
  });
  it('quellenLink zeigt auf die Journey', () => {
    expect(quellenLink('smart-meter')).toBe('/service/journey/?id=smart-meter');
  });
  it('drei Beispielanfragen innerhalb der Grenze', () => {
    expect(BEISPIEL_ANFRAGEN).toHaveLength(3);
    expect(BEISPIEL_ANFRAGEN[0].text).toContain('Smart Meter');
    expect(BEISPIEL_ANFRAGEN[0].text).toContain('Netzbetreiber');
    for (const b of BEISPIEL_ANFRAGEN) expect(b.text.length).toBeLessThanOrEqual(ANFRAGE_MAX);
  });
});

describe('Render', () => {
  it('Startzustand: Beispiele, Zähler, Kanal, gesperrter Knopf, noch kein Ergebnis', () => {
    const html = renderToString(<AnfrageBearbeiten />);
    expect((html.match(/Beispiel: /g) ?? []).length).toBe(3);
    expect(html).toContain(`0/${ANFRAGE_MAX}`);
    expect(html).toMatch(/aria-checked="true"[^>]*>Mail</);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled[^>]*>Vorschlag erstellen/);
    expect(html).not.toContain('Antwortentwurf');
  });
  it('Ergebnis: Badges, Quellen mit Journey-Link, Checkliste, Antwortentwurf, KI-Kennzeichnung', () => {
    const html = renderToString(<AnfrageErgebnis vorschlag={vorschlag} />);
    expect(html).toContain('Installation');
    expect(html).toContain('ui-badge--fehler');
    expect(html).toContain('Sicherheit mittel');
    expect(html).toContain('href="/service/journey/?id=smart-meter"');
    expect((html.match(/type="checkbox"/g) ?? []).length).toBe(2);
    expect(html).toContain('Dein eyond Team');
    expect(html).toContain('Wird nicht automatisch gesendet. Bitte prüfen.');
    expect(html).toContain('Antwort kopieren');
    expect(html).toContain('Vorschlag der KI');
    expect(html).not.toContain('Wissenslücke');
  });
  it('Ergebnis mit Wissenslücke und Regel-Ersatz', () => {
    const html = renderToString(<AnfrageErgebnis vorschlag={{ ...vorschlag, quellen: [], wissensluecke: 'Gilt 0 % Umsatzsteuer für Wallboxen?', quelle: 'regeln', dringlichkeit: 'niedrig' }} />);
    expect(html).toContain('Wissenslücke: Gilt 0 % Umsatzsteuer für Wallboxen?');
    expect(html).toContain('href="#wissensbasis"');
    expect(html).toContain('Im Team klären und als Eintrag ergänzen');
    expect(html).toContain('aus Regeln');
    expect(html).toContain('ui-badge--neutral');
  });
  it('Seite /service/ hat den Abschnitt nach der Wissensbasis', () => {
    const html = renderToString(<ServicePage />);
    expect(html).toContain('id="anfrage"');
    expect(html.indexOf('Anfrage bearbeiten – der Support-Agent')).toBeGreaterThan(html.indexOf('Die Wissensbasis – live'));
  });
});

describe('vorschlagHolen: 422 im FastAPI-Format', () => {
  it('zeigt die deutsche Meldung aus der Fehlerliste ohne „Value error,“', async () => {
    const { vorschlagHolen } = await import('../lib/supportagent');
    vi.stubGlobal('fetch', vi.fn(async () => Response.json(
      { detail: [{ type: 'value_error', loc: ['body', 'anfrage'], msg: 'Value error, Bitte füg eine Anfrage ein.' }] }, { status: 422 })));
    expect(await vorschlagHolen(' ', 'mail')).toEqual({ art: 'fehler', meldung: 'Bitte füg eine Anfrage ein.' });
    vi.unstubAllGlobals();
  });
});

describe('Vertrag v2: Einordnung, Weiterleitung, fehlende Angaben', () => {
  const v2: Vorschlag = {
    ...vorschlag,
    thema: 'bidi', absender: 'installateur', stoerung: true,
    weiterleitung: { an: 'tmh_tech', grund: 'Störung an der Bidi-Wallbox braucht eine Fehleranalyse.' },
    fehlende_angaben: ['seriennummer', 'standort'],
  };
  it('Labels laut Vertrag', () => {
    expect(THEMA_LABEL).toEqual({ energie_tarif: 'Energie & Tarif', hems: 'Energy Manager (HEMS)', bidi: 'Bidi-Wallbox', allgemein: 'Allgemein' });
    expect(WEITERLEITUNG_LABEL).toEqual({
      first_level: '1st Level Support', tmh_tech: 'TMH Tech Support (BiDi)', solarmanager: 'Solarmanager Support (HEMS)', tarif: 'Tarif-Team (GETEC/DAM)',
    });
    expect(ANGABE_LABEL).toEqual({ seriennummer: 'Seriennummer', standort: 'Standort/PLZ', fehlercode: 'Fehlercode', kontakt: 'Kontakt' });
    expect(Object.keys(ABSENDER_LABEL)).toEqual(['endkunde', 'installateur', 'unbekannt']);
  });
  it('label: fehlender Wert → null, unbekannter Wert bleibt lesbar', () => {
    expect(label(THEMA_LABEL, undefined)).toBeNull();
    expect(label(THEMA_LABEL, 'hems')).toBe('Energy Manager (HEMS)');
    expect(label(THEMA_LABEL, 'neu')).toBe('neu');
  });
  it('Ergebnis mit allen neuen Feldern: Badges, Weiterleitung, fehlende Angaben', () => {
    const html = renderToString(<AnfrageErgebnis vorschlag={v2} />);
    expect(html).toContain('Bidi-Wallbox');
    expect(html).toContain('Installateur');
    expect(html).toContain('Störung');
    expect(html).toContain('Weiterleiten an: TMH Tech Support (BiDi)');
    expect(html).toContain('braucht eine Fehleranalyse');
    expect(html).toContain('Fehlt noch für die Bearbeitung');
    expect(html).toContain('<li>Seriennummer</li>');
    expect(html).toContain('<li>Standort/PLZ</li>');
    expect(html).toContain('Der Antwortentwurf fragt danach');
  });
  it('ohne Störung und ohne fehlende Angaben: kein Störungs-Badge, keine Fehlt-Karte', () => {
    const html = renderToString(<AnfrageErgebnis vorschlag={{
      ...v2, stoerung: false, fehlende_angaben: [], weiterleitung: { an: 'first_level', grund: 'Wissen reicht.' },
    }} />);
    expect(html).not.toContain('Störung');
    expect(html).not.toContain('Fehlt noch');
    expect(html).toContain('Weiterleiten an: 1st Level Support');
  });
  it('Ergebnis ohne neue Felder (alte API): nichts davon, kein Absturz', () => {
    const html = renderToString(<AnfrageErgebnis vorschlag={vorschlag} />);
    expect(html).not.toContain('Weiterleiten an');
    expect(html).not.toContain('Fehlt noch');
    expect(html).not.toContain('Störung');
    expect(html).toContain('Zusammenfassung');
  });
});

describe('lueckenLaden und offene Themen', () => {
  const luecke: Luecke = {
    id: 'a1', frage: 'Gilt 0 % Umsatzsteuer für Wallboxen?', anzahl: 3, thema: 'energie_tarif', absender: 'endkunde',
    zuerst: '2026-12-01T09:00:00Z', zuletzt: '2026-12-03T10:00:00Z',
  };
  it('lädt per GET die Liste', async () => {
    const fetchMock = vi.fn(async () => Response.json({ luecken: [luecke] }));
    vi.stubGlobal('fetch', fetchMock);
    expect(await lueckenLaden()).toEqual({ art: 'ok', luecken: [luecke] });
    expect((fetchMock.mock.calls[0] as unknown as [string])[0]).toBe('/api/support/luecken');
  });
  it('meldet Server-, Format- und Netzfehler als fehler', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('x', { status: 500 })));
    expect(await lueckenLaden()).toEqual({ art: 'fehler' });
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ anders: 1 })));
    expect(await lueckenLaden()).toEqual({ art: 'fehler' });
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline'); }));
    expect(await lueckenLaden()).toEqual({ art: 'fehler' });
  });
  it('datumKurz formatiert deutsch, Unsinn → leer', () => {
    expect(datumKurz('2026-12-03T10:00:00Z')).toBe('3.12.2026');
    expect(datumKurz('kaputt')).toBe('');
  });
  it('OffeneThemen mit Liste: Anzahl, Badges, zuletzt am', () => {
    const html = renderToString(<OffeneThemenAnzeige zustand={{ art: 'ok', luecken: [luecke] }} />);
    expect(html).toContain('Gilt 0 % Umsatzsteuer für Wallboxen?');
    expect(html).toContain('3 ×');
    expect(html).toContain('Energie &amp; Tarif');
    expect(html).toContain('Endkund:in');
    expect(html).toContain('zuletzt am 3.12.2026');
    expect(html).toContain('wöchentliche Briefing an Product und Operations');
  });
  it('OffeneThemen leer und Fehler', () => {
    expect(renderToString(<OffeneThemenAnzeige zustand={{ art: 'ok', luecken: [] }} />))
      .toContain('Noch keine offenen Themen – jede Anfrage ohne passendes Wissen landet hier.');
    expect(renderToString(<OffeneThemenAnzeige zustand={{ art: 'fehler' }} />)).toContain('nicht erreichbar');
  });
  it('Seite /service/ hat „Offene Themen“ direkt nach „Anfrage bearbeiten“', () => {
    const html = renderToString(<ServicePage />);
    const anfrage = html.indexOf('id="anfrage"');
    const themen = html.indexOf('id="offene-themen"');
    expect(themen).toBeGreaterThan(anfrage);
    // Zwischen beiden steht nur der Anfang der Offene-Themen-Section selbst.
    expect(html.slice(anfrage, themen).match(/<section/g) ?? []).toHaveLength(1);
    expect(html).toContain('Offene Themen werden geladen');
  });
});
