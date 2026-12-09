import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Leads } from '../components/partner/Bereich';
import PartnerPortal from '../components/partner/PartnerPortal';
import { Uebersicht } from '../components/partner/Uebersicht';
import type { Lead } from '../lib/leads';
import { BEISPIEL_ID, anzahlText, hinweisSichtbar, hinweisText, offeneAnfragen } from '../lib/neue-anfragen';

// Feedback 20261203T151203-b751c4: neue Leads sollen herausstechen (oben bzw. als Hinweis).
const lead = (id: string, vorname: string, plz: string): Lead => ({
  id, zeit: '2026-12-03T14:00:00+00:00', vorname, nachname: 'Muster', email: `${vorname.toLowerCase()}@example.de`, telefon: null, nachricht: null,
  plz, einwilligung: true, link: 'https://x.de/eyond-home/', konfiguration: {},
  ergebnis: { passt: true, empfehlung: 'ChargeLine BiDi und eyond Energiemanager', ersparnis_jahr: 900, autarkie_heute: 40, autarkie_nachher: 70,
    amortisation_jahre: 8, hardware: 5000, anlage: [{ label: 'PV-Anlage', wert: '9 kWp' }], pruefungen: [] },
});
const JANA = lead('L-1', 'Jana', '64347');
const OLE = lead('L-2', 'Ole', '64331');
const YILMAZ = { name: 'Herr Yilmaz', ort: 'Weiterstadt' };

describe('lib/neue-anfragen: welche Leads sind neu und offen', () => {
  it('Beispiel-Lead zuerst, dann die API-Leads ohne angenommene und abgegebene', () => {
    expect(offeneAnfragen(YILMAZ, [JANA, OLE], []).map((a) => a.id)).toEqual([BEISPIEL_ID, 'L-1', 'L-2']);
    expect(offeneAnfragen(YILMAZ, [JANA, OLE], ['L-1']).map((a) => a.id)).toEqual([BEISPIEL_ID, 'L-2']);
    expect(offeneAnfragen(null, [JANA, OLE], ['L-1', 'L-2'])).toEqual([]);
  });
  it('vor der Annahme nur Vorname und PLZ', () => {
    expect(offeneAnfragen(null, [JANA], [])).toEqual([{ id: 'L-1', name: 'Jana', ort: 'PLZ 64347', quelle: 'eyond-home' }]);
  });
  it('Hinweistext mit Anzahl, erster Anfrage und Rest', () => {
    expect(anzahlText(1)).toBe('1 neue Anfrage');
    expect(anzahlText(2)).toBe('2 neue Anfragen');
    expect(hinweisText([])).toBeNull();
    expect(hinweisText(offeneAnfragen(YILMAZ, [], []))).toBe('1 neue Anfrage: Herr Yilmaz, Weiterstadt');
    expect(hinweisText(offeneAnfragen(YILMAZ, [JANA, OLE], []))).toBe('3 neue Anfragen: Herr Yilmaz, Weiterstadt und 2 weitere');
  });
  it('Hinweis nur auf Übersicht und Leads, bei offenen Anfragen, nicht während der Tour und nach dem Schließen nicht mehr', () => {
    const basis = { anzahl: 1, sicht: 'uebersicht' as const, tourLaeuft: false, geschlossen: false };
    expect(hinweisSichtbar(basis)).toBe(true);
    // Review: auf „Leads“ steht der Bereich „Neue Anfragen“ direkt darunter, das Banner wäre doppelt.
    expect(hinweisSichtbar({ ...basis, sicht: 'leads' })).toBe(false);
    expect(hinweisSichtbar({ ...basis, sicht: 'kompatibilitaet' })).toBe(false);
    expect(hinweisSichtbar({ ...basis, anzahl: 0 })).toBe(false);
    expect(hinweisSichtbar({ ...basis, tourLaeuft: true })).toBe(false);
    expect(hinweisSichtbar({ ...basis, geschlossen: true })).toBe(false);
  });
});

