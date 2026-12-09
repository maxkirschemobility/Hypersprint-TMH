import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Leads } from '../components/partner/Bereich';
import { LEAD_YILMAZ } from '../content/partner/leads';
import { EYOND_LEAD } from '../content/partner/onboarding';
import type { Lead } from '../lib/leads';
import { BEISPIEL_ID, anfrageBeispiel, anfrageHaus, karteOeffnet, tasteOeffnet } from '../lib/neue-anfragen';

// Feedback 20261203T153546-e19ee2: offene Anfragen bekommen „Details ansehen“, die Karte selbst ist anklickbar.
const JANA: Lead = {
  id: 'L-1', zeit: '2026-12-03T14:00:00+00:00', vorname: 'Jana', nachname: 'Muster', email: 'jana@example.de', telefon: '0171 2345678',
  nachricht: 'Bitte nachmittags anrufen', plz: '64347', einwilligung: true, link: 'https://x.de/eyond-home/',
  konfiguration: { pv: 'ja', speicher: 'nein', auto: 'ja', wallbox: 'nein', wp: 'ja' },
  ergebnis: { passt: true, empfehlung: 'ChargeLine BiDi und eyond Energiemanager', ersparnis_jahr: 900, autarkie_heute: 40, autarkie_nachher: 70,
    amortisation_jahre: 8, hardware: 5000, anlage: [{ label: 'PV-Anlage', wert: '9 kWp' }], pruefungen: [] },
};

describe('lib/neue-anfragen: Details einer offenen Anfrage (datensparsam)', () => {
  it('Beispiel-Lead: Anrede, PLZ/Ort, Entfernung, Vorhandenes, Wunsch, Gründe und Check', () => {
    const d = anfrageBeispiel(EYOND_LEAD, LEAD_YILMAZ.ort, LEAD_YILMAZ.check, [['PV-Anlage', '8,5 kWp']]);
    expect(d).toEqual({
      id: BEISPIEL_ID, name: 'Herr Yilmaz', ort: '64331 Weiterstadt', entfernung: '9 km',
      vorhanden: 'PV, Heimspeicher, E-Auto', wunsch: 'Wallbox',
      gruende: EYOND_LEAD.gruende, check: [['PV-Anlage', '8,5 kWp']],
    });
  });
  it('API-Lead: nur Vorname und PLZ, keine Kontaktdaten, Nachname oder Nachricht', () => {
    const d = anfrageHaus(JANA);
    expect(d.name).toBe('Jana');
    expect(d.ort).toBe('PLZ 64347');
    expect(d.entfernung).toBeNull();
    expect(d.vorhanden).toBe('PV, E-Auto, Wärmepumpe');
    expect(d.check).toContainEqual(['PV-Anlage', '9 kWp']);
    expect(d.check).toContainEqual(['Empfehlung', 'ChargeLine BiDi und eyond Energiemanager']);
    expect(d.gruende.length).toBeGreaterThan(0);
    const text = JSON.stringify(d);
    for (const t of ['Muster', 'jana@example.de', '0171', 'nachmittags']) expect(text).not.toContain(t);
  });
  it('ohne Angaben zur Anlage steht „keine Angabe“', () => {
    expect(anfrageHaus({ ...JANA, konfiguration: {} }).vorhanden).toBe('keine Angabe');
  });
  it('Klick auf die Karte öffnet nur, wenn er nicht von einem Knopf, Link oder der Prüfliste kommt', () => {
    const knoten = (treffer: boolean) => ({ closest: () => (treffer ? {} : null) });
    expect(karteOeffnet(knoten(false))).toBe(true);
    expect(karteOeffnet(knoten(true))).toBe(false);
    expect(karteOeffnet(null)).toBe(false);
  });
  it('Enter und Leertaste öffnen nur, wenn die Karte selbst den Fokus hat', () => {
    expect(tasteOeffnet('Enter', true)).toBe(true);
    expect(tasteOeffnet(' ', true)).toBe(true);
    expect(tasteOeffnet('Enter', false)).toBe(false);
    expect(tasteOeffnet('a', true)).toBe(false);
  });
});

const seite = (props: Partial<Parameters<typeof Leads>[0]> = {}) => renderToString(
  <Leads lead="offen" kunden={[]} annehmen={() => {}} abgeben={() => {}} einbringen={() => {}} pruefen={() => {}} dokumentiert={[]} dokumentieren={() => {}}
    hausLaden={{ art: 'ok', leads: [JANA] }} offeneHausLeads={[JANA]} {...props} />,
).replaceAll('<!-- -->', '');
const bereichNeu = (html: string) => {
  const start = html.indexOf('id="neue-anfragen"');
  return start < 0 ? '' : html.slice(start, html.indexOf('</section>', start));
};

describe('Neue Anfragen: Details ansehen', () => {
  it('jede offene Anfrage hat „Details ansehen“ und ist als Karte fokussierbar', () => {
    const neu = bereichNeu(seite());
    expect(neu.match(/>Details ansehen</g)).toHaveLength(2);
    expect(neu.match(/class="pa-lead-item[^"]*na-klickbar[^"]*"[^>]*tabindex="0"/g)).toHaveLength(2);
  });
  it('Detail des Beispiel-Leads: datensparsam mit Annehmen und Passt nicht', () => {
    const html = seite({ anfrageStart: BEISPIEL_ID });
    expect(html).not.toContain('id="neue-anfragen"');
    for (const t of ['Herr Yilmaz', '64331 Weiterstadt', '9 km', 'Wallbox', 'Passt zu dir, weil', 'Kompatibilitäts-Check des Kunden',
      'Kontaktdaten siehst du, sobald du annimmst', '>Annehmen<', '>Passt nicht<', 'Zurück zu den Leads']) expect(html).toContain(t);
    for (const t of ['yilmaz@example.de', '0170', 'Pro Score', 'Premium']) expect(html).not.toContain(t);
  });
  it('Detail eines API-Leads: Vorname, PLZ und Check, ohne Kontaktdaten', () => {
    const html = seite({ anfrageStart: 'L-1' });
    for (const t of ['Jana', 'PLZ 64347', '9 kWp', 'Kontaktdaten siehst du, sobald du annimmst', '>Annehmen<', '>Passt nicht<']) expect(html).toContain(t);
    for (const t of ['Muster', 'jana@example.de', '0171', 'nachmittags']) expect(html).not.toContain(t);
  });
  it('unbekannte oder schon beantwortete Anfrage zeigt wieder die Liste', () => {
    expect(seite({ lead: 'angenommen', anfrageStart: BEISPIEL_ID })).toContain('id="neue-anfragen"');
  });
});
