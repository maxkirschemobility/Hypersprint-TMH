import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { KundeEinbringen, Leads } from '../components/partner/Bereich';
import { LeadDetail } from '../components/partner/LeadDetail';
import PartnerPortal from '../components/partner/PartnerPortal';
import { adresseText, kontaktAusKunde, pruefeEigenenKunde, vorbelegungAusStammdaten } from '../lib/eigener-kunde';

const leer = () => {};
const KUNDE = {
  name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt',
  telefon: '06150 123456', email: 'brandt@example.de', tags: ['PV', 'E-Auto'],
};
const html = (start?: typeof KUNDE) =>
  renderToString(<KundeEinbringen anlegen={leer} hinweis={leer} zuLeads={leer} start={start} />).replaceAll('<!-- -->', '');

describe('Installateur-Portal: Kunde einbringen → Kompatibilitäts-Check', () => {
  it('das Formular fragt die komplette Adresse ab, Telefon und E-Mail optional', () => {
    const h = html();
    for (const t of ['>Name<', '>Straße und Hausnummer<', '>PLZ<', '>Ort<', '>Telefon (optional)<', '>E-Mail (optional)<']) expect(h).toContain(t);
    expect(h).not.toContain('PLZ und Ort');
    for (const t of ['Familie Brandt', 'Rheinstraße 12', '64331', 'Weiterstadt']) expect(h).toContain(t);
    expect(h).toMatch(/id="pa-k-plz"[^>]*inputMode="numeric"/);
  });

  it('die Stammdaten kündigen den Kompatibilitäts-Check an, noch ohne Konfigurator', () => {
    const h = html();
    expect(h).toContain('Kunden einbringen</h1>');
    expect(h).toContain('>Weiter zum Kompatibilitäts-Check</button>');
    expect(h).not.toContain('Home-Check');
    expect(h).not.toContain('id="cfg"');
  });

  it('nach dem Absenden folgt der Konfigurator in der Installateur-Variante für genau diesen Kunden', () => {
    const h = html(KUNDE);
    expect(h).toContain('Kompatibilitäts-Check für Familie Brandt</h1>');
    expect(h).not.toContain('Home-Check');
    expect(h).toContain('Schritt 1 von 6');
    expect(h).toContain('Wo steht das Haus deines Kunden?');
    expect(h).not.toContain('Kunden einbringen</h1>');
    expect(h.match(/id="cfg"/g)).toHaveLength(1);
  });

  it('der Schritt lässt sich überspringen: „Später konfigurieren“ und „Zurück zu den Leads“', () => {
    const h = html(KUNDE);
    expect(h).toContain('>Später konfigurieren</button>');
    expect(h).toContain('>Zurück zu den Leads</button>');
    // Dass „Später konfigurieren“ im Portal zu den Leads führt: portal.dom.test.tsx.
  });

  it('die PLZ aus den Stammdaten kommt im Konfigurator an', () => {
    expect(html(KUNDE)).toContain('value="64331"');
  });

  it('der Kunde-einbringen-Screen startet ohne Konfigurator, der Kompatibilitäts-Check bleibt eigener Screen mit genau einem', () => {
    const kunde = renderToString(<PartnerPortal start={{ angemeldet: true, screen: 'kunde' }} />);
    expect(kunde).not.toContain('id="cfg"');
    const kompat = renderToString(<PartnerPortal start={{ angemeldet: true, screen: 'kompatibilitaet' }} />);
    expect(kompat.match(/id="cfg"/g)).toHaveLength(1);
  });
});

describe('vorbelegungAusStammdaten', () => {
  it('übernimmt die PLZ und setzt Vorhandenes auf „ja“', () => {
    expect(vorbelegungAusStammdaten({ plz: '64331', tags: ['PV', 'Heimspeicher', 'E-Auto', 'Wärmepumpe'] }))
      .toEqual({ plz: '64331', pv: 'ja', speicher: 'ja', auto: 'ja', wp: 'ja' });
  });

  it('ohne gültige PLZ und ohne Chips bleibt alles offen (nicht „nein“)', () => {
    expect(vorbelegungAusStammdaten({ plz: '', tags: [] })).toEqual({});
    expect(vorbelegungAusStammdaten({ plz: '6433', tags: ['PV'] })).toEqual({ pv: 'ja' });
  });
});

