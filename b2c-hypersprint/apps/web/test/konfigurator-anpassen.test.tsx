import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AngabenAnpassen from '../components/konfigurator/AngabenAnpassen';
import { Hero } from '../components/konfigurator/Ergebnis';
import Konfigurator from '../components/konfigurator/Konfigurator';
import { VarianteKontext } from '../components/konfigurator/variante';
import {
  ERGEBNIS, START_ZUSTAND, berechne, dezimal, ergebnisIndex, geld, prozent, vergleichMitWechsel, type KonfigZustand,
} from '../lib/konfigurator';

const HEUTE = new Date(2026, 11, 3);
const passend = (teil: Partial<KonfigZustand> = {}): KonfigZustand => ({
  ...START_ZUSTAND,
  plz: '70173', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'ja', speicherKwh: 8, auto: 'ja', marke: 'mercedes', modell: 'glc',
  wallbox: 'nein', hems: 'nein', wp: 'ja', smartMeter: 'ja', wechsel: 'nein', schritt: ERGEBNIS, weitester: ERGEBNIS,
  ...teil,
});
const nichts = () => {};

describe('Angaben anpassen: Dialog im Ergebnis', () => {
  it('Ergebnis zeigt den Knopf „Angaben anpassen“ (Kunde und Installateur)', () => {
    expect(renderToString(<Konfigurator vorbelegung={passend()} />)).toContain('Angaben anpassen');
    const ende = ergebnisIndex('installateur');
    expect(renderToString(<Konfigurator variante="installateur" vorbelegung={passend({ schritt: ende, weitester: ende })} />)).toContain('Angaben anpassen');
    // auch, wenn bidirektionales Laden nicht passt
    expect(renderToString(<Konfigurator vorbelegung={passend({ pv: 'nein' })} />)).toContain('Angaben anpassen');
  });

  it('offen: Live-Zeile mit Autarkie, Ersparnis und Amortisation, dazu die kompakten Angaben', () => {
    const z = passend();
    const e = berechne(z, HEUTE);
    const html = renderToString(<AngabenAnpassen z={z} e={e} setze={nichts} offen onSchliessen={nichts} />);
    expect(html).toContain('kf-anpassen-live');
    expect(html).toContain(prozent(e.nachher.autarkie));
    expect(html).toContain(geld(e.ersparnisJahr));
    expect(html).toContain(`${dezimal(e.amortisationJahre ?? 0)} Jahre`);
    for (const label of ['Zuhause', 'PV-Anlage', 'Heimspeicher', 'Wärmepumpe', 'E-Auto', 'Stromtarif']) expect(html).toContain(`<h3>${label}</h3>`);
    expect(html).toContain('id="hh"'); // Stromverbrauch
    expect(html).toContain('id="kwp"');
    expect(html).toContain('id="kwh"');
    expect(html).toContain('id="km"');
    expect(html).toContain('id="homeShare"');
    expect(html).toContain('Stromtarif in den nächsten sechs Monaten wechseln');
    expect(html).toContain('Fertig');
  });

  it('Installateur-Variante: ohne Tarif-Angabe', () => {
    const z = passend();
    const html = renderToString(
      <VarianteKontext.Provider value="installateur">
        <AngabenAnpassen z={z} e={berechne(z, HEUTE, 'installateur')} setze={nichts} offen onSchliessen={nichts} />
      </VarianteKontext.Provider>,
    );
    expect(html).toContain('Angaben zum Kunden anpassen');
    expect(html).not.toContain('<h3>Stromtarif</h3>');
    expect(html).toContain('<h3>E-Auto</h3>');
  });

  it('passt nicht: Live-Zeile nennt das statt Zahlen', () => {
    const z = passend({ pv: 'nein' });
    const html = renderToString(<AngabenAnpassen z={z} e={berechne(z, HEUTE)} setze={nichts} offen onSchliessen={nichts} />);
    expect(html).toContain('passt bidirektionales Laden noch nicht');
  });
});

describe('Vergleich mit Tarifwechsel', () => {
  it('entspricht berechne mit wechsel: ja', () => {
    for (const wechsel of ['nein', null] as const) {
      const z = passend({ wechsel });
      const v = vergleichMitWechsel(z, HEUTE);
      const soll = berechne({ ...z, wechsel: 'ja' }, HEUTE);
      expect(v?.ersparnisJahr).toBe(soll.ersparnisJahr);
      expect(v?.amortisationJahre).toBe(soll.amortisationJahre);
      expect(v?.tarifAktiv).toBe(true);
    }
  });

  it('nur ohne Wechsel und nur in der Kunden-Variante', () => {
    expect(vergleichMitWechsel(passend({ wechsel: 'ja' }), HEUTE)).toBeNull();
    expect(vergleichMitWechsel(passend(), HEUTE, 'installateur')).toBeNull();
  });

  it('Hero zeigt die Vergleichszeile mit Jahren, Ersparnis und Knopf, mit Wechsel nicht', () => {
    const z = passend();
    const v = vergleichMitWechsel(z, HEUTE);
    const html = renderToString(<Hero z={z} e={berechne(z, HEUTE)} setze={nichts} vergleich={v} />);
    expect(html).toContain('Den vollen Nutzen bringt eyond Home mit dem eyond Home Stromtarif. Mit Wechsel bis ');
    expect(html).toContain(`${dezimal(v?.amortisationJahre ?? 0)} Jahren`);
    expect(html).toContain(geld(v?.ersparnisJahr ?? 0));
    expect(html).toContain('Mit Tarifwechsel rechnen');

    expect(renderToString(<Konfigurator vorbelegung={passend()} />)).toContain('Mit Tarifwechsel rechnen');
    expect(renderToString(<Konfigurator vorbelegung={passend({ wechsel: null })} />)).toContain('Mit Tarifwechsel rechnen');
    expect(renderToString(<Konfigurator vorbelegung={passend({ wechsel: 'ja' })} />)).not.toContain('Mit Tarifwechsel rechnen');
  });
});
