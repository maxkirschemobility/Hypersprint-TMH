import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AngebotVormerken from '../components/konfigurator/AngebotVormerken';
import { anlageZeilen } from '../components/konfigurator/InstallateurFinden';
import Konfigurator from '../components/konfigurator/Konfigurator';
import Weiter from '../components/konfigurator/Weiter';
import { VorgemerkteAngeboteAnzeige } from '../components/service/VorgemerkteAngebote';
import ServicePage from '../app/service/page';
import {
  EINWILLIGUNG_TEXT, GRENZEN, KLEINSCHRIFT, LEERES_ANGEBOT_FORMULAR, alsAngebot, dankeText, kurzergebnis, pruefeAngebot,
  type Angebot, type AngebotFormular,
} from '../lib/angebote';
import { START_ZUSTAND, berechne, ergebnisIndex, ganz, type KonfigZustand } from '../lib/konfigurator';
import { ergebnisBlock } from '../lib/leads';

const Z: KonfigZustand = {
  ...START_ZUSTAND, schritt: ergebnisIndex('kunde'), weitester: ergebnisIndex('kunde'), plz: '64347', stellplatz: 'ja', pv: 'ja', kwp: 9,
  speicher: 'nein', auto: 'ja', marke: 'vw', wallbox: 'nein', hems: 'nein', wp: 'nein', wechsel: 'ja',
};
const E = berechne(Z, new Date('2026-12-03'));
const FORMULAR: AngebotFormular = { email: ' jana@example.de ', vorname: '', einwilligung: true };
const ERGEBNIS = ergebnisBlock(E, anlageZeilen(Z, E));
const ANGEBOT: Angebot = { id: 'A-ABC123', zeit: '2026-12-03T14:00:00+00:00', ...alsAngebot(FORMULAR, Z, ERGEBNIS, 'https://x.de/eyond-home/?plz=64347#konfigurator')! };

describe('lib/angebote: Validierung', () => {
  it('verlangt E-Mail und Einwilligung, Vorname ist optional', () => {
    expect(Object.keys(pruefeAngebot(LEERES_ANGEBOT_FORMULAR)).sort()).toEqual(['einwilligung', 'email']);
    expect(pruefeAngebot(FORMULAR)).toEqual({});
  });
  it('prüft E-Mail-Format und Länge des Vornamens', () => {
    expect(Object.keys(pruefeAngebot({ ...FORMULAR, email: 'kaputt', vorname: 'x'.repeat(GRENZEN.vorname + 1) })).sort()).toEqual(['email', 'vorname']);
  });
  it('ohne Häkchen keine Vormerkung', () => {
    expect(alsAngebot({ ...FORMULAR, einwilligung: false }, Z, ERGEBNIS, 'https://x.de')).toBeNull();
  });
  it('baut die Vormerkung mit ganzem Zustand, Ergebnis und Link', () => {
    expect(ANGEBOT.email).toBe('jana@example.de');
    expect(ANGEBOT.vorname).toBeNull();
    expect(ANGEBOT.konfiguration).toEqual({ ...Z });
    expect(ANGEBOT.link).toContain('#konfigurator');
    expect(ANGEBOT.ergebnis.passt).toBe(true);
  });
  it('Kurzergebnis nennt Ersparnis, Autarkie und Hardware, sonst die Gründe', () => {
    expect(kurzergebnis(ANGEBOT)).toMatch(/€ (Ersparnis|Mehrkosten) pro Jahr · Autarkie \d+ % → \d+ % · Hardware/);
    expect(kurzergebnis({ ergebnis: { ...ANGEBOT.ergebnis, passt: false, empfehlung: 'Passt gerade nicht.' } })).toBe('Passt gerade nicht.');
  });
  it('Dank nennt die E-Mail', () => {
    expect(dankeText('a@b.de')).toBe('Danke! Wir schicken dir dein Angebot an a@b.de.');
  });
});

describe('„Mit Installateur umsetzen“ (Feedback 20261203T202900-f571db)', () => {
  const html = renderToString(<Weiter z={Z} e={E} />);
  it('Wahl im Dialog: bereits einen Installateur oder Partnerinstallateur finden, „Angebot vormerken“ als Link', () => {
    for (const t of ['Ich habe bereits einen Installateur', 'Partnerinstallateur finden', 'Erst Angebot vormerken.', KLEINSCHRIFT]) expect(html).toContain(t);
    expect(html.match(/class="ux-handoff-choice"/g)).toHaveLength(2);
    expect(html).toContain('class="kf-umsetzen-link"');
  });
  it('feste Leiste unten: Stromkosten mit eyond Home, heute durchgestrichen, PDF und Umsetzen', () => {
    const leiste = html.slice(html.indexOf('class="kf-leiste"'));
    expect(leiste).toContain(`${ganz(E.nachher.netto)} €`);
    expect(leiste).toMatch(new RegExp(`<s[^>]*>${ganz(E.vorher.netto).replace('.', '\\.')} €</s>`));
    expect(leiste).toContain('Angebot als PDF speichern');
    expect(leiste).toContain('Angebot bei Installateur einholen');
    expect(leiste).not.toContain('Mit Installateur umsetzen');
  });
});