const leadsSeite = (props: Partial<Parameters<typeof Leads>[0]> = {}) => renderToString(
  <Leads lead="offen" kunden={[]} annehmen={() => {}} abgeben={() => {}} einbringen={() => {}} pruefen={() => {}} dokumentiert={[]} dokumentieren={() => {}} {...props} />,
).replaceAll('<!-- -->', '');
const bereichNeu = (html: string) => {
  const start = html.indexOf('id="neue-anfragen"');
  return start < 0 ? '' : html.slice(start, html.indexOf('</section>', start));
};

describe('Deine Leads: Bereich „Neue Anfragen“ oben', () => {
  it('steht vor der übrigen Liste, mit Anzahl, Frist und großen Knöpfen', () => {
    const html = leadsSeite({ hausLaden: { art: 'ok', leads: [JANA] }, offeneHausLeads: [JANA] });
    const neu = bereichNeu(html);
    expect(html.indexOf('Neue Anfragen – bitte reagieren')).toBeLessThan(html.indexOf('In Arbeit'));
    expect(neu).toMatch(/na-zahl[^>]*>2<span class="pa-sr"> offen/);
    for (const t of ['Bitte innerhalb von 48 Stunden annehmen oder abgeben.', 'Herr Yilmaz', 'Jana', 'PLZ 64347', 'Passt zu dir, weil']) expect(neu).toContain(t);
    expect(neu.match(/>Annehmen</g)).toHaveLength(2);
    expect(neu.match(/>Passt nicht</g)).toHaveLength(2);
  });
  it('angenommene Leads stehen nicht mehr oben, sondern in der Liste darunter', () => {
    const html = leadsSeite({ lead: 'angenommen', hausLaden: { art: 'ok', leads: [JANA, OLE] }, hausLeads: [JANA], offeneHausLeads: [OLE] });
    const neu = bereichNeu(html);
    expect(neu).toContain('Ole');
    expect(neu).not.toContain('Herr Yilmaz');
    expect(neu).not.toContain('Jana');
    const unten = html.slice(html.indexOf('In Arbeit'));
    for (const t of ['Herr Yilmaz', 'Kontaktdaten freigeschaltet', 'Jana Muster', 'jana@example.de']) expect(unten).toContain(t);
  });
  it('ohne offene Anfragen gibt es den Bereich nicht', () => {
    expect(bereichNeu(leadsSeite({ lead: 'abgegeben' }))).toBe('');
  });
});

describe('Hinweis auf neue Anfragen und Übersicht', () => {
  const portal = (screen: 'uebersicht' | 'leads' | 'kompatibilitaet', tour = false) =>
    renderToString(<PartnerPortal start={{ angemeldet: true, screen, tour }} />).replaceAll('<!-- -->', '');
  it('erscheint nach der Anmeldung auf der Übersicht mit Link zu den Leads, nicht auf Leads selbst', () => {
    const html = portal('uebersicht');
    expect(html).toContain('class="na-hinweis"');
    expect(html).toContain('1 neue Anfrage: Herr Yilmaz, Weiterstadt');
    expect(html).toContain('Jetzt ansehen');
    expect(portal('leads')).not.toContain('class="na-hinweis"');
    expect(portal('kompatibilitaet')).not.toContain('class="na-hinweis"');
  });
  it('nicht während der Onboarding-Tour', () => {
    expect(portal('uebersicht', true)).not.toContain('class="na-hinweis"');
  });
  it('die Übersicht stellt die Leads-Karte bei neuen Anfragen nach vorn und hebt sie hervor', () => {
    const uebersicht = (n: number) => renderToString(<Uebersicht gesehen={[]} termin={null} neueAnfragen={n} dokumentiert={[]} zeige={() => {}} />).replaceAll('<!-- -->', '');
    const mit = uebersicht(2);
    expect(mit).toContain('na-karte');
    expect(mit).toContain('2 neue Anfragen');
    expect(mit.indexOf('Jetzt reagieren')).toBeLessThan(mit.indexOf('Kompatibilität prüfen'));
    const ohne = uebersicht(0);
    expect(ohne).not.toContain('na-karte');
    expect(ohne).toContain('Kein offener Lead');
  });
});
