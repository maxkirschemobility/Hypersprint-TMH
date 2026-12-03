import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import EyondHomePage from '../app/eyond-home/page';
import Details from '../components/eyond-home/Details';
import { HERO_STANDARD, heroAusUrl, heroFuer, partnerOrt, teaserErsparnis } from '../lib/eyond-home';

describe('heroFuer', () => {
  it('ohne oder mit unbekanntem Segment: Original-Hero', () => {
    expect(heroFuer()).toEqual(HERO_STANDARD);
    expect(heroFuer('warm', 'mit')).toEqual(HERO_STANDARD);
    expect(HERO_STANDARD.titel).toBe('Autarkie steigern und Stromkosten senken');
  });

  it.each([
    ['hot', 'Dein Auto wird Teil deines Heimspeichers', 'Du hast schon PV und Speicher.'],
    ['medium', 'Dein Solarstrom im Auto und zurück ins Haus', 'Du hast schon eine PV-Anlage.'],
    ['cold', 'Die Wallbox, die mit deinem Zuhause wächst', 'PV und Speicher kannst du jederzeit ergänzen.'],
  ])('%s: Überschrift und Unterzeile der bisherigen Landingpage', (segment, titel, unterzeile) => {
    const h = heroFuer(segment, 'mit');
    expect(h.titel).toBe(titel);
    expect(h.unterzeile).toContain(unterzeile);
    expect(h.hinweis).toBeUndefined();
  });

  it('sm=ohne ergänzt den Smart-Meter-Hinweis', () => {
    expect(heroFuer('medium', 'ohne').hinweis).toContain('Smart Meter');
    expect(heroAusUrl('?segment=cold&sm=ohne').titel).toBe('Die Wallbox, die mit deinem Zuhause wächst');
    expect(heroAusUrl('?segment=cold&sm=ohne').hinweis).toContain('Metrify');
  });
});

describe('teaserErsparnis', () => {
  it('Startwerte wie im Original: rund 950 €', () => {
    expect(teaserErsparnis({ hh: 4000, auto: true, speicher: false })).toBe(950);
  });
  it('ohne E-Auto keine Zahl', () => {
    expect(teaserErsparnis({ hh: 4000, auto: false, speicher: true })).toBeNull();
  });
  it('auf 50 € gerundet', () => {
    expect((teaserErsparnis({ hh: 7000, auto: true, speicher: true }) ?? 1) % 50).toBe(0);
  });
});

describe('partnerOrt', () => {
  it('ordnet nach erster Ziffer zu, ungültige Eingaben ergeben null', () => {
    expect(partnerOrt('10115')).toBe('Berlin');
    expect(partnerOrt('80')).toBe('München');
    expect(partnerOrt('1')).toBeNull();
    expect(partnerOrt('abc')).toBeNull();
  });
});

describe('/eyond-home/', () => {
  const html = renderToString(<EyondHomePage />);

  it('zeigt alle Abschnitte der Kund:innen-Ansicht in Reihenfolge', () => {
    const titel = [
      'Autarkie steigern und Stromkosten senken', 'Was ist für dich drin?', 'eyond Home – drei Komponenten',
      'So funktioniert&#x27;s</h2>','Überblick behalten', 'Offizieller Mercedes-Benz Partner für bidirektionales Laden',
      'Nachrüsten statt neu kaufen.', 'Dein Installateur vor Ort.', 'Das sagen andere.', 'Gut zu wissen.',
      'eyond Home von The Mobility House Energy',
    ];
    const pos = titel.map((t) => html.indexOf(t));
    pos.forEach((p, i) => expect(p, titel[i]).toBeGreaterThan(-1));
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
  });

  it('hat den Konfigurator im Abschnitt #konfigurator', () => {
    expect(html).toContain('id="konfigurator"');
    expect(html).toContain('id="cfg"');
    expect(html).not.toContain('data-slot="konfigurator"');
    expect(html.match(/href="#konfigurator"/g)?.length).toBeGreaterThan(2);
  });

  it('Offering-Wurzel, Wissensbasis-FAQ, Beispielstimmen, Presse-Links extern', () => {
    expect(html).toMatch(/class="of eh"/);
    expect(html).toContain('Antworten aus der eyond Wissensbasis');
    expect(html).toContain('Beispielstimme');
    expect(html).toContain('target="_blank" rel="noreferrer"');
    expect(html).toContain('href="/kompatibilitaet/"');
  });

  it('enthält keinen Installateur-Teil', () => {
    for (const t of ['Werde eyond Partner', 'Jetzt Partner werden', 'i-produkte', 'Ansicht für', 'aud-i']) expect(html).not.toContain(t);
  });
});

describe('Detail-Overlays', () => {
  const zeige = (art: 'kompat' | 'kontrolle' | 'tarif') => renderToString(<Details art={art} oeffne={() => {}} onSchliessen={() => {}} />);

  it('Kompatibilität mit Weg zum Check', () => {
    const html = zeige('kompat');
    expect(html).toContain('Passt zu deiner Anlage.');
    expect(html).toContain('href="/kompatibilitaet/"');
  });
  it('Kontrolle', () => {
    expect(zeige('kontrolle')).toContain('Du gibst die Steuerung ab. Nicht die Kontrolle.');
  });
  it('Tarif nennt Bonus aus den Konditionen', () => {
    expect(zeige('tarif')).toContain('10 ct für jede Kilowattstunde');
  });
  it('geschlossen ohne Inhalt', () => {
    expect(renderToString(<Details art={null} oeffne={() => {}} onSchliessen={() => {}} />)).not.toContain('id="d-title"');
  });
});

describe('Teaser: Stromverbrauch, PV und E-Auto', () => {
  it('zeigt Schieberegler, PV- und E-Auto-Auswahl, aber keine Checkliste mehr', async () => {
    const { default: Teaser } = await import('../components/eyond-home/Teaser');
    const html = renderToString(<Teaser />);
    expect(html).toContain('type="range"');
    expect(html).toContain('aria-label="PV-Anlage"');
    expect(html).toContain('aria-label="E-Auto"');
    expect(html).not.toContain('type="checkbox"');
    expect(html).not.toContain('Was hast du bereits bei dir Zuhause installiert?');
  });
  it('ohne PV fällt die Ersparnis geringer aus', () => {
    const mit = teaserErsparnis({ hh: 4000, auto: true, pv: true }) ?? 0;
    const ohne = teaserErsparnis({ hh: 4000, auto: true, pv: false }) ?? 0;
    expect(mit).toBe(950);
    expect(ohne).toBeGreaterThan(0);
    expect(ohne).toBeLessThan(mit);
  });
  it('übergibt Stromverbrauch, PV und E-Auto als Vorbelegung an den Konfigurator', async () => {
    const { vorbelegungAusTeaser } = await import('../lib/eyond-home');
    expect(vorbelegungAusTeaser(5000, true, true)).toEqual({ haushaltKwh: 5000, pv: 'ja', auto: 'ja' });
    expect(vorbelegungAusTeaser(4000, false, false)).toEqual({ haushaltKwh: 4000, pv: 'nein', auto: 'nein' });
  });
});
