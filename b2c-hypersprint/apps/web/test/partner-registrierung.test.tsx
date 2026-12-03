import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPortal from '../components/partner/PartnerPortal';
import { INSTALLATIONEN, ZUGANG } from '../content/partner/onboarding';
import { INSTALLATIONEN_MAX, pruefeAnzahl } from '../lib/partner-registrierung';
import type { ScreenId } from '../lib/partner';

const portal = (screen: ScreenId) => renderToString(<PartnerPortal start={{ angemeldet: false, screen }} />).replaceAll('<!-- -->', '');
/** Nur das Portal, ohne die eingeklappte Moderations-Hilfe am Seitenende. */
const ohneModeration = (html: string) => html.split('<details class="pa-wrap pa-mod"')[0];

describe('Registrierung: Installationen im letzten Jahr', () => {
  it('leer ist erlaubt (freiwillig), auch nur Leerzeichen', () => {
    expect(pruefeAnzahl('')).toEqual({ ok: true, wert: null });
    expect(pruefeAnzahl('   ')).toEqual({ ok: true, wert: null });
  });

  it('nimmt ganze Zahlen von 0 bis zur Obergrenze', () => {
    expect(pruefeAnzahl('0')).toEqual({ ok: true, wert: 0 });
    expect(pruefeAnzahl(' 25 ')).toEqual({ ok: true, wert: 25 });
    expect(pruefeAnzahl(String(INSTALLATIONEN_MAX))).toEqual({ ok: true, wert: INSTALLATIONEN_MAX });
  });

  it.each(['-3', '1.5', '2,5', 'zehn', '1e3', '+4'])('lehnt „%s“ ab', (eingabe) => {
    const p = pruefeAnzahl(eingabe);
    expect(p.ok).toBe(false);
    if (!p.ok) expect(p.fehler).toContain('ganze Zahl');
  });

  it('lehnt Werte über der Obergrenze ab', () => {
    const p = pruefeAnzahl(String(INSTALLATIONEN_MAX + 1));
    expect(p).toEqual({ ok: false, fehler: 'Bitte höchstens 5.000 eingeben.' });
  });

  it('„Partner werden“ zeigt die Frage mit zwei freiwilligen Zahlenfeldern', () => {
    const html = portal('einladung');
    expect(html).toContain(`<legend class="pa-label">${INSTALLATIONEN.frage}</legend>`);
    expect(INSTALLATIONEN.frage).toBe('Wie viele Installationen hast du letztes Jahr ca. umgesetzt?');
    for (const f of INSTALLATIONEN.felder) {
      expect(html).toContain(`<span>${f.label}</span>`);
      const feld = html.match(new RegExp(`<input id="${f.id}"[^>]*>`))?.[0] ?? '';
      expect(feld).toContain('type="number"');
      expect(feld).toContain('min="0"');
      expect(feld).toContain(`max="${INSTALLATIONEN_MAX}"`);
      expect(feld).toContain('step="1"');
      expect(feld).not.toContain('required');
    }
    expect(INSTALLATIONEN.felder.map((f) => f.label)).toEqual(['Wallboxen', 'PV-Anlagen']);
    expect(html).not.toContain('role="alert"');
  });
});

describe('Anmeldeseite: anmelden oder registrieren', () => {
  it('sagt beim Formular „Du bist bereits Partner? Hier anmelden“ und darunter „Noch kein Partner? Hier registrieren“', () => {
    const html = ohneModeration(portal('anmeldung'));
    expect(html).toContain('<h3>Du bist bereits Partner? Hier anmelden</h3>');
    expect(html).toContain(`${ZUGANG.nochKeinPartner} <button type="button" class="pa-link">${ZUGANG.registrieren}</button>`);
    expect(`${ZUGANG.nochKeinPartner} ${ZUGANG.registrieren}`).toBe('Noch kein Partner? Hier registrieren');
    expect(html).toContain('>Anmelden</button>');
  });
});
