import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '../app/page';
import ServicePage from '../app/service/page';
import Wissensbasis from '../components/service/Wissensbasis';
import WissensEditor from '../components/service/WissensEditor';
import WissensVorschau from '../components/service/WissensVorschau';
import { START_EINTRAEGE, pruefe, type Wissenseintrag } from '../lib/wissensbasis';
import {
  alsEintrag, ausEintrag, ersetze, geaendertText, gespeichertText, journeyLink, kanalUmschalten, KANAL_ORT, konfliktText, zaehler,
} from '../lib/wissenseditor';

const eintrag: Wissenseintrag = {
  id: 'x', thema: 'Thema', frage: 'Frage?', antwort_kunde: 'Antwort', hinweis_installateur: 'Hinweis', kanaele: ['faq', 'briefing'],
  status: 'freigegeben', version: 3, geaendert_am: '2026-12-03T08:00:00+00:00', geaendert_von: 'Service & Operations',
};

describe('Wissensbasis-Editor: Logik', () => {
  it('ausEintrag übernimmt die Felder und setzt den eigenen Namen', () => {
    const f = ausEintrag(eintrag, 'Anna');
    expect(f).toEqual({ thema: 'Thema', frage: 'Frage?', antwort_kunde: 'Antwort', hinweis_installateur: 'Hinweis', kanaele: ['faq', 'briefing'], status: 'freigegeben', geaendert_von: 'Anna' });
    f.kanaele.push('assistent');
    expect(eintrag.kanaele).toEqual(['faq', 'briefing']);
  });

  it('alsEintrag trimmt, behält id und version für die Versionsprüfung', () => {
    const e = alsEintrag(eintrag, { ...ausEintrag(eintrag, '  Anna '), thema: ' Neu ', status: 'entwurf' });
    expect(e).toMatchObject({ id: 'x', version: 3, thema: 'Neu', status: 'entwurf', geaendert_von: 'Anna' });
    expect(pruefe(e)).toBeNull();
  });

  it('zaehler zählt getrimmt und meldet Überlänge', () => {
    expect(zaehler(' abc ', 60)).toEqual({ text: '3/60', zuLang: false });
    expect(zaehler('a'.repeat(60), 60).zuLang).toBe(false);
    expect(zaehler('a'.repeat(61), 60)).toEqual({ text: '61/60', zuLang: true });
  });

  it('kanalUmschalten fügt hinzu oder entfernt, Reihenfolge wie KANAELE', () => {
    expect(kanalUmschalten(['briefing'], 'faq')).toEqual(['faq', 'briefing']);
    expect(kanalUmschalten(['faq', 'briefing'], 'faq')).toEqual(['briefing']);
  });

  it('ersetze tauscht nur den Eintrag mit gleicher id', () => {
    const neu = { ...START_EINTRAEGE[1], version: 9 };
    const liste = ersetze(START_EINTRAEGE, neu);
    expect(liste[1]).toBe(neu);
    expect(liste.map((e) => e.id)).toEqual(START_EINTRAEGE.map((e) => e.id));
  });

  it('Texte für Speichern, Konflikt und Änderungsdatum', () => {
    expect(gespeichertText('freigegeben')).toBe('Gespeichert. Ab jetzt sehen es Kund:innen und Installateure.');
    expect(gespeichertText('entwurf')).toContain('als Entwurf, noch nicht sichtbar');
    expect(konfliktText({ ...eintrag, geaendert_von: 'Ben' })).toContain('Inzwischen hat Ben gespeichert');
    expect(geaendertText(eintrag)).toBe('zuletzt geändert von Service & Operations am 3. Dezember 2026 um 09:00 Uhr');
    expect(geaendertText({ ...eintrag, geaendert_am: 'kaputt' })).toBe('zuletzt geändert von Service & Operations');
  });

  it('Orte je Kanal und Journey-Link', () => {
    expect(KANAL_ORT.faq.href).toBe('/eyond-home/#fragen');
    expect(KANAL_ORT.assistent.href).toBe('/eyond-home/');
    expect(JSON.stringify(KANAL_ORT)).not.toMatch(/bestell/i);
    expect(KANAL_ORT.einwand.href).toBe('/partner/#einwaende');
    expect(KANAL_ORT.briefing.href).toBeUndefined();
    expect(journeyLink('smart-meter')).toBe('/service/journey/?id=smart-meter');
  });
});

describe('Wissensbasis-Editor: Render', () => {
  it('Liste zeigt den Startbestand mit Status und Kanälen, ohne Fetch beim Server-Render', () => {
    const html = renderToString(<Wissensbasis />);
    expect((html.match(/class="wb-eintrag"/g) ?? []).length).toBe(START_EINTRAEGE.length);
    expect(html).toContain('Smart Meter über Metrify');
    expect(html).toContain('ui-badge--erfolg');
    expect(html).toContain('ui-badge--hinweis');
    expect(html).toContain('FAQ für Kund:innen');
    expect(html).toContain('zuletzt geändert von');
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('nicht erreichbar');
  });

  it('Editor hat Felder mit Zähler, Kanäle mit aria-pressed, Status und Name', () => {
    const html = renderToString(<WissensEditor eintrag={eintrag} name="Anna" speichernMoeglich onName={() => {}} onGespeichert={() => {}} onAktuell={() => {}} />);
    expect(html).toContain('5/60');
    expect(html).toContain('7/600');
    expect((html.match(/aria-pressed="true"/g) ?? []).length).toBe(2);
    expect(html).toMatch(/aria-checked="true"[^>]*>Freigegeben</);
    expect(html).toContain('value="Anna"');
    expect(html).toContain('So sehen es Kund:innen');
    expect(html).not.toMatch(/<button[^>]*type="submit"[^>]*disabled/);
  });

  it('Speichern ist gesperrt, wenn die API nicht erreichbar ist', () => {
    const html = renderToString(<WissensEditor eintrag={eintrag} name="" speichernMoeglich={false} onName={() => {}} onGespeichert={() => {}} onAktuell={() => {}} />);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled/);
  });

  it('Vorschau markiert Entwürfe', () => {
    const html = renderToString(<WissensVorschau formular={{ ...ausEintrag(eintrag, ''), status: 'entwurf' }} />);
    expect(html).toContain('Entwurf: Nur hier sichtbar');
    expect(html).toContain('Antwort');
    expect(html).toContain('Hinweis');
  });
});

describe('Seite /service/', () => {
  it('enthält Vision und Wissensbasis', () => {
    const html = renderToString(<ServicePage />);
    expect(html).toContain('Support von morgen');
    expect(html).toContain('Die Wissensbasis – live');
    expect(html).toContain('Smart Meter');
    expect(html).toContain('Mensch immer erreichbar');
  });

  it('Test-Hub verlinkt /service/', () => {
    expect(renderToString(<Home />)).toContain('/service/');
  });
});
