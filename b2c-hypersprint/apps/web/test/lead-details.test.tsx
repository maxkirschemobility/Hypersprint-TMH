import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Leads } from '../components/partner/Bereich';
import { LeadDetail } from '../components/partner/LeadDetail';
import { LeadKompatibilitaetsCheck } from '../components/partner/LeadKompatibilitaetsCheck';
import { BEISPIEL_LEADS } from '../content/partner/leads';
import { ergebnisIndex } from '../lib/konfigurator';
import { aktuellerStatus, aufteilen, checkZustand, istAbgeschlossen, statusText, type LeadStatus } from '../lib/lead-details';
import type { Lead } from '../lib/leads';

// Feedback 20261203T151656-167ae6: jeder Lead hat Details (Status, Kompatibilitäts-Check, Download), abgeschlossene stehen extra.
const HEUTE = new Date('2026-12-03T10:00:00Z');

describe('lib/lead-details: Status eines Leads', () => {
  it('Klartext je Status, Datum deutsch', () => {
    expect(statusText({ art: 'neu' })).toBe('Neu');
    expect(statusText({ art: 'termin', datum: '2026-12-10' })).toBe('Termin geplant am 10.12.2026');
    expect(statusText({ art: 'angebot' })).toBe('Angebot erstellt');
    expect(statusText({ art: 'inbetriebnahme', datum: '2026-11-27' })).toBe('Inbetriebnahme erledigt am 27.11.2026');
  });
  it('eine dokumentierte Inbetriebnahme schließt den Lead mit heutigem Datum ab', () => {
    const termin: LeadStatus = { art: 'termin', datum: '2026-12-10' };
    expect(aktuellerStatus(termin, false, HEUTE)).toEqual(termin);
    expect(aktuellerStatus(termin, true, HEUTE)).toEqual({ art: 'inbetriebnahme', datum: '2026-12-03' });
    const fertig: LeadStatus = { art: 'inbetriebnahme', datum: '2026-11-27' };
    expect(aktuellerStatus(fertig, true, HEUTE)).toEqual(fertig);
    expect(istAbgeschlossen(fertig)).toBe(true);
    expect(istAbgeschlossen(termin)).toBe(false);
  });
  it('teilt in laufende und abgeschlossene Leads, Reihenfolge bleibt', () => {
    const a = { id: 'a', status: { art: 'neu' } as LeadStatus };
    const b = { id: 'b', status: { art: 'inbetriebnahme', datum: '2026-11-27' } as LeadStatus };
    const c = { id: 'c', status: { art: 'angebot' } as LeadStatus };
    expect(aufteilen([a, b, c])).toEqual({ laufend: [a, c], abgeschlossen: [b] });
  });
  it('der hinterlegte Check öffnet direkt das Ergebnis, mit Standardtarif', () => {
    const z = checkZustand({ plz: '64347', pv: 'ja', ctEingabe: '45', schritt: 1 });
    expect(z.schritt).toBe(ergebnisIndex('installateur'));
    expect(z.plz).toBe('64347');
    expect(z.ctEingabe).toBe('');
  });
});

describe('Beispiel-Leads', () => {
  it('mindestens einer mit geplantem Termin und einer abgeschlossen', () => {
    expect(BEISPIEL_LEADS.some((l) => l.status.art === 'termin')).toBe(true);
    expect(BEISPIEL_LEADS.some((l) => istAbgeschlossen(l.status))).toBe(true);
    for (const l of BEISPIEL_LEADS) expect(l.check.plz).toMatch(/^\d{5}$/);
  });
});

const seite = (props: Partial<Parameters<typeof Leads>[0]> = {}) => renderToString(
  <Leads lead="abgegeben" kunden={[]} annehmen={() => {}} abgeben={() => {}} einbringen={() => {}} pruefen={() => {}} dokumentiert={[]} dokumentieren={() => {}} heute={HEUTE} {...props} />,
).replaceAll('<!-- -->', '');
const abschnitt = (html: string, titel: string) => {
  const start = html.indexOf(titel);
  return start < 0 ? '' : html.slice(start, html.indexOf('</ul>', start));
};