describe('pruefeEigenenKunde', () => {
  const eingabe = { name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt', telefon: '', email: '' };

  it('nimmt eine vollständige Adresse an, Telefon und E-Mail dürfen fehlen', () => {
    const p = pruefeEigenenKunde(eingabe, ['PV']);
    expect(p.fehler).toEqual({});
    expect(p.kunde).toEqual({ name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt', tags: ['PV'] });
  });

  it('Name, Straße, PLZ und Ort sind Pflicht', () => {
    const p = pruefeEigenenKunde({ name: ' ', strasse: '', plz: '', ort: '', telefon: '', email: '' }, []);
    expect(Object.keys(p.fehler).sort()).toEqual(['name', 'ort', 'plz', 'strasse']);
    expect(p.kunde).toBeUndefined();
  });

  it('die PLZ hat genau fünf Ziffern', () => {
    for (const plz of ['6433', '643311', '64a31']) expect(pruefeEigenenKunde({ ...eingabe, plz }, []).fehler.plz).toMatch(/fünf Ziffern/);
    expect(pruefeEigenenKunde({ ...eingabe, plz: ' 64331 ' }, []).kunde?.plz).toBe('64331');
  });

  it('eine angegebene E-Mail muss wie eine aussehen, Telefon und E-Mail werden getrimmt übernommen', () => {
    expect(pruefeEigenenKunde({ ...eingabe, email: 'brandt' }, []).fehler.email).toBeDefined();
    expect(pruefeEigenenKunde({ ...eingabe, telefon: ' 06150 123456 ', email: ' brandt@example.de ' }, []).kunde)
      .toMatchObject({ telefon: '06150 123456', email: 'brandt@example.de' });
  });
});

describe('Adresse des eigenen Kunden in Leads und Lead-Details', () => {
  it('Adresse und Kontaktzeilen aus den Stammdaten', () => {
    expect(adresseText(KUNDE)).toBe('Rheinstraße 12, 64331 Weiterstadt');
    expect(kontaktAusKunde(KUNDE)).toEqual([
      { label: 'Telefon', wert: '06150 123456', href: 'tel:06150123456' },
      { label: 'E-Mail', wert: 'brandt@example.de', href: 'mailto:brandt@example.de' },
    ]);
    expect(kontaktAusKunde({ ...KUNDE, telefon: undefined, email: undefined })).toEqual([]);
  });

  it('die Kundenkarte unter Leads zeigt die komplette Adresse', () => {
    const h = renderToString(<Leads lead="offen" kunden={[KUNDE]} annehmen={leer} abgeben={leer} einbringen={leer} pruefen={leer}
      dokumentiert={[]} dokumentieren={leer} />);
    expect(h).toContain('Rheinstraße 12, 64331 Weiterstadt');
  });

  it('die Lead-Details zeigen Adresse, Telefon und E-Mail', () => {
    const h = renderToString(<LeadDetail zurueck={leer} bearbeiten={leer} eintrag={{
      id: 'kunde-0', name: KUNDE.name, ort: '64331 Weiterstadt', adresse: adresseText(KUNDE), pille: 'Von dir', tags: KUNDE.tags, kontakt: kontaktAusKunde(KUNDE),
      status: { art: 'neu' }, vorbelegung: vorbelegungAusStammdaten(KUNDE), ibnId: 'kunde-0',
    }} />);
    for (const t of ['>Adresse<', 'Rheinstraße 12, 64331 Weiterstadt', 'href="tel:06150123456"', 'href="mailto:brandt@example.de"']) expect(h).toContain(t);
  });
});
