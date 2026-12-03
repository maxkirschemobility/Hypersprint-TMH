import { describe, expect, it } from 'vitest';
import { IBN_START, type Protokoll } from '../lib/inbetriebnahme';
import { aktuellerStatus, aufteilen } from '../lib/lead-details';
import type { Lead } from '../lib/leads';
import { BEISPIEL_ID } from '../lib/neue-anfragen';
import {
  PORTAL_START, dokumentiert, ibnProjekte, meldung, naechsteKundenId, offen, offeneHausLeads, portalReducer, schaltetVideosFrei,
  type PortalAktion, type PortalZustand,
} from '../lib/portal-zustand';

const lead = (id: string, vorname: string, plz: string): Lead => ({
  id, zeit: '2026-12-03T14:00:00+00:00', vorname, nachname: 'Muster', email: `${vorname.toLowerCase()}@example.de`, telefon: null, nachricht: null,
  plz, einwilligung: true, link: 'https://x.de/eyond-home/', konfiguration: {},
  ergebnis: { passt: true, empfehlung: 'ChargeLine BiDi und eyond Energiemanager', ersparnis_jahr: 900, autarkie_heute: 40, autarkie_nachher: 70,
    amortisation_jahre: 8, hardware: 5000, anlage: [], pruefungen: [] },
});
const JANA = lead('L-1', 'Jana', '64347');
const OLE = lead('L-2', 'Ole', '64331');
const KUNDE = { name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt', tags: ['PV'] };
const HEUTE = new Date('2026-12-03T10:00:00Z');
const nach = (...aktionen: PortalAktion[]): PortalZustand => aktionen.reduce(portalReducer, PORTAL_START);

describe('lib/portal-zustand: Beispiel-Lead (Herr Yilmaz)', () => {
  it('startet offen und zählt als neue Anfrage', () => {
    expect(PORTAL_START.lead).toBe('offen');
    expect(offen(PORTAL_START, []).map((a) => a.id)).toEqual([BEISPIEL_ID]);
  });
  it('leadAnnehmen: angenommen, nicht mehr offen, neues Inbetriebnahme-Projekt', () => {
    const z = nach({ typ: 'leadAnnehmen' });
    expect(z.lead).toBe('angenommen');
    expect(offen(z, [])).toEqual([]);
    expect(ibnProjekte(z).map((p) => p.id)).toEqual(['erstprojekt', 'eyond-lead']);
  });
  it('leadAbgeben: abgegeben, nicht mehr offen, kein Projekt', () => {
    const z = nach({ typ: 'leadAbgeben' });
    expect(z.lead).toBe('abgegeben');
    expect(offen(z, [])).toEqual([]);
    expect(ibnProjekte(z).map((p) => p.id)).toEqual(['erstprojekt']);
  });
});

describe('lib/portal-zustand: Anfragen aus „Installateur finden“', () => {
  it('anfrageAnnehmen: der Lead wandert aus den offenen Anfragen nach „In Arbeit“', () => {
    const z = nach({ typ: 'anfrageAnnehmen', lead: JANA });
    expect(z.hausLeads).toEqual([JANA]);
    expect(offeneHausLeads(z, [JANA, OLE])).toEqual([OLE]);
    expect(offen(z, [JANA, OLE]).map((a) => a.id)).toEqual([BEISPIEL_ID, 'L-2']);
    expect(ibnProjekte(z).map((p) => p.id)).toContain('lead-L-1');
  });
  it('doppelt annehmen legt den Lead nicht zweimal an', () => {
    expect(nach({ typ: 'anfrageAnnehmen', lead: JANA }, { typ: 'anfrageAnnehmen', lead: JANA }).hausLeads).toHaveLength(1);
  });
  it('anfrageAbgeben: verschwindet aus den offenen, ohne „In Arbeit“', () => {
    const z = nach({ typ: 'anfrageAbgeben', id: 'L-2' }, { typ: 'anfrageAbgeben', id: 'L-2' });
    expect(z.hausAbgegeben).toEqual(['L-2']);
    expect(z.hausLeads).toEqual([]);
    expect(offeneHausLeads(z, [JANA, OLE])).toEqual([JANA]);
  });
});

describe('lib/portal-zustand: Kunden, Checks, Inbetriebnahme', () => {
  it('kundeAnlegen: Kunde angehängt, ID für Check und Inbetriebnahme', () => {
    expect(naechsteKundenId(PORTAL_START)).toBe('kunde-0');
    const z = nach({ typ: 'kundeAnlegen', kunde: KUNDE });
    expect(z.kunden).toEqual([KUNDE]);
    expect(naechsteKundenId(z)).toBe('kunde-1');
    expect(ibnProjekte(z).at(-1)).toEqual({ id: 'kunde-0', name: 'Familie Brandt', ort: expect.stringContaining('Weiterstadt') });
  });
  it('checkSpeichern: letzter Stand je ID gewinnt', () => {
    const z = nach({ typ: 'checkSpeichern', id: 'kunde-0', check: { plz: '64331' } }, { typ: 'checkSpeichern', id: 'kunde-0', check: { plz: '64347' } });
    expect(z.checks).toEqual({ 'kunde-0': { plz: '64347' } });
  });
  it('inbetriebnahmeOeffnen wählt das Projekt, Entwürfe bleiben', () => {
    const z = nach({ typ: 'inbetriebnahmeOeffnen', projektId: 'eyond-lead' });
    expect(z.ibn).toEqual({ ...IBN_START, projektId: 'eyond-lead' });
  });
  it('dokumentierte Inbetriebnahme: Lead wandert nach „Abgeschlossen“', () => {
    const protokoll = { kunde: 'Jana Muster' } as Protokoll;
    const z = nach({ typ: 'anfrageAnnehmen', lead: JANA }, { typ: 'inbetriebnahmeAendern', zustand: { ...IBN_START, projektId: 'lead-L-1', protokolle: { 'lead-L-1': protokoll } } });
    expect(dokumentiert(z)).toEqual(['lead-L-1']);
    const status = aktuellerStatus({ art: 'neu' }, dokumentiert(z).includes('lead-L-1'), HEUTE);
    expect(aufteilen([{ status }]).abgeschlossen).toHaveLength(1);
  });
});

describe('lib/portal-zustand: Videos, Termin, Hinweis, Registrierung, Zurücksetzen', () => {
  const ALLE = ['a', 'b'];
  it('videoGesehen merkt jedes Video einmal; das letzte schaltet frei', () => {
    const z = nach({ typ: 'videoGesehen', id: 'a' }, { typ: 'videoGesehen', id: 'a' });
    expect(z.gesehen).toEqual(['a']);
    expect(schaltetVideosFrei(z, 'a', ALLE)).toBe(false);
    expect(schaltetVideosFrei(z, 'b', ALLE)).toBe(true);
    expect(schaltetVideosFrei(portalReducer(z, { typ: 'videoGesehen', id: 'b' }), 'b', ALLE)).toBe(false);
  });
  it('terminWaehlen, hinweisSchliessen, registriert', () => {
    const z = nach({ typ: 'terminWaehlen', termin: 'mo' }, { typ: 'hinweisSchliessen' }, { typ: 'registriert', gewerbescheinNachreichen: true });
    expect(z).toMatchObject({ termin: 'mo', hinweisZu: true, gewerbescheinNachreichen: true });
  });
  it('zuruecksetzen: Startzustand, der Gewerbeschein-Hinweis bleibt', () => {
    const z = nach({ typ: 'registriert', gewerbescheinNachreichen: true }, { typ: 'leadAnnehmen' }, { typ: 'kundeAnlegen', kunde: KUNDE }, { typ: 'zuruecksetzen' });
    expect(z).toEqual({ ...PORTAL_START, gewerbescheinNachreichen: true });
  });
  it('der Reducer ist rein: der alte Zustand bleibt unverändert', () => {
    const vorher = structuredClone(PORTAL_START);
    nach({ typ: 'leadAnnehmen' }, { typ: 'kundeAnlegen', kunde: KUNDE }, { typ: 'checkSpeichern', id: 'x', check: {} });
    expect(PORTAL_START).toEqual(vorher);
  });
});

describe('lib/portal-zustand: Meldungen', () => {
  it('Annahme, Abgabe und neuer Kunde melden sich, der Rest nicht', () => {
    expect(meldung({ typ: 'leadAnnehmen' })).toBe('Lead angenommen. Seine Kontaktdaten findest du in den Details.');
    expect(meldung({ typ: 'anfrageAnnehmen', lead: JANA })).toMatch(/^Lead angenommen\. Die Kontaktdaten von Jana .* sind freigeschaltet\.$/);
    expect(meldung({ typ: 'leadAbgeben' })).toBe('Lead abgegeben. Er geht an einen anderen Partner in der Nähe.');
    expect(meldung({ typ: 'anfrageAbgeben', id: 'L-1' })).toBe(meldung({ typ: 'leadAbgeben' }));
    expect(meldung({ typ: 'kundeAnlegen', kunde: KUNDE })).toBe('Kunde angelegt.');
    expect(meldung({ typ: 'checkSpeichern', id: 'x', check: {} })).toBeNull();
  });
});
