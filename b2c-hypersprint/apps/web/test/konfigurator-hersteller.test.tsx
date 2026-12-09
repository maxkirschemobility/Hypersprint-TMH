import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import GeraetCheck from '../components/konfigurator/GeraetCheck';
import type { Device } from '../lib/kompatibilitaet';
import {
  MAX_VORSCHLAEGE, geraetAusFoto, haeufigeHersteller, herstellerStatus, herstellerVorschlaege, pruefeGeraet,
} from '../lib/konfigurator';

const geraet = (id: string, manufacturer: string, status: Device['status'], category: Device['category'] = 'wechselrichter'): Device =>
  ({ id, category, manufacturer, model: `${manufacturer} Modell ${id}`, status });

const LISTE: Device[] = [
  geraet('1', 'SMA', 'listed'),
  geraet('2', 'SMA', 'unverified'),
  geraet('3', 'KOSTAL', 'listed'),
  geraet('4', 'Ödland', 'unverified'),
  geraet('5', 'Fronius', 'verified'),
  geraet('6', 'BYD', 'listed', 'speicher'),
  geraet('7', 'Altmark', 'incompatible'),
];

describe('Konfigurator: Herstellervorschläge', () => {
  it('liefert eindeutige Hersteller der Kategorie, alphabetisch, mit Kompatibilität', () => {
    const { vorschlaege, frei } = herstellerVorschlaege('wechselrichter', '', LISTE);
    expect(vorschlaege).toEqual([
      { name: 'Altmark', kompatibel: false },
      { name: 'Fronius', kompatibel: true },
      { name: 'KOSTAL', kompatibel: true },
      { name: 'Ödland', kompatibel: false },
      { name: 'SMA', kompatibel: true },
    ]);
    expect(frei).toBeNull();
  });

  it('filtert nach Eingabe und bietet freie Eingabe an, wenn kein Hersteller genau passt', () => {
    expect(herstellerVorschlaege('wechselrichter', 'ost', LISTE)).toEqual({ vorschlaege: [{ name: 'KOSTAL', kompatibel: true }], frei: 'ost' });
    expect(herstellerVorschlaege('wechselrichter', ' sma ', LISTE)).toEqual({ vorschlaege: [{ name: 'SMA', kompatibel: true }], frei: null });
    expect(herstellerVorschlaege('wechselrichter', 'Gibtsnicht', LISTE)).toEqual({ vorschlaege: [], frei: 'Gibtsnicht' });
  });

  it('zeigt höchstens acht Vorschläge (echte Geräteliste)', () => {
    expect(herstellerVorschlaege('wechselrichter', '').vorschlaege).toHaveLength(MAX_VORSCHLAEGE);
  });

  it('nimmt für „Häufig“ die Original-Reihenfolge, aber nur Hersteller aus unserer Liste', () => {
    expect(haeufigeHersteller('pv')).toEqual(['SMA', 'Fronius', 'Huawei', 'SolarEdge']);
    expect(haeufigeHersteller('wp')).toEqual(['Vaillant', 'Viessmann', 'Bosch', 'Stiebel Eltron']);
    expect(haeufigeHersteller('speicher', LISTE)).toEqual(['BYD']);
    for (const name of haeufigeHersteller('speicher')) expect(herstellerStatus('speicher', name).bekannt).toBe(true);
  });
});

