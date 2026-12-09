import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import FahrzeugWahl from '../components/konfigurator/FahrzeugWahl';
import Konfigurator from '../components/konfigurator/Konfigurator';
import {
  FAHRZEUG_OPTIONEN, HAEUFIGE_FAHRZEUGE, START_ZUSTAND, fahrzeugAusEingabe, fahrzeugText, fahrzeugVorschlaege, frageOk,
  SCHRITTE, startZustand, weiterKlickbar,
} from '../lib/konfigurator';

describe('Fahrzeug als Freitext mit Vorschlägen', () => {
  it('Mercedes-Benz-Modelle stehen vorn und in der „Häufig“-Auswahl', () => {
    expect(FAHRZEUG_OPTIONEN[0].name).toBe('Mercedes-Benz GLC elektrisch');
    expect(HAEUFIGE_FAHRZEUGE.length).toBeGreaterThan(0);
    expect(HAEUFIGE_FAHRZEUGE.every((n) => n.startsWith('Mercedes-Benz'))).toBe(true);
    expect(fahrzeugVorschlaege('').vorschlaege[0].marke).toBe('mercedes');
  });

  it('filtert nach Wörtern, freie Eingabe nur, wenn sie keiner bekannten Marke zugeordnet wird', () => {
    const { vorschlaege, frei } = fahrzeugVorschlaege('glc');
    expect(vorschlaege.map((v) => v.name)).toEqual(['Mercedes-Benz GLC elektrisch']);
    expect(frei).toBeNull();
    expect(fahrzeugVorschlaege('Tesla').frei).toBe('Tesla');
    expect(fahrzeugVorschlaege('skoda').vorschlaege.map((v) => v.name)).toEqual(['Škoda']);
    expect(fahrzeugVorschlaege('Volkswagen').frei).toBeNull();
  });

  it('übersetzt Eingaben in Marke und Modell', () => {
    expect(fahrzeugAusEingabe('')).toEqual({ marke: null, modell: '', markeAndere: '' });
    expect(fahrzeugAusEingabe('Mercedes-Benz GLC elektrisch')).toEqual({ marke: 'mercedes', modell: 'glc', markeAndere: '' });
    expect(fahrzeugAusEingabe('GLC')).toEqual({ marke: 'mercedes', modell: 'glc', markeAndere: '' });
    expect(fahrzeugAusEingabe('Mercedes')).toEqual({ marke: 'mercedes', modell: '', markeAndere: '' });
    expect(fahrzeugAusEingabe('bmw')).toEqual({ marke: 'bmw', modell: '', markeAndere: '' });
    expect(fahrzeugAusEingabe('Tesla Model 3')).toEqual({ marke: 'other', modell: '', markeAndere: 'Tesla Model 3' });
  });

  it('zeigt eine gespeicherte Auswahl wieder als Text', () => {
    expect(fahrzeugText({ marke: 'mercedes', modell: 'cclass', markeAndere: '' })).toBe('Mercedes-Benz C-Klasse elektrisch');
    expect(fahrzeugText({ marke: 'mercedes', modell: '', markeAndere: '' })).toBe('Mercedes-Benz');
    expect(fahrzeugText({ marke: 'mercedes', modell: 'other', markeAndere: '' })).toBe('Mercedes-Benz, anderes Modell');
    expect(fahrzeugText({ marke: 'vw', modell: '', markeAndere: '' })).toBe('Volkswagen');
    expect(fahrzeugText({ marke: 'other', modell: '', markeAndere: 'Tesla' })).toBe('Tesla');
    expect(fahrzeugText({ marke: null, modell: '', markeAndere: '' })).toBe('');
  });

  it('rendert eine Combobox mit Mercedes-Schnellauswahl statt Markenkarten', () => {
    const html = renderToString(<FahrzeugWahl wahl={{ marke: null, modell: '', markeAndere: '' }} onWahl={() => {}} />);
    expect(html).toContain('role="combobox"');
    expect(html).toContain('id="q-fahrzeug"');
    expect(html).toContain('Häufig:');
    expect(html).toContain('Mercedes-Benz GLC elektrisch');
    expect(html).not.toContain('role="radiogroup"');
  });

  it('Mercedes-Benz ohne Modell: Hinweis, das Modell zu wählen; freigegebenes Modell wird bestätigt', () => {
    const ohne = renderToString(<FahrzeugWahl wahl={{ marke: 'mercedes', modell: '', markeAndere: '' }} onWahl={() => {}} />);
    expect(ohne).toContain('Wähle dein Modell');
    const glc = renderToString(<FahrzeugWahl wahl={{ marke: 'mercedes', modell: 'glc', markeAndere: '' }} onWahl={() => {}} />);
    expect(glc).toContain('value="Mercedes-Benz GLC elektrisch"');
    expect(glc).toContain('wird unterstützt');
  });
});

describe('Vorauswahl im Endkunden-Home-Check', () => {
  it('Kunde: „Ich fahre elektrisch“ und Wallbox „Nein“ sind vorausgewählt, Installateur nicht', () => {
    expect(startZustand('kunde')).toMatchObject({ auto: 'ja', wallbox: 'nein' });
    expect(startZustand('installateur')).toEqual(START_ZUSTAND);
    expect(startZustand()).toMatchObject({ auto: 'ja', wallbox: 'nein' });
  });

  it('E-Auto-Schritt: nur noch das Fahrzeug fehlt', () => {
    const z = startZustand('kunde');
    expect(weiterKlickbar(z, 'auto')).toBe(false);
    expect(frageOk({ ...z, marke: 'mercedes', modell: '' }, 'auto')).toBe(false);
    expect(frageOk({ ...z, marke: 'mercedes', modell: 'glc' }, 'auto')).toBe(true);
    expect(frageOk({ ...z, marke: 'other', markeAndere: 'Tesla' }, 'auto')).toBe(true);
  });
});

describe('E-Auto-Schritt im Home-Check', () => {
  const schritt = SCHRITTE.indexOf('auto');
  const gedrueckt = (html: string) => [...html.matchAll(/aria-pressed="true"[^>]*>(?:<[^>]+>)*([^<]+)/g)].map((m) => m[1]);

  it('Kunde: „Ich fahre elektrisch“ und Wallbox „Nein“ vorausgewählt, ohne Hilfetext zur Wallbox', () => {
    const html = renderToString(<Konfigurator vorbelegung={{ schritt, weitester: schritt }} />);
    expect(gedrueckt(html)).toEqual(expect.arrayContaining(['Ich fahre elektrisch', 'Nein']));
    expect(html).toContain('Hast du schon eine Wallbox?');
    expect(html).not.toContain('Für das Laden in beide Richtungen kommt die ChargeLine BiDi');
  });

  it('Vorbelegung aus Link oder Segment geht vor', () => {
    const html = renderToString(<Konfigurator vorbelegung={{ schritt, weitester: schritt, auto: 'nein' }} />);
    expect(gedrueckt(html)).toContain('Kein E-Auto');
    expect(gedrueckt(html)).not.toContain('Ich fahre elektrisch');
  });

  it('Installateur: nichts vorausgewählt', () => {
    const html = renderToString(<Konfigurator variante="installateur" vorbelegung={{ schritt, weitester: schritt }} />);
    expect(html).not.toContain('aria-pressed="true"');
  });
});
