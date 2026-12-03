import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ServicePage from '../app/service/page';
import SupportPage from '../app/support/page';
import { HilfeJetzt } from '../components/partner/HilfeJetzt';
import { EingegangeneAnfragenAnzeige } from '../components/service/EingegangeneAnfragen';
import SupportBestaetigung from '../components/support/SupportBestaetigung';
import SupportFormular from '../components/support/SupportFormular';
import { ANFRAGE_MAX } from '../lib/supportagent';
import {
  alsAgentText, alsAnfrage, anfrageSenden, anfragenLaden, dateienHinzufuegen, FEHLER_SENDEN, GRENZEN, groesseText, handyOk, LEERES_FORMULAR,
  pruefe, rolleAusUrl, zeitText, type Kontaktanfrage, type KontaktFormular,
} from '../lib/supportkontakt';

const gueltig: KontaktFormular = {
  rolle: 'endkunde', geraet: 'wallbox', nummer: ' K-104718 ', nummerFehlt: false, name: ' Jana Krüger ', anschrift: 'Musterweg 3, 64347 Griesheim',
  handy: '0171 2345678', email: 'jana@example.de', seriennummer: 'clb–2611 004718', snFehlt: false,
  beschreibung: 'Die Ladestation zeigt einen roten Ring und lädt nicht.', dateien: [{ name: 'ring.jpg', groesse: 123456 }],
};
const anfrage: Kontaktanfrage = {
  ticket: 'EY-7K2M9A', zeit: '2026-12-03T21:15:00+00:00', rolle: 'installateur', geraet: 'hems', nummer: null, name: 'Elektro Brandt',
  anschrift: 'Geheimweg 1, 64283 Darmstadt', handy: '0171 9999999', email: 'brandt@example.de', seriennummer: 'EEM-2610-118204',
  beschreibung: 'Der Energiemanager ist seit der Inbetriebnahme offline.', dateien: [{ name: 'schrank.pdf', groesse: 2_500_000 }],
};

afterEach(() => vi.unstubAllGlobals());

describe('supportkontakt: Prüfung', () => {
  it('ein vollständiges Formular hat keine Fehler', () => {
    expect(pruefe(gueltig)).toEqual({});
  });

  it('ein leeres Formular meldet alle Pflichtfelder', () => {
    expect(Object.keys(pruefe(LEERES_FORMULAR))).toEqual(['rolle', 'geraet', 'nummer', 'name', 'anschrift', 'handy', 'email', 'seriennummer', 'beschreibung']);
  });

  it('die Nummer heißt je nach Rolle Kunden- oder Partnernummer', () => {
    expect(pruefe({ ...gueltig, nummer: '' }).nummer).toContain('Kundennummer');
    expect(pruefe({ ...gueltig, rolle: 'installateur', nummer: '' }).nummer).toContain('Partnernummer');
    expect(pruefe({ ...gueltig, nummer: 'x'.repeat(GRENZEN.nummer + 1) }).nummer).toContain('höchstens 30');
  });

  it('Auswege: Nummer und Seriennummer dürfen mit Haken fehlen', () => {
    expect(pruefe({ ...gueltig, nummer: '', nummerFehlt: true })).toEqual({});
    // Seriennummer ist Pflicht (kein Ausweg mehr), außer beim Tarif
    expect(pruefe({ ...gueltig, seriennummer: '', snFehlt: true }).seriennummer).toBeTruthy();
  });

  it('Seriennummer wird wie bei der Inbetriebnahme geprüft', () => {
    expect(pruefe({ ...gueltig, seriennummer: 'ABC1' }).seriennummer).toContain('Zu kurz');
    expect(pruefe({ ...gueltig, seriennummer: 'OHNEZIFFERN' }).seriennummer).toContain('Ziffer');
  });

  it('E-Mail und Handynummer', () => {
    expect(pruefe({ ...gueltig, email: 'jana@example' }).email).toContain('E-Mail-Adresse');
    expect(pruefe({ ...gueltig, handy: 'ruf an' }).handy).toContain('Telefonnummer');
    expect(pruefe({ ...gueltig, handy: '' }).handy).toBe('Bitte trag deine Handynummer ein.');
    expect(handyOk('+49 (171) 23-45678')).toBe(true);
    expect(handyOk('0171/2345678')).toBe(true);
    expect(handyOk('12345')).toBe(false);
    expect(handyOk('------')).toBe(false);
  });

  it('Beschreibung: 10 bis 2000 Zeichen, getrimmt', () => {
    expect(pruefe({ ...gueltig, beschreibung: '  zu kurz  ' }).beschreibung).toContain('mindestens 10');
    expect(pruefe({ ...gueltig, beschreibung: 'x'.repeat(10) }).beschreibung).toBeUndefined();
    expect(pruefe({ ...gueltig, beschreibung: 'x'.repeat(2000) }).beschreibung).toBeUndefined();
    expect(pruefe({ ...gueltig, beschreibung: 'x'.repeat(2001) }).beschreibung).toContain('höchstens 2000');
  });
});