describe('Konfigurator: Herstellerstatus', () => {
  it('ist kompatibel, wenn der Hersteller mindestens ein kompatibles Gerät der Kategorie hat', () => {
    expect(herstellerStatus('wechselrichter', 'sma', LISTE)).toEqual({ name: 'SMA', klasse: 'kompatibel', bekannt: true });
    expect(herstellerStatus('wechselrichter', 'Altmark', LISTE)).toEqual({ name: 'Altmark', klasse: 'nicht-kompatibel', bekannt: true });
    expect(herstellerStatus('wechselrichter', 'Ödland', LISTE)).toEqual({ name: 'Ödland', klasse: 'nicht-gelistet', bekannt: true });
    expect(herstellerStatus('wechselrichter', 'BYD', LISTE)).toEqual({ name: 'BYD', klasse: 'nicht-gelistet', bekannt: false });
    expect(herstellerStatus('wechselrichter', '  ', LISTE)).toEqual({ name: '', klasse: null, bekannt: false });
  });

  it('prüft eine Eingabe zuerst als Hersteller, sonst als Modell', () => {
    expect(pruefeGeraet('pv', 'sma', LISTE)).toEqual({ name: 'SMA', klasse: 'kompatibel' });
    expect(pruefeGeraet('pv', 'KOSTAL Modell 3', LISTE)).toEqual({ name: 'KOSTAL Modell 3', klasse: 'kompatibel' });
    expect(pruefeGeraet('pv', 'Gibtsnicht', LISTE)).toEqual({ name: 'Gibtsnicht', klasse: 'nicht-gelistet' });
  });

  it('übernimmt ein Typenschild-Foto: Hersteller in die Auswahl, Modell in den Status', () => {
    expect(geraetAusFoto('pv', { hersteller: 'sma', modell: 'Gibts XY', kategorie: 'wechselrichter' }, LISTE))
      .toEqual({ name: 'SMA', modell: 'Gibts XY', klasse: 'kompatibel' });
    expect(geraetAusFoto('pv', { hersteller: 'Altmark', modell: 'Modell 7', kategorie: 'wechselrichter' }, LISTE))
      .toEqual({ name: 'Altmark', modell: 'Modell 7', klasse: 'nicht-kompatibel' });
    expect(geraetAusFoto('pv', { hersteller: null, modell: 'Unbekannt 1', kategorie: null }, LISTE))
      .toEqual({ name: 'Unbekannt 1', klasse: 'nicht-gelistet' });
  });
});

