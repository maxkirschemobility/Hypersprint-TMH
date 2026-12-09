import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ZeitrafferPage from '../app/zeitraffer/page';
import Schritte from '../components/zeitraffer/Schritte';
import ZeitrafferAnsicht from '../components/zeitraffer/ZeitrafferAnsicht';
import ZeitrafferModi from '../components/zeitraffer/ZeitrafferModi';
import { START, momente, simuliere, type AnlageWerte, type Einstellungen } from '../lib/zeitraffer';

const ANLAGE: AnlageWerte = { pvKwp: 12, speicherKwh: 10, hausKwhJahr: 5000, autoKwhJahr: 3000, bidi: true };

describe('Zeitraffer-Modi', () => {
  it('Simulation: Umschalter, Bühne, Abspielen, Zeitleiste und Seitenkarten', () => {
    const html = renderToString(<ZeitrafferModi />);
    expect(html).toContain('Simulation');
    expect(html).toContain('Schritt für Schritt');
    expect(html).toContain('ui-segmente--leiste');
    expect(html).toContain('/img/baukasten.jpg');
    expect(html).toContain('Tag abspielen');
    expect(html).toContain('Strompreis und Laden über den Tag');
    expect(html).toContain('Selbst versorgt');
    expect(html).toContain('Mindest-Akku');
  });

  it('beim Start passen die Posten zum Zähler (beide 0,00 €, keine Tageswerte)', () => {
    const html = renderToString(<ZeitrafferModi />).replaceAll('<!-- -->', '').replaceAll(' ', ' ');
    const anteile = html.slice(html.indexOf('zr-anteile'), html.indexOf('</ul>', html.indexOf('zr-anteile')));
    expect(html).toContain('<b class="zr-zaehler">0,00 €</b>');
    expect(anteile.match(/<b>[^<]*<\/b>/g)).toEqual(['<b>0,00 €</b>', '<b>0,00 €</b>']);
  });

  it('kompakt: ohne Regler und Seitenkarten, mit Anlage und Speicher auf der Bühne', () => {
    const html = renderToString(<ZeitrafferModi kompakt anlage={ANLAGE} einstellungen={{ saison: 'sommer', abfahrt: 8 }} />);
    expect(html).toContain('Tag abspielen');
    expect(html).toContain('Speicher');
    expect(html).toContain('Gespart bis');
    expect(html).not.toContain('Mindest-Akku, den das Haus nie anrührt');
    expect(html).not.toContain('zr-seite');
    expect(html).not.toContain('Für den Kunden mitgeben');
  });

  it('Schritt für Schritt: Bühne auf dem Moment, Titel, Text, Zurück/Weiter und Fortschrittspunkte', () => {
    const e: Einstellungen = { ...START, anlage: ANLAGE };
    const tag = simuliere(e);
    const liste = momente(tag, e);
    const html = renderToString(<Schritte tag={tag} e={e} momente={liste} index={2} setIndex={() => {}} />).replace(/<!-- -->/g, '');
    expect(html).toContain('/img/baukasten.jpg');
    expect(html).toContain(`Schritt 3 von ${liste.length}`);
    expect(html).toContain(liste[2].titel);
    expect(html).toContain('Zurück');
    expect(html).toContain('Weiter');
    expect(html.match(/class="zm-punkt"/g)).toHaveLength(liste.length);
    expect(html).toContain('aria-current="step"');
  });

  it('Schritt für Schritt: am Anfang kein Zurück, am Ende kein Weiter', () => {
    const tag = simuliere(START);
    const liste = momente(tag, START);
    const erst = renderToString(<Schritte tag={tag} e={START} momente={liste} index={0} setIndex={() => {}} />);
    expect(erst).toMatch(/<button[^>]*disabled=""[^>]*>Zurück/);
    const ende = renderToString(<Schritte tag={tag} e={START} momente={liste} index={99} setIndex={() => {}} />);
    expect(ende).toMatch(/<button[^>]*disabled=""[^>]*>Weiter/);
    expect(ende).toContain('Fazit');
  });

  it('/zeitraffer/ bietet den Umschalter und weiterhin den Kunden-Link', () => {
    const html = renderToString(<ZeitrafferPage />);
    expect(html).toContain('Schritt für Schritt');
    expect(html).toContain('Für den Kunden mitgeben');
  });

  it('Kundenansicht: Umschalter, Kennzahlen und Weg zum Angebot, ohne Kunden-Link-Knopf', () => {
    const html = renderToString(<ZeitrafferAnsicht kunde start={START} />);
    expect(html).toContain('Schritt für Schritt');
    expect(html).toContain('An diesem Tag sparst du');
    expect(html).toContain('Angebot für mein Haus anfragen');
    expect(html).not.toContain('Für den Kunden mitgeben');
  });
});
