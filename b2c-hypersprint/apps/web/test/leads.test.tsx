import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import InstallateurFinden, { anlageZeilen } from '../components/konfigurator/InstallateurFinden';
import { VarianteKontext } from '../components/konfigurator/variante';
import Weiter from '../components/konfigurator/Weiter';
import { LeadKarte } from '../components/partner/EyondHomeLeads';
import { LeadKompatibilitaetsCheck } from '../components/partner/LeadKompatibilitaetsCheck';
import { START_ZUSTAND, berechne, ergebnisIndex, type KonfigZustand } from '../lib/konfigurator';
import {
  EINWILLIGUNG_TEXT, GRENZEN, LEERES_LEAD_FORMULAR, alsLead, ergebnisBlock, leadIbnProjekt, pruefeLead, vorbelegungAusLead,
  type Lead, type LeadFormular,
} from '../lib/leads';

const Z: KonfigZustand = {
  ...START_ZUSTAND, schritt: 6, weitester: 6, plz: '64347', stellplatz: 'ja', personen: 3, pv: 'ja', kwp: 9, speicher: 'ja', speicherKwh: 10,
  auto: 'ja', marke: 'vw', wallbox: 'nein', hems: 'nein', wp: 'ja', wpKwh: 4000, wechsel: null,
  geraete: { ...START_ZUSTAND.geraete, pv: { name: 'SMA', klasse: 'kompatibel' } },
};
const E = berechne(Z, new Date('2026-12-03'));
const FORMULAR: LeadFormular = { vorname: ' Jana ', nachname: 'Krüger', email: 'jana@example.de', telefon: '', nachricht: 'Gern nachmittags', einwilligung: true };
const ergebnis = ergebnisBlock(E, anlageZeilen(Z, E));
const LEAD: Lead = { id: 'L-ABC123', zeit: '2026-12-03T14:00:00+00:00', ...alsLead(FORMULAR, Z, ergebnis, 'https://x.de/eyond-home/?plz=64347#konfigurator')! };

describe('lib/leads: Validierung', () => {
  it('verlangt Vorname, Nachname, E-Mail und Einwilligung, Telefon und Nachricht sind optional', () => {
    expect(Object.keys(pruefeLead(LEERES_LEAD_FORMULAR)).sort()).toEqual(['einwilligung', 'email', 'nachname', 'vorname']);
    expect(pruefeLead(FORMULAR)).toEqual({});
  });
  it('prüft Formate und Grenzen', () => {
    const f = pruefeLead({ ...FORMULAR, email: 'kaputt', telefon: 'abc', vorname: 'x'.repeat(GRENZEN.vorname + 1), nachricht: 'x'.repeat(GRENZEN.nachricht + 1) });
    expect(Object.keys(f).sort()).toEqual(['email', 'nachricht', 'telefon', 'vorname']);
  });
  it('ohne Häkchen kein Lead', () => {
    expect(alsLead({ ...FORMULAR, einwilligung: false }, Z, ergebnis, 'https://x.de')).toBeNull();
  });
  it('baut den Lead mit ganzem Zustand, PLZ und Ergebnisblock', () => {
    expect(LEAD.vorname).toBe('Jana');
    expect(LEAD.telefon).toBeNull();
    expect(LEAD.plz).toBe('64347');
    expect(LEAD.konfiguration).toEqual({ ...Z });
    expect(LEAD.ergebnis.passt).toBe(true);
    expect(LEAD.ergebnis.anlage.map((a) => a.label)).toEqual(['Zuhause', 'PV-Anlage', 'Heimspeicher', 'Wärmepumpe', 'E-Auto', 'Energiemanager', 'Smart Meter']);
    expect(LEAD.ergebnis.pruefungen.every((p) => ['ok', 'pruefen', 'neu', 'fehlt'].includes(p.stand))).toBe(true);
    expect(LEAD.ergebnis.autarkie_nachher).toBeGreaterThanOrEqual(0);
    expect(LEAD.ergebnis.autarkie_nachher).toBeLessThanOrEqual(100);
    expect(JSON.stringify(LEAD.konfiguration).length).toBeLessThan(GRENZEN.konfiguration);
  });
  it('Inbetriebnahme-Projekt mit vollem Namen und PLZ', () => {
    expect(leadIbnProjekt(LEAD)).toEqual({ id: 'lead-L-ABC123', name: 'Jana Krüger', ort: '64347' });
  });
});