describe('supportkontakt: Daten', () => {
  it('alsAnfrage trimmt, normalisiert die Seriennummer und setzt Auswege auf null', () => {
    expect(alsAnfrage(gueltig)).toEqual({
      rolle: 'endkunde', geraet: 'wallbox', nummer: 'K-104718', name: 'Jana Krüger', anschrift: 'Musterweg 3, 64347 Griesheim', handy: '0171 2345678',
      email: 'jana@example.de', seriennummer: 'CLB-2611004718', beschreibung: 'Die Ladestation zeigt einen roten Ring und lädt nicht.',
      dateien: [{ name: 'ring.jpg', groesse: 123456 }],
    });
    expect(alsAnfrage({ ...gueltig, nummer: 'egal', nummerFehlt: true })).toMatchObject({ nummer: null, seriennummer: 'CLB-2611004718' });
    expect(alsAnfrage({ ...gueltig, name: '' })).toBeNull();
  });

  it('rolleAusUrl liest nur bekannte Rollen', () => {
    expect(rolleAusUrl('?rolle=installateur')).toBe('installateur');
    expect(rolleAusUrl('?x=1&rolle=endkunde')).toBe('endkunde');
    expect(rolleAusUrl('?rolle=admin')).toBeNull();
    expect(rolleAusUrl('')).toBeNull();
  });

  it('Dateien: nur Bilder/PDF, je 5 MB, höchstens 5', () => {
    const bild = (name: string, size = 1000) => ({ name, size, type: 'image/jpeg' });
    const r = dateienHinzufuegen([], [bild('a.jpg'), { name: 'b.pdf', size: 5 * 1024 * 1024, type: 'application/pdf' }, { name: 'c.exe', size: 1, type: 'application/x-msdownload' }, bild('gross.jpg', 5 * 1024 * 1024 + 1)]);
    expect(r.dateien).toEqual([{ name: 'a.jpg', groesse: 1000 }, { name: 'b.pdf', groesse: 5 * 1024 * 1024 }]);
    expect(r.meldung).toContain('Nur Bilder und PDF');
    expect(r.meldung).toContain('„gross.jpg“ ist größer als 5 MB');

    const voll = dateienHinzufuegen(r.dateien, [bild('1.jpg'), bild('2.jpg'), bild('3.jpg'), bild('4.jpg')]);
    expect(voll.dateien).toHaveLength(5);
    expect(voll.meldung).toBe('Es sind höchstens 5 Dateien möglich.');
    expect(dateienHinzufuegen([], [bild('ok.jpg')]).meldung).toBeNull();
  });

  it('groesseText und zeitText', () => {
    expect(groesseText(123456)).toBe('121 KB');
    expect(groesseText(2_500_000)).toBe('2,4 MB');
    expect(zeitText('2026-12-03T21:15:00+00:00')).toBe('3.12.2026, 22:15 Uhr');
    expect(zeitText('kaputt')).toBe('');
  });

  it('alsAgentText enthält Rolle, Gerät, Seriennummer und Beschreibung, aber keine Kontaktdaten', () => {
    const text = alsAgentText(anfrage);
    expect(text).toContain('Installateur');
    expect(text).toContain('eyond Energiemanager');
    expect(text).toContain('EEM-2610-118204');
    expect(text).toContain('seit der Inbetriebnahme offline');
    for (const verboten of ['Brandt', 'Geheimweg', '0171', '@']) expect(text).not.toContain(verboten);
    expect(alsAgentText({ ...anfrage, seriennummer: null })).toContain('Seriennummer: nicht angegeben');
  });

  it('alsAgentText kürzt auf die Grenze des Agenten', () => {
    const text = alsAgentText({ ...anfrage, beschreibung: 'x'.repeat(ANFRAGE_MAX) });
    expect(text.length).toBe(ANFRAGE_MAX);
    expect(text.endsWith('…')).toBe(true);
  });
});

