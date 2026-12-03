import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { IBN_START, Inbetriebnahme, type IbnZustand } from '../components/partner/Inbetriebnahme';
import { Leads } from '../components/partner/Bereich';
import { IBN_ERSTPROJEKT, IBN_EYOND_LEAD, IBN_GERAETE, IBN_PUNKTE, IBN_SUPPORT_HINWEIS, ibnKundeId } from '../content/partner/inbetriebnahme';
import {
  datumDe, datumFehler, isoDatum, leererEntwurf, normSeriennummer, offenePunkte, protokollStand, pruefeSeriennummern, seriennummerFehler,
  zusammenfassung, type Entwurf,
} from '../lib/inbetriebnahme';

const HEUTE = '2026-12-04';
const PFLICHT = IBN_PUNKTE.filter((p) => p.pflicht).map((p) => p.id);
const voll = (teil: Partial<Entwurf> = {}): Entwurf => ({
  ...leererEntwurf(HEUTE), seriennummern: { wallbox: IBN_GERAETE[0].beispiel, hems: IBN_GERAETE[1].beispiel }, montageorte: { wallbox: ' Garage ', hems: 'Zählerschrank' }, erledigt: PFLICHT, ...teil,
});

describe('Inbetriebnahme: Seriennummern', () => {
  it('vereinheitlicht Schreibweise', () => {
    expect(normSeriennummer(' clb 2611–004718 ')).toBe('CLB2611-004718');
  });

  it('meldet leer, falsche Zeichen, zu kurz, zu lang und ohne Ziffer', () => {
    expect(seriennummerFehler('   ')).toMatch(/trag die Seriennummer ein/);
    expect(seriennummerFehler('CLB/2611#0047')).toMatch(/Nur Buchstaben, Ziffern/);
    expect(seriennummerFehler('CLB-123')).toMatch(/Zu kurz/);
    expect(seriennummerFehler('1'.repeat(21))).toMatch(/Zu lang/);
    expect(seriennummerFehler('ABCDEFGHIJ')).toMatch(/fehlt eine Ziffer/);
    expect(seriennummerFehler('clb-2611-004718')).toBeNull();
  });

  it('die Beispiel-Seriennummern sind gültig und verschieden', () => {
    expect(pruefeSeriennummern({ wallbox: IBN_GERAETE[0].beispiel, hems: IBN_GERAETE[1].beispiel })).toEqual({ fehler: { wallbox: null, hems: null }, gueltig: true });
  });

  it('lehnt dieselbe Nummer für beide Geräte ab, auch bei anderer Schreibweise', () => {
    const p = pruefeSeriennummern({ wallbox: 'CLB-2611-004718', hems: 'clb-2611-004718 ' });
    expect(p.gueltig).toBe(false);
    expect(p.fehler.wallbox).toBeNull();
    expect(p.fehler.hems).toMatch(/dieselbe Nummer/);
  });
});