describe('Dialog „Angebot vormerken“', () => {
  const zeige = (versucht = false, f = LEERES_ANGEBOT_FORMULAR) => renderToString(
    <AngebotVormerken z={Z} e={E} offen onSchliessen={() => {}} onGesendet={() => {}} start={f} versuchtStart={versucht} />,
  );
  it('hat E-Mail, optionalen Vornamen und das Pflicht-Häkchen', () => {
    const html = zeige();
    for (const t of ['E-Mail', 'Vorname (optional)', EINWILLIGUNG_TEXT]) expect(html).toContain(t);
    expect(html).toMatch(/type="checkbox"[^>]*required=""/);
  });
  it('zeigt nach dem Absendeversuch Meldungen zu E-Mail und Einwilligung', () => {
    const html = zeige(true, { ...LEERES_ANGEBOT_FORMULAR, email: 'kaputt' });
    expect(html).toContain('Das sieht nicht nach einer E-Mail-Adresse aus.');
    expect(html).toContain('Bitte bestätige, dass wir dir dein Angebot per E-Mail schicken dürfen.');
  });
});

describe('Kunden- und Installateur-Variante', () => {
  it('Kunden-Variante: kein PDF-Knopf, keine Prüfliste', () => {
    const html = renderToString(<Konfigurator vorbelegung={Z} />);
    expect(html).not.toContain('Als PDF speichern oder drucken');
    expect(html).not.toContain('Was dein Installateur noch prüft');
    expect(html).toContain('Angebot vormerken');
  });
  it('Installateur-Variante: PDF-Knopf und Prüfliste bleiben, kein „Angebot vormerken“', () => {
    const z = { ...Z, schritt: ergebnisIndex('installateur'), weitester: ergebnisIndex('installateur') };
    const html = renderToString(<Konfigurator vorbelegung={z} variante="installateur" />);
    expect(html).toContain('Als PDF speichern oder drucken');
    expect(html).toContain('Das prüfst du vor Ort');
    expect(html).not.toContain('Angebot vormerken');
  });
});

describe('/service/: Vorgemerkte Angebote', () => {
  it('Seite hat den Abschnitt', () => {
    expect(renderToString(<ServicePage />)).toContain('Vorgemerkte Angebote');
  });
  it('listet E-Mail, Zeit, Kurzergebnis und Link zur Konfiguration', () => {
    const html = renderToString(<VorgemerkteAngeboteAnzeige zustand={{ art: 'ok', angebote: [{ ...ANGEBOT, vorname: 'Jana' }] }} />);
    for (const t of ['Jana · jana@example.de', '3.12.2026', 'Autarkie', 'Konfiguration öffnen', 'https://x.de/eyond-home/?plz=64347#konfigurator']) expect(html).toContain(t);
  });
  it('zeigt leeren Stand und Fehler', () => {
    expect(renderToString(<VorgemerkteAngeboteAnzeige zustand={{ art: 'ok', angebote: [] }} />)).toContain('Noch keine vorgemerkten Angebote.');
    expect(renderToString(<VorgemerkteAngeboteAnzeige zustand={{ art: 'fehler' }} />)).toContain('nicht erreichbar');
  });
});

describe('Kunden-PDF ohne Prüfliste', () => {
  it('Druckblatt der Kunden-Variante zeigt „Was dein Installateur noch prüft“ nicht', async () => {
    const { renderToString } = await import('react-dom/server');
    const { Druckblatt } = await import('../components/konfigurator/Druckblatt');
    const { ERGEBNIS, START_ZUSTAND, berechne } = await import('../lib/konfigurator');
    const z = { ...START_ZUSTAND, schritt: ERGEBNIS, plz: '64347', pv: 'ja' as const, kwp: 9, speicher: 'nein' as const, auto: 'ja' as const, marke: 'mercedes', modell: 'glc', wallbox: 'nein' as const, wp: 'nein' as const, hems: 'nein' as const };
    const html = renderToString(<Druckblatt z={z} e={berechne(z, new Date(2026, 11, 3))} link="https://example.test/" datum={new Date(2026, 11, 3)} />);
    expect(html).not.toContain('Was dein Installateur noch prüft');
  });
});