describe('supportkontakt: API', () => {
  it('anfrageSenden schickt die Daten per POST und liefert das Ticket', async () => {
    const fetchMock = vi.fn(async () => Response.json({ ticket: 'EY-ABC123' }, { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);
    const daten = alsAnfrage(gueltig)!;
    expect(await anfrageSenden(daten)).toEqual({ art: 'ok', ticket: 'EY-ABC123' });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/support/kontakt');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual(daten);
  });

  it('anfrageSenden meldet Fehler freundlich (422, 500, Netz, Antwort ohne Ticket)', async () => {
    const daten = alsAnfrage(gueltig)!;
    for (const antwort of [() => Response.json({ detail: [] }, { status: 422 }), () => new Response('', { status: 500 }), () => Response.json({})]) {
      vi.stubGlobal('fetch', vi.fn(async () => antwort()));
      expect(await anfrageSenden(daten)).toEqual({ art: 'fehler', meldung: FEHLER_SENDEN });
    }
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline'); }));
    expect(await anfrageSenden(daten)).toEqual({ art: 'fehler', meldung: FEHLER_SENDEN });
  });

  it('anfragenLaden liefert die Liste oder einen Fehler', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ anfragen: [anfrage] })));
    expect(await anfragenLaden()).toEqual({ art: 'ok', anfragen: [anfrage] });
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({})));
    expect(await anfragenLaden()).toEqual({ art: 'fehler' });
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline'); }));
    expect(await anfragenLaden()).toEqual({ art: 'fehler' });
  });
});

describe('Seite /support/', () => {
  it('zeigt das Formular im Werkzeug-Rahmen, ohne Fehler vor dem Absenden', () => {
    const html = renderToString(<SupportPage />);
    expect(html).toMatch(/<div class="of os"><header class="hdr solid"/);
    expect(html).toContain('<main id="top" class="ofb">');
    expect(html).toContain('Support kontaktieren</h1>');
    expect(html).toContain('Für Fragen vor dem Kauf nutze bitte');
    expect(html).toContain('href="/eyond-home/"');
    expect(html).toContain('href="/eyond-home/installateur/"');
    for (const text of ['Ich bin', 'Installateur', 'Endkunde', 'Wallbox (ChargeLine BiDi)', 'HEMS (eyond Energiemanager)', 'Kundennummer bzw. Partnernummer',
      'Habe ich gerade nicht zur Hand', 'Anschrift', 'Handynummer', 'E-Mail', 'Seriennummer des Geräts',
      'Beschreibung des Anliegens', 'Im Prototyp werden Dateien noch nicht hochgeladen.']) expect(html).toContain(text);
    expect(html).toMatch(/<input[^>]*type="file"[^>]*multiple=""[^>]*accept="image\/\*,\.pdf"/);
    expect(html).not.toContain('role="alert"');
    expect(html).not.toContain('aria-invalid');
  });

  it('Beschriftung und Typenschild-Hinweis folgen Rolle und Gerät', () => {
    const html = renderToString(<SupportFormular start={{ ...LEERES_FORMULAR, rolle: 'installateur', geraet: 'hems' }} />);
    expect(html).toContain('>Partnernummer</label>');
    expect(html).toContain('Typenschild auf der Rückseite des Energiemanagers');
    expect(html).toMatch(/aria-checked="true"[^>]*>Installateur</);
    expect(html).toContain('die Seite für Installateure');
    expect(html).not.toContain('href="/eyond-home/"');
  });

  it('Bestätigung nennt Ticket, Angaben und dass keine E-Mail verschickt wird', () => {
    const html = renderToString(<SupportBestaetigung anfrage={anfrage} neu={() => {}} />);
    expect(html).toContain('EY-7K2M9A');
    expect(html).toContain('Im Prototyp wird keine E-Mail verschickt');
    expect(html).toContain('Service-Bereich');
    expect(html).toContain('schrank.pdf (2,4 MB)');
    expect(html).toContain('Partnernummer');
    expect(html).toContain('nicht angegeben');
  });
});