describe('Konfigurator: Kompatibilitäts-Combobox', () => {
  const zeige = (name: string, klasse: 'kompatibel' | 'nicht-gelistet' | null = null, modell?: string) =>
    renderToString(<GeraetCheck feld="pv" geraet={{ name, klasse, modell }} onGeraet={() => undefined} />);

  it('zeigt leer die Combobox mit „Häufig“-Schnellauswahl', () => {
    const html = zeige('');
    expect(html).toContain('Hersteller deines Wechselrichters');
    expect(html).toContain('Wir prüfen, ob dein Wechselrichter mit dem eyond Energiemanager zusammenarbeitet. Den Hersteller findest du auf dem Typenschild am Gerät.');
    expect(html).not.toContain('lass das');
    expect(html).not.toContain('Optional');
    expect(html).not.toContain('Pflichtfeld');
    expect(html).toContain('aria-required="true"');
    expect(html).not.toContain('kf-fehler');
    expect(html).toContain('role="combobox"');
    expect(html).toContain('aria-autocomplete="list"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('role="listbox"');
    expect(html).toContain('Hersteller eingeben, etwa SMA');
    expect(html).toContain('Häufig:');
    expect(html).toContain('class="cx-pick"');
    // Typenschild-Foto vorerst ausgeblendet (TYPENSCHILD_AKTIV), Feedback Lars 03.12.2026.
    expect(html).not.toContain('Typenschild fotografieren');
    expect(html).not.toContain('cx-clear');
  });

  it('meldet einen kompatiblen Hersteller', () => {
    const html = zeige('SMA', 'kompatibel', 'Sunny Tripower 10.0');
    expect(html).toContain('cx-msg ok');
    expect(html).toContain('SMA ist kompatibel.');
    expect(html).toContain('Laut Herstellerangaben arbeitet dein Wechselrichter mit dem eyond Energiemanager zusammen. Das genaue Modell bestätigt dein Installateur.');
    expect(html).toContain('Sunny Tripower 10.0');
    expect(html).toContain('cx-clear');
    expect(html).not.toContain('Häufig:');
  });

  it('meldet einen unbekannten Hersteller als „prüfen wir“', () => {
    const html = zeige('Gibtsnicht', 'nicht-gelistet');
    expect(html).toContain('cx-msg check');
    expect(html).toContain('Gibtsnicht prüfen wir für dich.');
    expect(html).toContain('Dieser Hersteller ist noch nicht in unserer Liste. Du kannst trotzdem weitermachen: Dein Installateur klärt die Kompatibilität beim Installationscheck.');
  });
});

describe('Hersteller per eindeutigem Wortanfang', () => {
  it('„sonnen“ wird als sonnenBatterie erkannt, mehrdeutige oder zu kurze Anfänge nicht', async () => {
    const { herstellerStatus, haeufigeHersteller } = await import('../lib/konfigurator');
    const s = herstellerStatus('speicher', 'sonnen');
    expect(s.bekannt).toBe(true);
    expect(s.name.toLowerCase()).toContain('sonnen');
    expect(herstellerStatus('speicher', 'so').bekannt).toBe(false);
    expect(haeufigeHersteller('speicher').some((n) => n.toLowerCase().startsWith('sonnen'))).toBe(true);
  });
});

describe('Fahrzeug nicht unterstützt: per E-Mail informieren', () => {
  it('zeigt das E-Mail-Feld bei nicht oder bald unterstützten Marken, nicht bei freigegebenem Modell', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: FahrzeugWahl } = await import('../components/konfigurator/FahrzeugWahl');
    const zeige = (marke: string, modell = '') => renderToString(<FahrzeugWahl wahl={{ marke, modell, markeAndere: '' }} onWahl={() => {}} />);
    expect(zeige('bmw')).toContain('Sag mir Bescheid, sobald');
    expect(zeige('bmw')).toContain('BMW');
    expect(zeige('vw')).toContain('Sag mir Bescheid, sobald');
    expect(zeige('mercedes', 'glc')).not.toContain('Sag mir Bescheid');
  });
});

describe('Hersteller nicht in der Liste: weitermachen und benachrichtigen lassen', () => {
  it('unbekannter Hersteller zeigt „Du kannst trotzdem weitermachen“ und das E-Mail-Feld, bekannter nicht', async () => {
    const { renderToString } = await import('react-dom/server');
    const { default: GeraetCheck } = await import('../components/konfigurator/GeraetCheck');
    const { pruefeGeraet } = await import('../lib/konfigurator');
    const zeige = (name: string) => renderToString(<GeraetCheck feld="speicher" geraet={pruefeGeraet('speicher', name)} onGeraet={() => {}} />);
    const unbekannt = zeige('Akkuwerk Nord');
    expect(unbekannt).toContain('Du kannst trotzdem weitermachen');
    expect(unbekannt).toContain('Sag mir Bescheid, sobald');
    expect(unbekannt).toContain('kompatibel ist');
    expect(zeige('SMA')).not.toContain('Sag mir Bescheid');
  });
});

describe('Konfigurator: Hersteller als Pflichtangabe', () => {
  it('zeigt die Fehlermeldung am Feld, wenn nach „Weiter“ der Hersteller fehlt', () => {
    const html = renderToString(<GeraetCheck feld="speicher" geraet={{ name: '', klasse: null }} onGeraet={() => undefined} fehler />);
    expect(html).toContain('Bitte gib den Hersteller an.');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('role="alert"');
  });

  it('geplante PV: Hersteller bleibt freiwillig und optional gekennzeichnet', () => {
    const html = renderToString(<GeraetCheck feld="pv" geraet={{ name: '', klasse: null }} onGeraet={() => undefined} pflicht={false} />);
    expect(html).toContain('Optional');
    expect(html).not.toContain('Pflichtfeld');
  });
});
