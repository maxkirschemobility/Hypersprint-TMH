import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Abschluss from '../components/konfigurator/Abschluss';
import CheckSenden from '../components/konfigurator/CheckSenden';
import Konfigurator from '../components/konfigurator/Konfigurator';
import { abschlussNach } from '../lib/abschluss';
import { LEERES_SENDEN_FORMULAR, pruefeSenden, vornameAus } from '../lib/check-senden';
import { START_ZUSTAND, berechne, ergebnisIndex, type KonfigZustand } from '../lib/konfigurator';

const ERGEBNIS = ergebnisIndex('kunde');
const Z: KonfigZustand = {
  ...START_ZUSTAND, schritt: ERGEBNIS, weitester: ERGEBNIS, plz: '64347', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'ja', speicherKwh: 10,
  auto: 'ja', marke: 'vw', wallbox: 'nein', hems: 'nein',
};
const E = berechne(Z, new Date('2026-12-03'));
const leer = () => {};
const text = (html: string) => html.replace(/<!-- -->/g, '');
const GUT = { firma: 'Elektro Muster', instEmail: 'info@muster.de', name: 'Jana Beispiel', email: 'jana@beispiel.de' };

describe('lib/check-senden', () => {
  it('vollständiges Formular hat keine Fehler, Betrieb bleibt optional', () => {
    expect(pruefeSenden(GUT)).toEqual({});
    expect(pruefeSenden({ ...GUT, firma: '' })).toEqual({});
  });
  it('Name und eigene E-Mail sind Pflicht', () => {
    const f = pruefeSenden({ ...GUT, name: '  ', email: '' });
    expect(f.name).toBe('Bitte trag deinen Namen ein.');
    expect(f.email).toBe('Bitte trag deine E-Mail-Adresse ein.');
  });
  it('prüft das Format beider E-Mail-Adressen', () => {
    const f = pruefeSenden({ ...GUT, email: 'jana@', instEmail: 'kein-mail' });
    expect(f.email).toContain('Das sieht nicht nach einer E-Mail-Adresse aus');
    expect(f.instEmail).toContain('Das sieht nicht nach einer E-Mail-Adresse aus');
  });
  it('leeres Formular meldet Installateur-Mail, Name und E-Mail', () => {
    expect(Object.keys(pruefeSenden(LEERES_SENDEN_FORMULAR)).sort()).toEqual(['email', 'instEmail', 'name']);
  });
  it('Vorname für den Abschluss ist das erste Wort des Namens', () => {
    expect(vornameAus('  Jana  Beispiel ')).toBe('Jana');
    expect(vornameAus('')).toBe('');
  });
});

describe('Formular „An meinen Installateur senden“', () => {
  it('hat Felder für Betrieb, Installateur-Mail, deinen Namen und deine E-Mail-Adresse', () => {
    const h = text(renderToString(<CheckSenden onSenden={leer} onAbbrechen={leer} />));
    expect(h).toContain('Betrieb');
    expect(h).toContain('E-Mail deines Installateurs');
    expect(h).toContain('Dein Name');
    expect(h).toContain('Deine E-Mail-Adresse');
    expect(h).toContain('id="kf-handoff-name"');
    expect(h).toContain('id="kf-handoff-email"');
    expect(h).toContain('>Check senden</button>');
    expect(h).toContain('>Abbrechen</button>');
    expect(h).not.toContain('class="if-fehler"');
  });
  it('zeigt nach dem Absendeversuch die Fehler direkt am Feld', () => {
    const h = text(renderToString(<CheckSenden onSenden={leer} onAbbrechen={leer} start={{ ...GUT, name: '', email: 'jana@' }} versuchtStart />));
    expect(h).toContain('id="kf-handoff-name-fehler"');
    expect(h).toContain('Bitte trag deinen Namen ein.');
    expect(h).toContain('id="kf-handoff-email-fehler"');
    expect(h).toMatch(/id="kf-handoff-email"[^>]*aria-invalid="true"/);
    expect(h).not.toContain('id="kf-handoff-instEmail-fehler"');
  });
});

describe('Abschluss nach „An meinen Installateur senden“', () => {
  it('begrüßt mit Vornamen und nennt die E-Mail-Adresse, unter der sich der Installateur meldet', () => {
    const stand = abschlussNach('send', 'Jana', 'jana@beispiel.de');
    expect(stand).toEqual({ art: 'send', vorname: 'Jana', email: 'jana@beispiel.de' });
    const h = text(renderToString(<Abschluss z={Z} e={E} stand={stand} onZurueck={leer} onStart={leer} />));
    expect(h).toContain('Schön, dass du dabei bist, Jana.');
    expect(h).toContain('jana@beispiel.de');
  });
});

describe('Kunden-Ergebnis ohne „Dein Setup“', () => {
  it('zeigt den Setup-Block nicht mehr, „Angaben anpassen“ oben bleibt', () => {
    const h = text(renderToString(<Konfigurator vorbelegung={Z} />));
    expect(h).not.toContain('id="kf-setup"');
    expect(h).not.toContain('Passe deine Angaben direkt hier an.');
    expect(h).toContain('Angaben anpassen');
    expect(h).toContain('id="kf-handoff"');
  });
  it('Installateur-Variante behält den Block', () => {
    const h = renderToString(<Konfigurator variante="installateur" vorbelegung={{ ...Z, schritt: ergebnisIndex('installateur') }} />);
    expect(h).toContain('id="kf-setup"');
  });
});