describe('Service: Eingegangene Anfragen', () => {
  it('die Service-Seite hat den Abschnitt (lädt) und verlinkt das Formular', () => {
    const html = renderToString(<ServicePage />);
    expect(html).toContain('Eingegangene Anfragen</h2>');
    expect(html).toContain('Anfragen werden geladen');
    expect(html).toContain('href="/support/"');
  });

  it('Liste zeigt Ticket, Rolle, Gerät, Seriennummer, Name, Zeit, Beschreibung, Dateinamen und den Knopf – ohne Kontaktdaten', () => {
    const html = renderToString(<EingegangeneAnfragenAnzeige zustand={{ art: 'ok', anfragen: [anfrage] }} bearbeiten={() => {}} />);
    for (const text of ['EY-7K2M9A', 'Installateur', 'HEMS (eyond Energiemanager)', 'EEM-2610-118204', 'Elektro Brandt', '3.12.2026, 22:15 Uhr',
      'seit der Inbetriebnahme offline', 'schrank.pdf', 'Mit dem Support-Agenten bearbeiten']) expect(html).toContain(text);
    for (const verboten of ['Geheimweg', '0171 9999999', 'brandt@example.de']) expect(html).not.toContain(verboten);
  });

  it('Leer- und Fehlerzustand', () => {
    expect(renderToString(<EingegangeneAnfragenAnzeige zustand={{ art: 'ok', anfragen: [] }} bearbeiten={() => {}} />)).toContain('Noch keine Anfragen');
    expect(renderToString(<EingegangeneAnfragenAnzeige zustand={{ art: 'fehler' }} bearbeiten={() => {}} />)).toContain('gerade nicht erreichbar');
  });
});

describe('Einstiege', () => {
  it('das Installateur-Portal verlinkt das Formular mit vorbelegter Rolle', () => {
    expect(renderToString(<HilfeJetzt melde={() => {}} />)).toContain('href="/support/?rolle=installateur"');
  });
});

describe('Support-Formular: Tarif', () => {
  it('Tarif ist wählbar und braucht keine Seriennummer', async () => {
    const { BETREFF_IDS, GERAET_LABEL, LEERES_FORMULAR, pruefe, alsAnfrage, alsAgentText } = await import('../lib/supportkontakt');
    expect(BETREFF_IDS).toContain('tarif');
    expect(GERAET_LABEL.tarif).toBe('Tarif (eyond Stromtarif)');
    const f = { ...LEERES_FORMULAR, rolle: 'endkunde' as const, geraet: 'tarif' as const, nummerFehlt: true, name: 'Jana Beispiel', anschrift: 'Musterweg 3, 64347 Griesheim', handy: '0171 2345678', email: 'jana@beispiel.de', seriennummer: '', beschreibung: 'Meine Abrechnung zeigt den Bonus nicht an.' };
    expect(pruefe(f)).toEqual({});
    const a = alsAnfrage(f)!;
    expect(a.geraet).toBe('tarif');
    expect(a.seriennummer).toBeNull();
    expect(alsAgentText(a)).toContain('Betrifft: eyond Stromtarif');
    expect(alsAgentText(a)).not.toContain('Seriennummer');
  });
});

describe('Support-Formular: Seriennummer ohne Ausweg', () => {
  it('zeigt kein Häkchen „Ich komme gerade nicht an die Seriennummer“', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: Seite } = await import('../app/support/page');
    expect(renderToString(<Seite />)).not.toContain('Ich komme gerade nicht an die Seriennummer');
  });
});

describe('Support-Formular: Tarif ohne Gerätehinweise', () => {
  it('Platzhalter beim Tarif nennt keine LED und keinen Fehlercode', async () => {
    const src = (await import('node:fs')).readFileSync(new URL('../components/support/SupportFormular.tsx', import.meta.url), 'utf8');
    expect(src).toContain("f.geraet === 'tarif' ? 'Worum geht es? Zum Beispiel deine Rechnung, deinen Abschlag oder den Bonus.'");
  });
});
