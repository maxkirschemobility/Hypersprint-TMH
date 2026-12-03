import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PartnerPage from '../app/partner/page';
import PartnerPortal from '../components/partner/PartnerPortal';
import { START_EINTRAEGE, fuerKanal } from '../lib/wissensbasis';
import { REGISTRIERT, SCREENS, VIDEOS, ZUGANG } from '../content/partner/onboarding';
import { Registriert } from '../components/partner/Onboarding';
import type { ReactElement } from 'react';
import { BEREICHE, NACH_REGISTRIERUNG, NUR_ANGEMELDET, OFFEN, SCREEN_IDS, aktuellerEintrag, ausHash, bereichVon, brotkrumen, hatLeiste, initialen, nachAnmeldung, navigation, sichtbarerScreen, unterpunkte, videoStand, type ScreenId } from '../lib/partner';
import { Nutzermenue } from '../components/partner/Nutzermenue';
import { HERO, KOMPATIBILITAET, PARTNER_WERDEN_HREF, PORTAL, PORTAL_HREF } from '../content/eyond-home-installateur';
import { EINSTIEGE } from '../content/einstiege';
import { STRECKEN } from '../content/test';

/** HTML ohne die Trennkommentare von React zwischen Textteilen. */
const portal = (screen: ScreenId, angemeldet = true) => renderToString(<PartnerPortal start={{ angemeldet, screen }} />).replaceAll('<!-- -->', '');
/** Nur das Portal selbst, ohne die eingeklappte Moderations-Hilfe am Seitenende (die listet alle Ansichten). */
const ohneModeration = (html: string) => html.split('<details class="pa-wrap pa-mod"')[0];
/** Hashes, die es schon in der früheren Partner-App gab und die weiter funktionieren müssen. */
const ALTE_HASHES = ['einladung', 'anmeldung', 'videos', 'projekt', 'leads', 'kunde', 'inbetriebnahme', 'einwaende', 'kompatibilitaet'];