const API_LEAD: Lead = {
  id: 'L-9', zeit: '2026-12-03T14:00:00+00:00', vorname: 'Jana', nachname: 'Krüger', email: 'jana@example.de', telefon: null, nachricht: null,
  plz: '64347', einwilligung: true, link: 'https://x.de/eyond-home/', konfiguration: { plz: '64347', pv: 'ja', kwp: 9 },
  ergebnis: { passt: true, empfehlung: 'ChargeLine BiDi und eyond Energiemanager', ersparnis_jahr: 900, autarkie_heute: 40, autarkie_nachher: 70,
    amortisation_jahre: 8, hardware: 5000, anlage: [{ label: 'PV-Anlage', wert: '9 kWp' }], pruefungen: [] },
};

describe('Deine Leads: Status und abgeschlossene Leads', () => {
  it('In Arbeit zeigt den Status, abgeschlossene Leads stehen in einem eigenen Bereich', () => {
    const html = seite();
    const arbeit = abschnitt(html, 'In Arbeit');
    const fertig = abschnitt(html, 'Abgeschlossene Leads');
    expect(arbeit).toContain('Familie Neumann');
    expect(arbeit).toContain('Termin geplant am 10.12.2026');
    expect(arbeit).not.toContain('Familie Becker');
    expect(fertig).toContain('Familie Becker');
    expect(fertig).toContain('Inbetriebnahme erledigt am 27.11.2026');
    expect(html).toContain('>Details ansehen</button>');
  });
  it('nach dokumentierter Inbetriebnahme wandert der Lead zu den abgeschlossenen', () => {
    const html = seite({ dokumentiert: ['erstprojekt'] });
    expect(abschnitt(html, 'In Arbeit')).not.toContain('Familie Neumann');
    expect(abschnitt(html, 'Abgeschlossene Leads')).toContain('Familie Neumann');
    expect(abschnitt(html, 'Abgeschlossene Leads')).toContain('Inbetriebnahme erledigt am 03.12.2026');
  });
  it('angenommene Leads aus eyond Home haben ebenfalls Details', () => {
    const html = seite({ hausLaden: { art: 'ok', leads: [API_LEAD] }, hausLeads: [API_LEAD] });
    const eyond = html.slice(html.indexOf('Über eyond Home'));
    expect(eyond).toContain('Jana Krüger');
    expect(eyond).toContain('>Details ansehen</button>');
    expect(eyond).not.toContain('Home-Check öffnen');
  });
});

describe('Detailansicht eines Leads', () => {
  const neumann = BEISPIEL_LEADS.find((l) => l.name === 'Familie Neumann')!;
  const html = renderToString(
    <LeadDetail eintrag={{ ...neumann, status: neumann.status, vorbelegung: neumann.check, ibnId: 'erstprojekt' }} zurueck={() => {}} bearbeiten={() => {}} />,
  ).replaceAll('<!-- -->', '');
  it('zeigt Kontakt, Ort, Status und den hinterlegten Kompatibilitäts-Check', () => {
    for (const t of ['Familie Neumann', '64347 Griesheim', 'Termin geplant am 10.12.2026', 'Kompatibilitäts-Check', 'PV-Anlage', '9,8 kWp', 'E-Auto', 'Empfehlung']) {
      expect(html).toContain(t);
    }
  });
  it('Check bearbeiten und Ergebnis sofort herunterladen', () => {
    expect(html).toContain('>Kompatibilitäts-Check bearbeiten</button>');
    expect(html).toContain('>Ergebnis herunterladen</button>');
    expect(html).toContain('>Zurück zu den Leads</button>');
    expect(html).not.toContain('Home-Check');
  });
  it('Bearbeiten öffnet die Installateur-Variante des Konfigurators mit dem Check', () => {
    const edit = renderToString(<LeadKompatibilitaetsCheck name="Familie Neumann" vorbelegung={neumann.check} zuLeads={() => {}} />);
    expect(edit).toContain('Kompatibilitäts-Check für Familie Neumann');
    expect(edit).toContain('Empfohlenes Setup für deinen Kunden');
  });
});