describe('Inbetriebnahme: Protokoll', () => {
  it('hat 6 bis 9 Punkte, davon Pflicht und optional', () => {
    expect(IBN_PUNKTE.length).toBeGreaterThanOrEqual(6);
    expect(IBN_PUNKTE.length).toBeLessThanOrEqual(9);
    expect(new Set(IBN_PUNKTE.map((p) => p.id)).size).toBe(IBN_PUNKTE.length);
    expect(PFLICHT.length).toBeGreaterThan(0);
    expect(PFLICHT.length).toBeLessThan(IBN_PUNKTE.length);
  });

  it('ist vollständig, sobald alle Pflichtpunkte abgehakt sind', () => {
    expect(protokollStand(IBN_PUNKTE, [])).toMatchObject({ erledigt: 0, gesamt: IBN_PUNKTE.length, vollstaendig: false, pflichtOffen: PFLICHT });
    expect(protokollStand(IBN_PUNKTE, PFLICHT.slice(1))).toMatchObject({ vollstaendig: false, pflichtOffen: [PFLICHT[0]] });
    expect(protokollStand(IBN_PUNKTE, [...PFLICHT, 'gibt-es-nicht'])).toMatchObject({ erledigt: PFLICHT.length, vollstaendig: true });
  });

  it('Datum: Format, echtes Kalenderdatum, nicht in der Zukunft', () => {
    expect(isoDatum(new Date(2026, 11, 4))).toBe(HEUTE);
    expect(datumDe(HEUTE)).toBe('04.12.2026');
    expect(datumDe('morgen')).toBe('');
    expect(datumFehler(HEUTE, HEUTE)).toBeNull();
    expect(datumFehler('2026-11-30', HEUTE)).toBeNull();
    expect(datumFehler('', HEUTE)).toMatch(/Datum der Inbetriebnahme/);
    expect(datumFehler('2026-02-30', HEUTE)).toMatch(/Datum der Inbetriebnahme/);
    expect(datumFehler('2026-12-05', HEUTE)).toMatch(/Zukunft/);
  });

  it('nennt, was vor dem Speichern noch fehlt', () => {
    expect(offenePunkte(leererEntwurf(HEUTE), IBN_PUNKTE, HEUTE)).toEqual([
      'Seriennummer der Ladestation', 'Montageort der Ladestation', 'Seriennummer des Energiemanagers', 'Montageort des Energiemanagers', `${PFLICHT.length} Pflichtpunkte im Protokoll`,
    ]);
    expect(offenePunkte(voll({ erledigt: PFLICHT.slice(1), datum: '' }), IBN_PUNKTE, HEUTE)).toEqual(['1 Pflichtpunkt im Protokoll', 'Datum der Inbetriebnahme']);
    expect(offenePunkte(voll(), IBN_PUNKTE, HEUTE)).toEqual([]);
  });

  it('speichert nur vollständige Protokolle und fasst sie für den Support zusammen', () => {
    expect(zusammenfassung(IBN_ERSTPROJEKT, leererEntwurf(HEUTE), IBN_PUNKTE, HEUTE)).toBeNull();
    expect(zusammenfassung(IBN_ERSTPROJEKT, voll({ seriennummern: { wallbox: 'CLB-2611-004718', hems: 'CLB-2611-004718' } }), IBN_PUNKTE, HEUTE)).toBeNull();
    const p = zusammenfassung(IBN_ERSTPROJEKT, voll({ seriennummern: { wallbox: ' clb-2611-004718', hems: 'eem 2610-118204' }, fotos: ['hems'], notiz: '  Zähler im Keller ', fehlercode: 'e-104' }), IBN_PUNKTE, HEUTE)!;
    expect(p).toMatchObject({
      kunde: 'Familie Neumann', standort: '64347 Griesheim', datum: '04.12.2026',
      seriennummern: { wallbox: 'CLB-2611-004718', hems: 'EEM2610-118204' }, montageorte: { wallbox: 'Garage', hems: 'Zählerschrank' }, fotos: ['hems'], notiz: 'Zähler im Keller', fehlercode: 'E-104',
    });
    expect(p.punkte).toHaveLength(IBN_PUNKTE.length);
    expect(p.punkte.filter((x) => x.erledigt).map((x) => x.id)).toEqual(PFLICHT);
  });
});

