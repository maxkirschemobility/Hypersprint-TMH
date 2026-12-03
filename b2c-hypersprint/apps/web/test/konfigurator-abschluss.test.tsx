import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Abschluss from '../components/konfigurator/Abschluss';
import Konfigurator from '../components/konfigurator/Konfigurator';
import Weiter from '../components/konfigurator/Weiter';
import { ABSCHLUSS } from '../content/abschluss';
import { abschlussNach } from '../lib/abschluss';
import { START_ZUSTAND, berechne, ergebnisIndex, type KonfigZustand } from '../lib/konfigurator';

const ERGEBNIS = ergebnisIndex('kunde');
const Z: KonfigZustand = {
  ...START_ZUSTAND, schritt: ERGEBNIS, weitester: ERGEBNIS, plz: '64347', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'ja', speicherKwh: 10,
  auto: 'ja', marke: 'vw', wallbox: 'nein', hems: 'nein',
};
const E = berechne(Z, new Date('2026-12-03'));
const leer = () => {};
const text = (html: string) => html.replace(/<!-- -->/g, '');

describe('lib/abschluss', () => {
  it('nach erfolgreichem Lead: Abschluss „find“ mit bereinigtem Vornamen', () => {
    expect(abschlussNach('find', '  Jana ')).toEqual({ art: 'find', vorname: 'Jana', email: '' });
  });
  it('nach „An meinen Installateur senden“: Abschluss „send“ ohne Angaben', () => {
    expect(abschlussNach('send')).toEqual({ art: 'send', vorname: '', email: '' });
  });
});

describe('Abschlussbildschirm', () => {
  const html = text(renderToString(<Abschluss z={Z} e={E} stand={abschlussNach('find', 'Jana')} onZurueck={leer} onStart={leer} />));

  it('zeigt Dank, Vorname, drei Schritte, Setup, Prototyp-Hinweis und beide Knöpfe', () => {
    expect(html).toContain(ABSCHLUSS.titel);
    expect(html).toContain('Schön, dass du dabei bist, Jana.');
    expect(html).toContain(ABSCHLUSS.schritteTitel);
    expect(html.match(/class="sn"/g)).toHaveLength(3);
    expect(html).toContain('Ein Partnerbetrieb aus deiner Region meldet sich in den nächsten Tagen bei dir.');
    expect(html).toContain('Installationscheck');
    expect(html).toContain('eyond home App');
    expect(html).toContain(ABSCHLUSS.setupTitel);
    expect(html).toContain('64347');
    expect(html).toContain('Im Prototyp wird keine E-Mail verschickt.');
    expect(html).toContain('>Zurück zum Ergebnis</button>');
    expect(html).toContain('>Zur Startseite</button>');
  });

  it('nach „An meinen Installateur senden“ meldet sich der eigene Installateur', () => {
    const h = text(renderToString(<Abschluss z={Z} e={E} stand={abschlussNach('send')} onZurueck={leer} onStart={leer} />));
    expect(h).toContain('Dein Installateur meldet sich');
    expect(h).toContain('Schön, dass du dabei bist.');
  });
});

describe('Konfigurator mit Abschluss', () => {
  it('zeigt nach dem Absenden den Abschluss statt des Ergebnisses', () => {
    const h = renderToString(<Konfigurator vorbelegung={Z} abschlussStart={abschlussNach('find', 'Jana')} />);
    expect(h).toContain('id="kf-abschluss"');
    expect(h).not.toContain('id="kf-handoff"');
  });
  it('ohne Abschluss bleibt das Ergebnis mit „So geht es weiter“', () => {
    const h = renderToString(<Konfigurator vorbelegung={Z} />);
    expect(h).toContain('id="kf-handoff"');
    expect(h).not.toContain('id="kf-abschluss"');
  });
  it('Installateur-Variante zeigt nie den Abschluss', () => {
    const h = renderToString(<Konfigurator variante="installateur" vorbelegung={{ ...Z, schritt: ergebnisIndex('installateur') }} abschlussStart={abschlussNach('find')} />);
    expect(h).not.toContain('id="kf-abschluss"');
  });
  it('„So geht es weiter“ zeigt keine Danke-Zeile mehr', () => {
    expect(renderToString(<Weiter z={Z} e={E} />)).not.toContain('Anfrage gesendet');
  });
});
