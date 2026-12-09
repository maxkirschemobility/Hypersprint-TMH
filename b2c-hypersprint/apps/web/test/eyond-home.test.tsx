import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import EyondHomePage from '../app/eyond-home/page';
import Details from '../components/eyond-home/Details';
import { EYOND_HOME_LINKS } from '../components/rahmen/links';
import { KONDITIONEN } from '../lib/konditionen';
import HomeCheckPage from '../app/eyond-home/home-check/page';
import { HERO_SEGMENT, HERO_STANDARD, heroAusUrl, heroFuer, partnerOrt } from '../lib/eyond-home';
import { homeCheckLink, landingpageLink, umleitungAufHomeCheck } from '../lib/homeCheck';

describe('heroFuer', () => {
  it('ohne oder mit unbekanntem Segment: Original-Hero', () => {
    expect(heroFuer()).toEqual(HERO_STANDARD);
    expect(heroFuer('warm', 'mit')).toEqual(HERO_STANDARD);
    expect(HERO_STANDARD.titel).toBe('Autarkie steigern und Stromkosten senken');
  });

  it.each(['hot', 'medium', 'cold'])('%s: Hero zeigt in jedem Segment den Original-Hero', (segment) => {
    const h = heroFuer(segment, 'mit');
    expect(h.titel).toBe('Autarkie steigern und Stromkosten senken');
    expect(h.unterzeile).toBe('eyond Home verbindet dein Haus und Fahrzeug zu einem intelligenten Energiesystem. Mit bidirektionalem Laden wird dein E-Auto zum Stromspeicher für dein Zuhause.');
    expect(h.hinweis).toBeUndefined();
  });

  it('segmentspezifische Texte bleiben als Vorrat erhalten', () => {
    expect(HERO_SEGMENT.hot.titel).toBe('Dein Auto wird Teil deines Heimspeichers');
  });

  it('sm=ohne ergänzt den Smart-Meter-Hinweis', () => {
    expect(heroFuer('medium', 'ohne').hinweis).toContain('Smart Meter');
    expect(heroAusUrl('?segment=cold&sm=ohne').titel).toBe(HERO_STANDARD.titel);
    expect(heroAusUrl('?segment=cold&sm=ohne').hinweis).toContain('Metrify');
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
      'Autarkie steigern und Stromkosten senken', 'eyond Home – drei Komponenten',
      'So funktioniert&#x27;s</p>','Überblick behalten', 'Offizieller Mercedes-Benz Partner</h2>',
      'Dein Installateur vor Ort.', 'Das sagen andere.', 'Gut zu wissen.',
      'eyond Home von The Mobility House Energy',
    ];
    const pos = titel.map((t) => html.indexOf(t));
    pos.forEach((p, i) => expect(p, titel[i]).toBeGreaterThan(-1));
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
  });

  it('ohne eingebetteten Konfigurator und ohne Rechner im Hero; alle „Jetzt berechnen“ führen zum Home-Check (Feedback 20261203T160803-821033, 20261203T160520-7cf18e)', () => {
    expect(html).not.toContain('id="konfigurator"');
    expect(html).not.toContain('id="cfg"');
    expect(html).not.toContain('Was ist für dich drin?');
    expect(html).not.toContain('type="range"');
    expect(html).not.toContain('Mögliche Ersparnis pro Jahr');
    const start = html.indexOf('class="hero"');
    const hero = html.slice(start, html.indexOf('</section>', start));
    expect(hero).toContain('href="/eyond-home/home-check/"');
    expect(hero).toContain('Jetzt berechnen');
    expect(html.match(/href="\/eyond-home\/home-check\/"/g)?.length).toBeGreaterThan(2);
  });

  it('Mercedes-Abschnitt nur mit kurzer Überschrift und ohne Knopf (Feedback 20261203T200912-e4dc84)', () => {
    const start = html.indexOf('id="mb-partner"');
    const abschnitt = html.slice(start, html.indexOf('</section>', start));
    expect(abschnitt).toContain('Offizieller Mercedes-Benz Partner</h2>');
    expect(abschnitt).not.toContain('für bidirektionales Laden</h2>');
    expect(abschnitt).not.toContain('class="btn"');
  });

  it('ohne Abschnitt „Nachrüsten statt neu kaufen“ (Feedback 20261203T200832-809905)', () => {
    expect(html).not.toContain('Nachrüsten statt neu kaufen');
    expect(html).not.toContain('id="kompatibel"');
    expect(html).not.toContain('href="#kompatibel"');
  });

  it('Menü springt nur zu vorhandenen Abschnitten, in Seitenreihenfolge, ohne „Kompatibilität“ (Feedback 20261204T110148-bc8edc)', () => {
    expect(EYOND_HOME_LINKS.map(([, t]) => t)).not.toContain('Kompatibilität');
    const pos = EYOND_HOME_LINKS.map(([href]) => html.indexOf(`id="${href.replace(/^#/, '')}"`));
    EYOND_HOME_LINKS.forEach(([href], i) => {
      expect(href).toMatch(/^#/);
      expect(pos[i], href).toBeGreaterThan(-1);
    });
    expect([...pos].sort((a, b) => a - b)).toEqual(pos);
    const nav = html.slice(html.indexOf('aria-label="Hauptnavigation"'), html.indexOf('</nav>'));
    EYOND_HOME_LINKS.forEach(([href]) => expect(nav).toContain(`href="${href}"`));
    expect(nav).not.toContain('Kompatibilität');
    expect(html).toContain('Jetzt berechnen');
  });

  it('dritter Vorteil heißt „Monatlicher Bonus“ (Feedback 20261204T091123-348ca2)', () => {
    expect(html).toContain('<h3>Monatlicher Bonus</h3>');
    expect(html).toContain('Erhalte jeden Monat für das Laden deines Autos und die Anbindung deiner Geräte einen Bonus.');
    expect(html).not.toContain('Wirklich nachhaltig');
  });

  it('„eyond Home von The Mobility House Energy“: „Mehr erfahren“ zur Mobility-House-Homepage im neuen Tab (Feedback 20261203T200811-da512a)', () => {
    const start = html.indexOf('id="tmh"');
    const abschnitt = html.slice(start, html.indexOf('</section>', start));
    expect(abschnitt).toContain('<a class="btn" href="https://www.mobilityhouse.com/de_de/" target="_blank" rel="noreferrer">Mehr erfahren</a>');
    expect(abschnitt).not.toContain('Jetzt berechnen');
  });

  it('kein schwebender Chat-Knopf (Feedback 20261203T160550-db98ae)', () => {
    expect(html).not.toContain('emc-knopf');
    expect(html).not.toContain('Frag den Energy Manager');
  });

  it('Offering-Wurzel, Wissensbasis-FAQ, Beispielstimmen, Presse-Links extern', () => {
    expect(html).toMatch(/class="of eh"/);
    expect(html).toContain('Antworten aus der eyond Wissensbasis');
    expect(html).toContain('Beispielstimme');
    expect(html).toContain('target="_blank" rel="noreferrer"');
  });

  it('enthält keinen Installateur-Teil', () => {
    for (const t of ['Werde eyond Partner', 'Jetzt Partner werden', 'i-produkte', 'Ansicht für', 'aud-i']) expect(html).not.toContain(t);
  });
});

