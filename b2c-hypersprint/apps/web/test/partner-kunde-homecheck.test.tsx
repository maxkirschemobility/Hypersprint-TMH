import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { KundeEinbringen } from '../components/partner/Bereich';
import PartnerPortal from '../components/partner/PartnerPortal';
import { vorbelegungAusStammdaten } from '../lib/kundeHomeCheck';

const leer = () => {};
const KUNDE = { name: 'Familie Brandt', ort: '64331 Weiterstadt', tags: ['PV', 'E-Auto'] };
const html = (start?: typeof KUNDE) =>
  renderToString(<KundeEinbringen anlegen={leer} hinweis={leer} zuLeads={leer} start={start} />).replaceAll('<!-- -->', '');

describe('Installateur-Portal: Kunde einbringen → Home-Check', () => {
  it('die Stammdaten kündigen den Home-Check an, noch ohne Konfigurator', () => {
    const h = html();
    expect(h).toContain('Kunden einbringen</h1>');
    expect(h).toContain('>Weiter zum Home-Check</button>');
    expect(h).not.toContain('id="cfg"');
  });

  it('nach dem Absenden folgt der Konfigurator in der Installateur-Variante für genau diesen Kunden', () => {
    const h = html(KUNDE);
    expect(h).toContain('Home-Check für Familie Brandt</h1>');
    expect(h).toContain('Schritt 1 von 6');
    expect(h).toContain('Wo steht das Haus deines Kunden?');
    expect(h).not.toContain('Kunden einbringen</h1>');
    expect(h.match(/id="cfg"/g)).toHaveLength(1);
  });

  it('der Schritt lässt sich überspringen: „Später konfigurieren“ und „Zurück zu den Leads“', () => {
    const h = html(KUNDE);
    expect(h).toContain('>Später konfigurieren</button>');
    expect(h).toContain('>Zurück zu den Leads</button>');
    // Überspringen führt in den Screen `leads` (zuLeads in PartnerPortal)
    const portal = readFileSync(new URL('../components/partner/PartnerPortal.tsx', import.meta.url), 'utf8');
    expect(portal).toContain("zuLeads={() => zeige('leads')}");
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
  it('liest die PLZ aus „PLZ und Ort“ und setzt Vorhandenes auf „ja“', () => {
    expect(vorbelegungAusStammdaten({ ort: '64331 Weiterstadt', tags: ['PV', 'Heimspeicher', 'E-Auto', 'Wärmepumpe'] }))
      .toEqual({ plz: '64331', pv: 'ja', speicher: 'ja', auto: 'ja', wp: 'ja' });
  });

  it('ohne PLZ und ohne Chips bleibt alles offen (nicht „nein“)', () => {
    expect(vorbelegungAusStammdaten({ ort: 'Weiterstadt', tags: [] })).toEqual({});
    expect(vorbelegungAusStammdaten({ ort: '6433 Ort', tags: ['PV'] })).toEqual({ pv: 'ja' });
  });
});