describe('Inbetriebnahme: Screen', () => {
  const projekte = [IBN_ERSTPROJEKT, IBN_EYOND_LEAD];
  const zeige = (zustand: IbnZustand) => renderToString(<Inbetriebnahme projekte={projekte} zustand={zustand} aendere={() => {}} melde={() => {}} zuLeads={() => {}} />);

  it('zeigt Projektwahl, beide Geräte mit den Produktnamen, Checkliste und Speichern', () => {
    const html = zeige(IBN_START);
    for (const t of ['Inbetriebnahme dokumentieren', 'Familie Neumann', 'Herr Yilmaz', '64347 Griesheim', 'ChargeLine BiDi', 'eyond Energiemanager',
      'Typenschild fotografieren', 'Beispiel einsetzen', 'Inbetriebnahmeprotokoll', 'Datum der Inbetriebnahme', 'Fehlercode', 'Protokoll speichern', IBN_SUPPORT_HINWEIS]) expect(html).toContain(t);
    for (const p of IBN_PUNKTE) expect(html).toContain(p.titel);
    expect(html).not.toMatch(/eyond Home HEMS|Home Energy Manager/);
  });

  it('zeigt das gewählte Projekt mit seinem Entwurf', () => {
    const html = zeige({ projektId: IBN_EYOND_LEAD.id, entwuerfe: { [IBN_EYOND_LEAD.id]: voll({ seriennummern: { wallbox: 'ABC', hems: '' }, fotos: ['wallbox'] }) }, protokolle: {} });
    expect(html).toContain('64331 Weiterstadt');
    expect(html).toContain('Zu kurz');
    expect(html).toContain('Foto als Beleg vorgemerkt');
    expect(html).toContain('Foto ersetzen');
  });

  it('zeigt nach dem Speichern die Zusammenfassung mit Support-Hinweis und dem nächsten Schritt', () => {
    const protokoll = zusammenfassung(IBN_ERSTPROJEKT, voll({ fehlercode: 'E-104' }), IBN_PUNKTE, HEUTE)!;
    const html = zeige({ projektId: IBN_ERSTPROJEKT.id, entwuerfe: {}, protokolle: { [IBN_ERSTPROJEKT.id]: protokoll } });
    for (const t of ['Inbetriebnahme dokumentiert', 'Protokoll-Übersicht', IBN_GERAETE[0].beispiel, IBN_GERAETE[1].beispiel, '04.12.2026', '64347 Griesheim', 'E-104',
      IBN_SUPPORT_HINWEIS, 'Wie es weitergeht', 'nicht durchgeführt']) expect(html).toContain(t);
    expect(html).not.toContain('Protokoll speichern');
  });
});

describe('Inbetriebnahme: Einstieg aus dem Lead-Fluss', () => {
  const leads = (lead: 'offen' | 'angenommen', dokumentiert: string[] = []) => renderToString(
    <Leads lead={lead} kunden={lead === 'angenommen' ? [{ name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt', tags: ['PV'] }] : []}
      annehmen={() => {}} abgeben={() => {}} einbringen={() => {}} pruefen={() => {}} dokumentiert={dokumentiert} dokumentieren={() => {}} />,
  );

  it('bietet den Knopf beim Erstprojekt, beim angenommenen Lead und bei eigenen Kunden an', () => {
    expect(leads('offen').split('Inbetriebnahme dokumentieren').length - 1).toBe(1);
    expect(leads('angenommen').split('Inbetriebnahme dokumentieren').length - 1).toBe(3);
  });

  it('dokumentierte Projekte stehen unter „Abgeschlossene Leads“, ohne Knopf', () => {
    const html = leads('angenommen', [ibnKundeId(0)]);
    expect(html.split('Inbetriebnahme dokumentieren').length - 1).toBe(2);
    expect(html.slice(html.indexOf('Abgeschlossene Leads'))).toContain('Familie Brandt');
  });
});

describe('Inbetriebnahme: Backend und Smart Meter nur mit Tarif', () => {
  it('Backend-Registrierung ist Pflicht, Smart Meter entfällt ohne Tarif', async () => {
    const { IBN_PUNKTE: P, IBN_NUR_MIT_TARIF } = await import('../content/partner/inbetriebnahme');
    const { punkteFuer } = await import('../lib/inbetriebnahme');
    expect(P.find((p) => p.id === 'backend')).toMatchObject({ titel: 'ChargeLine BiDi im eyond Backend registriert', pflicht: true });
    expect(punkteFuer(P, true, IBN_NUR_MIT_TARIF).map((p) => p.id)).toContain('smartmeter');
    expect(punkteFuer(P, false, IBN_NUR_MIT_TARIF).map((p) => p.id)).not.toContain('smartmeter');
  });
});