describe('Installateur-Portal: Anmeldeschranke', () => {
  it('liest die Ansicht aus dem Hash, Unbekanntes führt zur Anmeldung', () => {
    expect(ausHash('#videos')).toBe('videos');
    expect(ausHash('konditionen')).toBe('anmeldung');
    expect(ausHash('')).toBe('anmeldung');
    expect(ausHash('#settings')).toBe('anmeldung');
  });

  it('die bisherigen Direktlinks bleiben gültig', () => {
    for (const hash of ALTE_HASHES) expect(ausHash(`#${hash}`)).toBe(hash);
  });

  it('offen sind nur Anmeldung, „Partner werden“ und die Bestätigung danach, alles andere liegt hinter der Anmeldung', () => {
    expect(OFFEN).toEqual(['anmeldung', 'einladung', 'registriert']);
    expect([...OFFEN, ...NUR_ANGEMELDET].sort()).toEqual([...SCREEN_IDS].sort());
    expect(NUR_ANGEMELDET).toContain('kompatibilitaet');
    expect(NUR_ANGEMELDET).toContain('leads');
  });

  it('ohne Anmeldung führt jeder Bereich (jeder Hash) zur Anmeldung', () => {
    for (const id of NUR_ANGEMELDET) expect(sichtbarerScreen(ausHash(`#${id}`), false)).toBe('anmeldung');
    expect(sichtbarerScreen('anmeldung', false)).toBe('anmeldung');
    expect(sichtbarerScreen('einladung', false)).toBe('einladung');
  });

  it('nach der Anmeldung öffnet sich der Zielbereich, ohne Ziel die Übersicht', () => {
    for (const id of NUR_ANGEMELDET) {
      expect(nachAnmeldung(id)).toBe(id);
      expect(sichtbarerScreen(id, true)).toBe(id);
    }
    expect(nachAnmeldung('anmeldung')).toBe('uebersicht');
    expect(nachAnmeldung('einladung')).toBe('uebersicht');
    expect(sichtbarerScreen('anmeldung', true)).toBe('uebersicht');
  });

  it.each(NUR_ANGEMELDET.map((id) => [id]))('ohne Anmeldung zeigt #%s nur die Anmeldung, keinen Bereich und keine Navigation', (id) => {
    const html = portal(id, false);
    expect(html).toContain(ZUGANG.titel);
    expect(html).toContain('>Anmelden</button>');
    expect(html).not.toContain('aria-label="Portal-Navigation"');
    expect(html).not.toContain('>Abmelden</button>');
    for (const tabu of ['id="cfg"', 'role="combobox"', 'Deine Leads</h1>', 'Pro Score', 'Inbetriebnahme dokumentieren</h1>', 'Einwände</h1>', 'Deine Konditionen</h1>', 'das steht an']) expect(ohneModeration(html)).not.toContain(tabu);
  });

  it('die Seite startet abgemeldet mit der Anmeldung und sagt, was dahinter liegt', () => {
    const html = renderToString(<PartnerPage />);
    expect(html).toContain('Installateur-Portal – Anmelden');
    expect(html).toContain(ZUGANG.dahinter);
    expect(html).toContain(ZUGANG.registrieren);
    expect(html).toContain(ZUGANG.prototyp);
    expect(html).not.toContain('type="password"');
    expect(html).not.toContain('id="cfg"');
  });

  it('„Partner werden“ zeigt Einladung und Registrierung', () => {
    const html = portal('einladung', false);
    for (const t of ['Partnerschaft auf Augenhöhe', 'Dein erstes Bidi-Projekt setzen wir gemeinsam um.', 'Jetzt Partner werden', 'Einsatzgebiet', 'Was installiert ihr schon?']) expect(html).toContain(t);
    expect(html).not.toContain('aria-label="Portal-Navigation"');
  });

  it('nach der Registrierung erscheinen Bestätigungstext und der Knopf zu den Trainingsvideos', () => {
    const html = ohneModeration(portal('registriert', false));
    expect(html).toContain(REGISTRIERT.text);
    expect(REGISTRIERT.text).toContain('innerhalb von 48 Stunden');
    expect(html).toContain(`>${REGISTRIERT.knopf}</button>`);
    expect(html).not.toContain('Jetzt Partner werden');
    expect(html).not.toContain('aria-label="Portal-Navigation"');
  });

  it('der Knopf der Bestätigung führt zu den Trainingsvideos, die dann ohne Sperre sichtbar sind', () => {
    let geklickt = 0;
    const knopf = (Registriert({ weiter: () => { geklickt++; } }) as ReactElement<{ children: ReactElement<{ children: ReactElement[] }> }>)
      .props.children.props.children.find((k) => k.type === 'button') as ReactElement<{ onClick: () => void }>;
    knopf.props.onClick();
    expect(geklickt).toBe(1);
    expect(NACH_REGISTRIERUNG).toBe('videos');
    expect(sichtbarerScreen(NACH_REGISTRIERUNG, true)).toBe('videos');
    expect(portal(NACH_REGISTRIERUNG, true)).toContain('Bidi-ready in');
  });
});

