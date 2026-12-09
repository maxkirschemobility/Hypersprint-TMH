import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Leads } from '../components/partner/Bereich';
import { LeadDetail } from '../components/partner/LeadDetail';
import { LeadKompatibilitaetsCheck } from '../components/partner/LeadKompatibilitaetsCheck';
import KonfiguratorInstallateur from '../components/konfigurator/KonfiguratorInstallateur';
import { LEAD_YILMAZ } from '../content/partner/leads';
import { checkZustand } from '../lib/lead-details';
import { meldung } from '../lib/portal-zustand';

// Review 03.12.: jeder Lead/Kunde hat einen direkten Weg zum Kompatibilitäts-Check, das Ergebnis führt im Portal weiter.
const leer = () => {};
const ohneKommentare = (h: string) => h.replaceAll('<!-- -->', '');
const HEUTE = new Date('2026-12-03T10:00:00Z');
const KUNDE = { name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt', tags: ['PV'] };
const seite = (props: Partial<Parameters<typeof Leads>[0]> = {}) => ohneKommentare(renderToString(
  <Leads lead="angenommen" kunden={[KUNDE]} annehmen={leer} abgeben={leer} einbringen={leer} pruefen={leer} dokumentiert={[]} dokumentieren={leer} heute={HEUTE} {...props} />,
));
const abschnitt = (html: string, titel: string) => {
  const start = html.indexOf(titel);
  return start < 0 ? '' : html.slice(start, html.indexOf('</ul>', start));
};

describe('Deine Leads: direkter Weg zum Kompatibilitäts-Check', () => {
  it('jede Karte in „In Arbeit“ (Neumann, Yilmaz, eigener Kunde) hat „Kompatibilitäts-Check öffnen“', () => {
    const arbeit = abschnitt(seite(), 'In Arbeit');
    for (const n of ['Familie Neumann', 'Herr Yilmaz', 'Familie Brandt']) expect(arbeit).toContain(n);
    expect(arbeit.match(/>Kompatibilitäts-Check öffnen<\/button>/g)).toHaveLength(3);
    expect(arbeit.match(/>Details ansehen<\/button>/g)).toHaveLength(3);
  });
});

describe('Ergebnis des Kompatibilitäts-Checks im Portal', () => {
  const aktionen = <button type="button">Weiter zum Kundentermin</button>;
  it('zeigt zusätzliche Portal-Aktionen nur beim Ergebnis', () => {
    const ergebnis = ohneKommentare(renderToString(<KonfiguratorInstallateur vorbelegung={checkZustand({ plz: '64347', pv: 'ja' })} ergebnisAktionen={aktionen} />));
    expect(ergebnis).toContain('>Weiter zum Kundentermin</button>');
    expect(ergebnis).toContain('Von vorn beginnen');
    const frage = ohneKommentare(renderToString(<KonfiguratorInstallateur vorbelegung={{ plz: '64347' }} ergebnisAktionen={aktionen} />));
    expect(frage).not.toContain('Weiter zum Kundentermin');
  });
  it('beim Lead: „Weiter zum Kundentermin“ und „Zurück zum Lead“ am Ergebnis', () => {
    const h = ohneKommentare(renderToString(<LeadKompatibilitaetsCheck name="Familie Neumann" vorbelegung={{ plz: '64347' }} zuLeads={leer} kundentermin={leer} />));
    const ergebnis = h.slice(h.indexOf('id="cfg"'));
    expect(ergebnis).toContain('>Weiter zum Kundentermin</button>');
    expect(ergebnis).toContain('>Zurück zum Lead</button>');
  });
  // Dass „Weiter zum Kundentermin“ im Portal zum Kundentermin führt: Interaktionstests in portal.dom.test.tsx.
});

describe('Annahme von Herrn Yilmaz', () => {
  it('die Meldung verspricht keinen Terminvorschlag, sondern verweist auf die Details', () => {
    const text = meldung({ typ: 'leadAnnehmen' });
    expect(text).not.toContain('Terminvorschlag');
    expect(text).toBe('Lead angenommen. Seine Kontaktdaten findest du in den Details.');
  });
  it('die Details zeigen Telefon und E-Mail', () => {
    const h = ohneKommentare(renderToString(
      <LeadDetail eintrag={{ ...LEAD_YILMAZ, vorbelegung: LEAD_YILMAZ.check, ibnId: LEAD_YILMAZ.id }} zurueck={leer} bearbeiten={leer} />,
    ));
    expect(h).toContain('yilmaz@example.de');
    expect(h).toContain('0170 5523871');
  });
});
