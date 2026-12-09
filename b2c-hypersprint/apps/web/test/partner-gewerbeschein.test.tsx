import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Registriert } from '../components/partner/Onboarding';
import PartnerPortal from '../components/partner/PartnerPortal';
import { GEWERBESCHEIN, REGISTRIERT } from '../content/partner/onboarding';
import {
  GEWERBESCHEIN_ACCEPT, GEWERBESCHEIN_MAX_BYTES, gewerbescheinFehler, gewerbescheinStand, pruefeGewerbeschein,
} from '../lib/partner-registrierung';

const MB = 1024 * 1024;
const html = (el: ReactElement) => renderToString(el).replaceAll('<!-- -->', '');

describe('Gewerbeschein: Datei prüfen', () => {
  it.each([
    ['gewerbeschein.pdf', 'application/pdf'],
    ['scan.JPG', 'image/jpeg'],
    ['foto.jpeg', ''],
    ['bild.png', 'image/png'],
    ['ohne-endung', 'application/pdf'],
  ])('nimmt „%s“ (%s)', (name, type) => {
    expect(pruefeGewerbeschein({ name, size: 2 * MB, type })).toEqual({ ok: true, datei: { name, groesse: 2 * MB } });
  });

  it.each([['vertrag.docx', 'application/msword'], ['bild.gif', 'image/gif'], ['notiz.txt', 'text/plain']])('lehnt „%s“ ab', (name, type) => {
    expect(pruefeGewerbeschein({ name, size: 1000, type })).toEqual({ ok: false, fehler: 'Bitte eine PDF-, JPG- oder PNG-Datei wählen.' });
  });

  it('erlaubt genau 10 MB, lehnt mehr ab', () => {
    expect(GEWERBESCHEIN_MAX_BYTES).toBe(10 * MB);
    expect(pruefeGewerbeschein({ name: 'a.pdf', size: 10 * MB, type: 'application/pdf' }).ok).toBe(true);
    expect(pruefeGewerbeschein({ name: 'a.pdf', size: 10 * MB + 1, type: 'application/pdf' })).toEqual({ ok: false, fehler: '„a.pdf“ ist größer als 10 MB.' });
  });
});

describe('Gewerbeschein: Pflicht mit Ausweg „später“', () => {
  const datei = { name: 'g.pdf', groesse: 1000 };
  it('Datei geht vor, sonst zählt der Haken', () => {
    expect(gewerbescheinStand(datei, false)).toBe('vorhanden');
    expect(gewerbescheinStand(datei, true)).toBe('vorhanden');
    expect(gewerbescheinStand(null, true)).toBe('spaeter');
    expect(gewerbescheinStand(null, false)).toBe('fehlt');
  });

  it('nur ohne Datei und ohne Haken gibt es eine Fehlermeldung', () => {
    expect(gewerbescheinFehler('vorhanden')).toBeNull();
    expect(gewerbescheinFehler('spaeter')).toBeNull();
    expect(gewerbescheinFehler('fehlt')).toContain('Reiche ich später nach');
  });
});

describe('Gewerbeschein: Anzeige', () => {
  it('„Partner werden“ zeigt die Karte mit Datei-Auswahl, Hinweisen und dem Haken „später“', () => {
    const h = html(<PartnerPortal start={{ angemeldet: false, screen: 'einladung' }} />);
    expect(h).toContain(`<legend class="pa-label">${GEWERBESCHEIN.titel}</legend>`);
    expect(h).toContain('Wir brauchen deinen Gewerbeschein, um deinen Betrieb freizuschalten.');
    expect(h).toContain('Im Prototyp wird die Datei nicht hochgeladen.');
    const feld = h.match(/<input id="pa-gewerbeschein"[^>]*>/)?.[0] ?? '';
    expect(feld).toContain('type="file"');
    expect(feld).toContain(`accept="${GEWERBESCHEIN_ACCEPT}"`);
    expect(feld).not.toContain('multiple');
    expect(h).toContain(GEWERBESCHEIN.waehlen);
    expect(h).toContain(GEWERBESCHEIN.spaeter);
    expect(h).not.toContain('role="alert"');
  });

  it('Bestätigung erinnert nur nach „später nachreichen“ an den Gewerbeschein', () => {
    expect(REGISTRIERT.nachreichen).toBe('Denk daran, deinen Gewerbeschein nachzureichen, sonst können wir dich nicht freischalten.');
    expect(html(<Registriert weiter={() => {}} gewerbescheinNachreichen />)).toContain(REGISTRIERT.nachreichen);
    expect(html(<Registriert weiter={() => {}} />)).not.toContain('Gewerbeschein');
  });
});