describe('Installateur-Portal: Navigation und Bereiche', () => {
  it('jede geschützte Ansicht gehört zu genau einem Bereich der Navigation', () => {
    const inNavigation = BEREICHE.flatMap((b) => b.screens.map((s) => s.id));
    expect([...inNavigation].sort()).toEqual([...NUR_ANGEMELDET].sort());
    expect(new Set(inNavigation).size).toBe(inNavigation.length);
    expect(bereichVon('kunde')?.id).toBe('leads');
    expect(bereichVon('projekt')?.id).toBe('prozesse');
    expect(bereichVon('videos')?.id).toBe('prozesse');
    expect(bereichVon('prozess-lead')?.id).toBe('prozesse');
    expect(bereichVon('profil')?.id).toBe('profil');
    expect(bereichVon('anmeldung')).toBeNull();
  });

  it('die Navigation gliedert die Bereiche in Gruppen, Hilfe unten, Profil nicht als Hauptpunkt', () => {
    const { gruppen, fuss } = navigation();
    expect(gruppen.map((g) => [g.titel, g.bereiche.map((b) => b.titel)])).toEqual([
      ['Start', ['Übersicht']],
      ['Wissen', ['So läuft’s']],
      ['Kunden & Projekte', ['Leads', 'Kompatibilitäts-Check', 'Kundentermin', 'Inbetriebnahme']],
    ]);
    // Feedback Matthias 03.12.: Reihenfolge in der Seitenleiste
    expect([...gruppen.flatMap((g) => g.bereiche), ...fuss].map((b) => b.titel)).toEqual(['Übersicht', 'So läuft’s', 'Leads', 'Kompatibilitäts-Check', 'Kundentermin', 'Inbetriebnahme', 'Hilfe']);
    expect(fuss.map((b) => b.titel)).toEqual(['Hilfe']);
    expect(BEREICHE.find((b) => b.id === 'profil')?.gruppe).toBe('konto');
    const html = ohneModeration(portal('uebersicht'));
    expect(html).toContain('aria-label="Portal-Navigation"');
    for (const t of ['Start', 'Kunden &amp; Projekte', 'Wissen']) expect(html).toContain(`>${t}</h2>`);
    for (const b of [...gruppen.flatMap((g) => g.bereiche), ...fuss]) expect(html).toContain(`class="pa-nav__text">${b.titel}<`);
    expect(html).not.toMatch(/class="pa-nav__text">(Mein )?Profil</);
    expect(html).toMatch(/aria-current="page"><svg.*?<\/svg><span class="pa-nav__text">Übersicht</);
    expect(html).not.toContain('role="radio"');
  });

  it('Unterpunkte nur beim aktiven Bereich, aria-current auf dem genauesten Eintrag', () => {
    const leads = bereichVon('leads')!;
    expect(unterpunkte(leads, 'leads').map((s) => s.titel)).toEqual(['Kunden einbringen']);
    expect(unterpunkte(leads, 'uebersicht')).toEqual([]);
    expect(unterpunkte(bereichVon('videos')!, 'projekt').map((s) => s.titel)).toEqual(['Prozesse', 'Erklärvideos', 'Erstprojekt']);
    expect(aktuellerEintrag('leads')).toEqual({ bereich: 'leads', unterpunkt: null });
    expect(aktuellerEintrag('kunde')).toEqual({ bereich: 'leads', unterpunkt: 'kunde' });
    expect(aktuellerEintrag('anmeldung')).toBeNull();
    expect(ohneModeration(portal('uebersicht'))).not.toContain('Kunden einbringen</a>');
    expect(ohneModeration(portal('leads'))).toContain('Kunden einbringen</a>');
    expect(ohneModeration(portal('kunde'))).toMatch(/aria-current="page">Kunden einbringen</);
  });

  it('Brotkrumen, Seitenleiste ab 1024 px, Initialen, Zähler an „Leads“ für den neuen Lead', () => {
    expect(brotkrumen('kunde')).toEqual(['Kunden & Projekte', 'Leads']);
    expect(brotkrumen('profil')).toEqual(['Dein Konto', 'Mein Profil']);
    expect(brotkrumen('anmeldung')).toEqual([]);
    expect(hatLeiste(1024)).toBe(true);
    expect(hatLeiste(1023)).toBe(false);
    expect(initialen('Markus Kranz')).toBe('MK');
    expect(initialen(' anna ')).toBe('A');
    expect(initialen('')).toBe('?');
    expect(portal('uebersicht')).toMatch(/pa-nav__zahl[^>]*>1<span class="pa-sr"> neu/);
    expect(portal('leads')).toContain('Kunden &amp; Projekte');
  });

  it('der Portal-Kopf hat Menü-Knopf und Nutzer-Menü statt „Abmelden“ daneben', () => {
    const html = ohneModeration(portal('uebersicht'));
    expect(html).toContain('aria-label="Menü öffnen"');
    expect(html).toContain('aria-haspopup="menu"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('>MK<');
    expect(html).not.toContain('role="menu"');
    expect(html).not.toContain('>Abmelden</button>');
  });

  it('das Nutzer-Menü zeigt Name, Betrieb, Status und die Einträge bis „Abmelden“', () => {
    const html = renderToString(<Nutzermenue person="Markus Kranz" betrieb="Elektro Kranz GmbH" status="Partner" startOffen
      eintraege={['Mein Profil', 'Tour erneut starten', 'Hilfe', 'Abmelden'].map((label) => ({ id: label, label, aktion: () => {}, trenner: label === 'Abmelden' }))} />);
    expect(html).toContain('role="menu"');
    expect(html).toContain('aria-expanded="true"');
    for (const t of ['Markus Kranz', 'Elektro Kranz GmbH', 'Partner']) expect(html).toContain(t);
    expect(html.match(/role="menuitem"/g)?.length).toBe(4);
    expect(html).toMatch(/role="menuitem"[^>]*>Mein Profil</);
    expect(html).toMatch(/<hr class="pa-konto__trenner"\/>.*role="menuitem"[^>]*>Abmelden</);
  });

  it('die Übersicht begrüßt und bietet die wichtigsten Einstiege und den Stand des Erstprojekts', () => {
    const html = portal('uebersicht');
    for (const t of ['Hallo Markus', 'Kompatibilität prüfen', 'Jetzt reagieren', '1 neue Anfrage', 'Jetzt dokumentieren', 'So läuft’s', 'Abläufe ansehen', 'Stand Erstprojekt', 'Familie Neumann', 'Hilfe jetzt']) expect(html).toContain(t);
  });

  it('Coach nur auf Wunsch, Angebot macht der Installateur, Leads ohne Video-Sperre (Review 03.12.)', () => {
    const uebersicht = portal('uebersicht');
    expect(uebersicht).not.toMatch(/<b>Kennenlern-Call mit Coach<\/b>/);
    expect(uebersicht).toContain('Optional: Kennenlern-Call mit Coach');
    const alle = (['uebersicht', 'leads', 'kunde', 'videos', 'projekt', 'hilfe', 'prozesse'] as ScreenId[]).map((id) => portal(id)).join('');
    expect(alle).not.toContain('eyond kümmert sich um Angebot');
    expect(alle).toContain('Du machst das Angebot für Hardware und Installation, eyond kümmert sich um den Tarif.');
    for (const t of ['Leads werden freigeschaltet', 'Schritt 2 von 3', 'Schritt 3 von 3', 'Gemeinsam mit Coach', 'Dein Coach plant', 'direkt deinen Coach']) expect(alle).not.toContain(t);
    expect(portal('videos')).toContain('Leads kannst du schon jetzt annehmen');
  });

  it.each([
    ['kompatibilitaet', ['id="cfg"', 'Kompatibilitäts-Check</h1>']],
    ['leads', ['Deine Leads</h1>', 'Passt zu dir, weil', '>Kompatibilität prüfen</button>', 'Eigenen Kunden einbringen', 'Bidi-Zeitraffer zeigen']],
    ['kunde', ['Kunden einbringen</h1>', 'Weiter zum Kompatibilitäts-Check']],
    ['inbetriebnahme', ['Inbetriebnahme dokumentieren</h1>', 'Protokoll speichern', 'Typenschild fotografieren']],
    ['videos', ['Bidi-ready in', 'Weiter zum ersten Projekt']],
    ['projekt', ['Dein erstes Bidi-Projekt machen wir gemeinsam', 'Kennenlern-Call', 'Sabine Lorenz']],
    ['einwaende', ['Kommunikationshilfe</h1>', 'Aus der eyond Wissensbasis']],
    ['profil', ['Mein Profil</h1>', 'Dein Profil', 'Elektro Kranz GmbH', '>Abmelden</button>']],
    ['hilfe', ['Hilfe</h1>', 'Hilfe jetzt', 'tel:+49800000000', 'Tour erneut starten']],
  ] as [ScreenId, string[]][])('nach der Anmeldung zeigt #%s seinen Bereich', (id, texte) => {
    const html = portal(id);
    for (const t of texte) expect(html).toContain(t);
    expect(html).not.toContain(ZUGANG.titel);
  });

  it('das Portal spricht einheitlich vom Kompatibilitäts-Check, nirgends vom Home-Check (Feedback 03.12.2026)', () => {
    for (const id of NUR_ANGEMELDET) expect(portal(id), id).not.toContain('Home-Check');
  });

  it('jede Ansicht hat genau eine H1 im Seitenkopf mit Brotkrumen', () => {
    for (const id of NUR_ANGEMELDET) {
      const html = ohneModeration(portal(id));
      expect(html.match(/class="pa-seitenkopf"/g)?.length, id).toBe(1);
      // Der eingebettete Konfigurator (Kompatibilitäts-Check) bringt seine Fragen-H1 selbst mit, sonst genau eine H1.
      if (id !== 'kompatibilitaet') expect(html.match(/<h1/g)?.length, id).toBe(1);
    }
    expect(portal('uebersicht')).not.toContain('pa-unter');
  });

  it('kein Geräterahmen, kein Handy/Tablet-Umschalter und keine App-Tab-Leiste mehr', () => {
    for (const html of [renderToString(<PartnerPage />), portal('leads'), portal('kompatibilitaet')]) {
      for (const alt of ['pa-phone', 'pa-stage', 'pa-umschalter', 'pa-geraetwahl', 'pa-tabs', 'pa-app', 'pa-modbar', '>Handy<', '>Tablet<']) expect(html).not.toContain(alt);
    }
    const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
    expect(css).not.toMatch(/\.pa-|\.pa /);
  });

  it('der Kompatibilitäts-Check hat genau einen Einbaupunkt und zeigt die Texte für Installateure', async () => {
    const { KompatibilitaetScreen } = await import('../components/partner/KompatibilitaetScreen');
    const html = renderToString(<KompatibilitaetScreen />);
    expect(html).toContain('id="cfg"');
    // Installateur-Variante des Konfigurators: sechs Schritte ohne Tarif, Installateur-Sprache
    expect(html).toContain('Schritt 1 von 6');
    expect(html).toContain('Wo steht das Haus deines Kunden?');
    expect(html).not.toContain('<b>Tarif</b>');
    const css = readFileSync(new URL('../components/partner/kompatibilitaet.css', import.meta.url), 'utf8');
    expect(css).not.toContain('@container');
    expect(css).not.toContain('container-type');
  });
});

describe('Installateur-Portal: Moderation', () => {
  const html = renderToString(<PartnerPage />);

  it('steht eingeklappt am Seitenende und zeigt Testfrage und alle Ansichten', () => {
    expect(html).toMatch(/<details class="pa-wrap pa-mod"><summary>Moderation/);
    expect(html).not.toMatch(/<details class="pa-wrap pa-mod" open/);
    expect(html.indexOf('pa-mod')).toBeGreaterThan(html.indexOf(ZUGANG.titel));
    expect(html).toContain(SCREENS[0].testfrage);
    for (const s of SCREENS) expect(html).toContain(s.name);
    expect(html).toContain('Prototyp zurücksetzen');
  });

  it('jede Ansicht hat genau eine Testfrage', () => {
    expect(SCREENS.map((s) => s.id)).toEqual([...SCREEN_IDS]);
    expect(SCREENS.every((s) => s.testfrage.endsWith('?'))).toBe(true);
  });

  it('nennt keine Vergütung je Kunde und keine Garantie über TMH', () => {
    expect(html).not.toMatch(/je aktive[mn] Kunde/i);
    expect(html).not.toMatch(/Garantie/i);
  });
});

describe('Installateur-Portal: Begriffe und Einstiege', () => {
  it('Landingpage und Leitfaden verlinken auf Portal, Anmeldung und Check', () => {
    expect(PARTNER_WERDEN_HREF).toBe('/partner/#anmeldung');
    expect(PORTAL_HREF).toBe('/partner/');
    expect(HERO.portal).toBe('Zum Installateur-Portal');
    expect(PORTAL.kicker).toBe('Installateur-Portal');
    expect(KOMPATIBILITAET.partner.href).toBe('/partner/#anmeldung');
    expect(KOMPATIBILITAET.partner.hinweis).toContain('nach der Anmeldung im Partnerbereich');
    const station = STRECKEN.installateur.stationen.find((s) => s.id === 'kompatibilitaet');
    expect(station?.link).toBe('/partner/#kompatibilitaet');
    expect(station?.aufgabe).toContain('meldet sich erst an');
    expect(STRECKEN.installateur.stationen.find((s) => s.id === 'partner-app')?.titel).toBe('Installateur-Portal');
    expect(EINSTIEGE.installateur.links.find((l) => l.href === '/partner/')?.label).toBe('Installateur-Portal');
  });

  it('der Begriff „Partner-App“ kommt in App, Komponenten, Inhalten und Logik nicht mehr vor (außer in der Changelog-Historie)', () => {
    const wurzel = new URL('..', import.meta.url).pathname;
    const dateien = (ordner: string): string[] => readdirSync(ordner).flatMap((name) => {
      const pfad = join(ordner, name);
      return statSync(pfad).isDirectory() ? dateien(pfad) : /\.(tsx?|css|json)$/.test(name) ? [pfad] : [];
    });
    const treffer = ['app', 'components', 'content', 'lib'].flatMap((o) => dateien(join(wurzel, o)))
      .filter((pfad) => !pfad.endsWith(join('content', 'changelog.ts')))
      .filter((pfad) => /Partner-App|PartnerApp|Installer-Portal/.test(readFileSync(pfad, 'utf8')));
    expect(treffer).toEqual([]);
  });
});

describe('Installateur-Portal: Regeln', () => {
  const alle = VIDEOS.map((v) => v.id);

  it('Leads erst nach allen Erklärvideos', () => {
    expect(videoStand([], alle)).toEqual({ gesehen: 0, gesamt: 3, prozent: 0, freigeschaltet: false });
    expect(videoStand(['bidi', 'gibt-es-nicht'], alle).gesehen).toBe(1);
    expect(videoStand(alle, alle)).toMatchObject({ prozent: 100, freigeschaltet: true });
  });

  it('Erklärvideos dauern zusammen höchstens 10 Minuten', () => {
    expect(VIDEOS.reduce((s, v) => s + v.minuten, 0)).toBeLessThanOrEqual(10);
    expect(VIDEOS.every((v) => v.minuten >= 2 && v.minuten <= 3)).toBe(true);
  });
});

describe('Installateur-Portal: Einwände und Hilfe', () => {
  it('Einwände zeigen freigegebene Einwand-Fragen aus der Wissensbasis, keine Entwürfe', async () => {
    const { Einwaende } = await import('../components/partner/Einwaende');
    const html = renderToString(<Einwaende />);
    const einwaende = fuerKanal(START_EINTRAEGE, 'einwand');
    expect(einwaende.length).toBeGreaterThanOrEqual(4);
    for (const e of einwaende) {
      expect(html).toContain(e.frage.replace(/'/g, '&#x27;'));
      expect(e.hinweis_installateur.split(/(?<=[.!?])\s+/).length).toBeLessThanOrEqual(3);
    }
    const entwurf = START_EINTRAEGE.find((e) => e.status === 'entwurf' && e.kanaele.includes('einwand'));
    expect(entwurf).toBeDefined();
    expect(html).not.toContain(entwurf!.frage);
    expect(html).toContain('Aus der eyond Wissensbasis, gepflegt vom Support. Stand: 3.12.2026');
  });

  it('„Hilfe jetzt“ nennt Coach, Anruf, Sprachnachricht und Chat', async () => {
    const { HilfeJetzt } = await import('../components/partner/HilfeJetzt');
    const html = renderToString(<HilfeJetzt melde={() => {}} />);
    for (const t of ['Hilfe jetzt', 'Sabine Lorenz', 'tel:+49800000000', 'Sprachnachricht', 'Chat', 'Mo–Fr 7–18 Uhr']) expect(html).toContain(t);
  });
});

describe('Installateur-Portal: Kundentermin (Feedback 03.12.: Zeitraffer hinter die Anmeldung)', () => {
  it('nach der Anmeldung zeigt „Kundentermin“ den Bidi-Zeitraffer mit Kunden-Link', () => {
    expect(NUR_ANGEMELDET).toContain('kundentermin');
    expect(bereichVon('kundentermin')?.titel).toBe('Kundentermin');
    const html = ohneModeration(portal('kundentermin'));
    expect(html).toContain('Ein Tag mit Bidi</h1>');
    expect(html).toContain('Schritt für Schritt');
    expect(html).toContain('Für den Kunden mitgeben');
    expect(html).toMatch(/aria-current="page"[^>]*>Zeitraffer</);
  });

  it('ohne Anmeldung kein Zeitraffer, nur die Anmeldung', () => {
    const html = ohneModeration(portal('kundentermin', false));
    expect(html).not.toContain('Ein Tag mit Bidi</h1>');
    expect(html).not.toContain('Schritt für Schritt');
    expect(html).not.toContain('Für den Kunden mitgeben');
  });
});

describe('Installateur-Portal: Plus-Knopf', () => {
  it('zeigt angemeldet einen runden Plus-Knopf „Kunden einbringen“', () => {
    const html = portal('uebersicht');
    expect(html).toContain('class="pa-neu"');
    expect(html).toContain('<span>Kunden einbringen</span>');
  });
});