describe('lib/leads: Vorbelegung des Kompatibilitäts-Checks', () => {
  it('übernimmt die Angaben des Kunden und öffnet die Empfehlung', () => {
    const v = vorbelegungAusLead(LEAD.konfiguration);
    expect(v).toMatchObject({ plz: '64347', pv: 'ja', kwp: 9, speicher: 'ja', auto: 'ja', marke: 'vw', wp: 'ja', wpKwh: 4000 });
    expect(v.geraete?.pv.name).toBe('SMA');
    expect(v.schritt).toBe(ergebnisIndex('installateur'));
  });
  it('ignoriert unbekannte Felder und falsche Typen', () => {
    const v = vorbelegungAusLead({ plz: 64347, kwp: 'viel', unbekannt: 1, pv: 'ja', zeitraum: 'monat' });
    expect(v).toEqual({ pv: 'ja', schritt: ergebnisIndex('installateur'), weitester: ergebnisIndex('installateur') });
  });
  it('rendert den Kompatibilitäts-Check vorbelegt in der Installateur-Variante', () => {
    const html = renderToString(<LeadKompatibilitaetsCheck name="Jana Krüger" vorbelegung={vorbelegungAusLead(LEAD.konfiguration)} zuLeads={() => {}} />);
    expect(html).toContain('Kompatibilitäts-Check für Jana Krüger');
    expect(html).not.toContain('Home-Check');
    expect(html).toContain('Empfohlenes Setup für deinen Kunden');
  });
});

describe('Dialog „Installateur finden“', () => {
  const zeige = (versucht = false, f = LEERES_LEAD_FORMULAR) => renderToString(
    <InstallateurFinden z={Z} e={E} offen onSchliessen={() => {}} onGesendet={() => {}} start={f} versuchtStart={versucht} />,
  );
  it('hat alle Felder und das Pflicht-Häkchen', () => {
    const html = zeige();
    for (const t of ['Vorname', 'Nachname', 'E-Mail', 'Telefon (optional)', 'Kurze Nachricht (optional)', EINWILLIGUNG_TEXT, 'Anfrage senden']) expect(html).toContain(t);
    expect(html).toMatch(/type="checkbox"[^>]*required=""/);
  });
  it('zeigt nach dem Absendeversuch ohne Häkchen eine Meldung', () => {
    expect(zeige(true, { ...FORMULAR, einwilligung: false })).toContain('Bitte bestätige, dass wir deine Angaben an einen Partnerbetrieb weitergeben dürfen.');
  });
  it('„So geht es weiter“ hat den Knopf nur in der Kunden-Variante', () => {
    expect(renderToString(<Weiter z={Z} e={E} />)).toContain('Installateur finden');
    expect(renderToString(<VarianteKontext.Provider value="installateur"><Weiter z={Z} e={E} /></VarianteKontext.Provider>)).toBe('');
  });
});

describe('Portal: Lead-Karte', () => {
  const karte = (angenommen: boolean) => renderToString(
    <LeadKarte lead={{ ...LEAD, telefon: '0171 2345678' }} angenommen={angenommen} annehmen={() => {}} ibn={<button>Inbetriebnahme dokumentieren</button>} />,
  );
  it('zeigt vor der Annahme nur Vorname, PLZ und Anlage', () => {
    const html = karte(false);
    for (const t of ['Jana', 'PLZ 64347', 'Neu über eyond Home', 'PV-Anlage', 'Heimspeicher', 'E-Auto', 'Empfehlung', 'Ersparnis-Richtwert', 'Prüfliste', '>Annehmen<', 'Passt nicht']) expect(html).toContain(t);
    for (const t of ['Krüger', 'jana@example.de', '0171 2345678', 'Gern nachmittags', 'Details ansehen', 'Inbetriebnahme dokumentieren']) expect(html).not.toContain(t);
  });
  it('zeigt nach der Annahme Kontaktdaten, Details und Inbetriebnahme', () => {
    const html = karte(true);
    for (const t of ['Jana Krüger', 'jana@example.de', '0171 2345678', 'Gern nachmittags', 'Details ansehen', 'Inbetriebnahme dokumentieren', 'Angenommen']) expect(html).toContain(t);
    expect(html).not.toContain('>Annehmen<'); expect(html).not.toContain('Passt nicht');
  });
});