describe('Detail-Overlays', () => {
  const zeige = (art: 'kompat' | 'kontrolle' | 'tarif' | 'cl') => renderToString(<Details art={art} oeffne={() => {}} onSchliessen={() => {}} />);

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
  it('Tarif nennt festen Arbeitspreis aus den Konditionen plus monatlichen Bonus (Feedback 20261204T091807-2f1cd4)', () => {
    const html = zeige('tarif');
    expect(html).toContain('Fester Arbeitspreis, dazu jeden Monat ein Bonus.');
    expect(html).toContain(`festen Arbeitspreis von ${KONDITIONEN.eyondCt} ct pro Kilowattstunde`);
  });
  it('ChargeLine BiDi: oben nur ein Wallbox-Bild, ohne Galerie, mit Hinweis auf DC-Technik (Feedback 20261204T091703-02ee1b)', () => {
    const html = zeige('cl');
    expect(html).not.toContain('d-gallery');
    expect(html.match(/<img /g)?.length).toBe(1);
    expect(html).toContain('wallbox-hauswand.jpg');
    expect(html).toContain('DC-Technologie');
    expect(html).toContain('Gleichstrom');
  });
  it('geschlossen ohne Inhalt', () => {
    expect(renderToString(<Details art={null} oeffne={() => {}} onSchliessen={() => {}} />)).not.toContain('id="d-title"');
  });
});

describe('Home-Check-Seite /eyond-home/home-check/', () => {
  const html = renderToString(<HomeCheckPage />);

  it('zeigt den Konfigurator im Abschnitt #konfigurator im Offering-Rahmen mit Fuß', () => {
    expect(html).toMatch(/class="of eh/);
    expect(html).toContain('id="konfigurator"');
    expect(html).toContain('id="cfg"');
    expect(html).toContain('Dein eyond Home-Check');
    expect(html).not.toContain('Was bringt eyond Home bei dir?');
    // Keine Kopfzeile „Dein Home-Check“ unter der Überschrift (Feedback 20261203T201058-65766b).
    expect(html).not.toContain('class="c-hdr"');
    expect(html).not.toContain('ux-header-title');
    expect(html).toContain('<footer class="footer"');
  });

  it('Kopf nur mit eyond-Logo zur Landingpage, ohne Navigation und ohne Chat-Knopf', () => {
    expect(html.match(/<a class="logo" href="([^"]*)"/)?.[1]).toBe('/eyond-home/');
    expect(html).not.toContain('class="nl"');
    expect(html).not.toContain('class="btn btn-sm"');
    expect(html).not.toContain('emc-knopf');
  });
});

describe('Links auf den Home-Check', () => {
  it('reicht den Query-String weiter (Segment, Vorbelegung)', () => {
    expect(homeCheckLink()).toBe('/eyond-home/home-check/');
    expect(homeCheckLink('')).toBe('/eyond-home/home-check/');
    expect(homeCheckLink('?segment=hot&sm=mit')).toBe('/eyond-home/home-check/?segment=hot&sm=mit');
    expect(landingpageLink('?segment=cold')).toBe('/eyond-home/?segment=cold');
  });

  it('alter Anker #konfigurator leitet inkl. Query um, andere Anker nicht', () => {
    expect(umleitungAufHomeCheck('#konfigurator', '?segment=medium&sm=ohne')).toBe('/eyond-home/home-check/?segment=medium&sm=ohne');
    expect(umleitungAufHomeCheck('#konfigurator', '')).toBe('/eyond-home/home-check/');
    expect(umleitungAufHomeCheck('#fragen', '?segment=hot')).toBeNull();
    expect(umleitungAufHomeCheck('', '')).toBeNull();
  });
});

describe('Landingpage ohne Solar Manager', () => {
  it('nennt den Solar Manager in den Produktabschnitten nicht', async () => {
    const { default: Produktabschnitte } = await import('../components/eyond-home/Produktabschnitte');
    const html = renderToString(<Produktabschnitte />);
    expect(html.length).toBeGreaterThan(200);
    expect(html).not.toMatch(/solar\s?manager/i);
  });
});
