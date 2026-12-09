import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import InstallateurLandingpagePage from '../app/eyond-home/installateur/page';
import PartnerPortal from '../components/partner/PartnerPortal';
import ZeitrafferModi from '../components/zeitraffer/ZeitrafferModi';
import { ERSTPROJEKT, VIDEOS } from '../content/partner/onboarding';
import { SCREEN_IDS } from '../lib/partner';

// Review Installateur-Portal: eine Aktion, ein Name; der Energiemanager heißt überall „eyond Energiemanager“.
const FALSCHE_NAMEN = /eyond Home HEMS|eyond HEMS|Energy Manager|Home Energy Manager|Projektcheck|Neuen Kunden anlegen|Kunde einbringen/;

const text = (html: string) => html.replaceAll('<!-- -->', '').replace(/<[^>]+>/g, ' ');
const quellen = (ordner: string) => readdirSync(join(__dirname, '..', ordner)).filter((d) => /\.tsx?$/.test(d))
  .map((d) => ({ datei: `${ordner}/${d}`, inhalt: readFileSync(join(__dirname, '..', ordner, d), 'utf8') }));

describe('Installateur-Portal: einheitliche Begriffe', () => {
  it('jede Portal-Ansicht nutzt nur „Kunden einbringen“ und „eyond Energiemanager“', () => {
    // inklusive „Einwände“: die Antworten kommen aus der Wissensbasis (Startbestand apps/api/app/wissen_start.json).
    expect(SCREEN_IDS).toContain('einwaende');
    for (const screen of SCREEN_IDS) {
      const html = text(renderToString(<PartnerPortal start={{ angemeldet: true, screen }} />));
      expect(html, screen).not.toMatch(FALSCHE_NAMEN);
    }
  });

  it('Portal-Inhalte und Zeitraffer im Quelltext ohne alte Namen', () => {
    for (const { datei, inhalt } of [...quellen('content/partner'), ...quellen('components/partner'), ...quellen('components/zeitraffer')]) {
      expect(inhalt, datei).not.toMatch(FALSCHE_NAMEN);
    }
  });

  it('Video-Titel und Erstprojekt nennen den eyond Energiemanager', () => {
    expect(VIDEOS.find((v) => v.id === 'hems')?.titel).toBe('eyond Energiemanager in Betrieb nehmen');
    expect(ERSTPROJEKT.daten.find(([k]) => k === 'Geplant')?.[1]).toBe('ChargeLine BiDi, eyond Energiemanager');
  });

  it('der Check vor Ort ist vom Kompatibilitäts-Check abgegrenzt', () => {
    const vorOrt = ERSTPROJEKT.ablauf[0];
    expect(vorOrt.titel).toBe('Installationscheck vor Ort');
    expect(vorOrt.text).toContain('Kompatibilitäts-Check');
  });

  it('der Zeitraffer nennt den eyond Energiemanager', () => {
    const html = text(renderToString(<ZeitrafferModi />));
    expect(html).toContain('eyond Energiemanager');
    expect(html).not.toContain('Energy Manager');
  });

  it('die Installateur-Landingpage nennt den eyond Energiemanager statt HEMS', () => {
    const html = text(renderToString(<InstallateurLandingpagePage />));
    expect(html).toContain('eyond Energiemanager');
    expect(html).not.toMatch(/\bHEMS\b/);
  });
});
