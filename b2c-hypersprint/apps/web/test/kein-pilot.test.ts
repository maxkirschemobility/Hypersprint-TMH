import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Es gibt kein Pilot-Programm (Feedback 20261203T132015-96c24d). Gerätenamen wie „Wattpilot“,
// „Ohmpilot“ oder „Copilot“ sind erlaubt, daher nur „Pilot“ am Wortanfang.
const PILOT = /(?<![a-zäöüß])pilot/i;
const WEB = fileURLToPath(new URL('..', import.meta.url));
const API_APP = fileURLToPath(new URL('../../api/app', import.meta.url));
const AUSGENOMMEN = new Set([join(WEB, 'content', 'changelog.ts')]);

function dateien(ordner: string, endungen: RegExp): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) return dateien(pfad, endungen);
    return endungen.test(name) && !AUSGENOMMEN.has(pfad) ? [pfad] : [];
  });
}

function fundstellen(pfade: string[]): string[] {
  return pfade.flatMap((pfad) =>
    readFileSync(pfad, 'utf8').split('\n').flatMap((zeile, i) => (PILOT.test(zeile) ? [`${relative(WEB, pfad)}:${i + 1}`] : [])),
  );
}

describe('kein Pilot in Texten für Installateure', () => {
  it('content, components und lib erwähnen keinen Pilot (außer der Changelog-Historie)', () => {
    const pfade = ['content', 'components', 'lib'].flatMap((o) => dateien(join(WEB, o), /\.(tsx?|json|css)$/));
    expect(pfade.length).toBeGreaterThan(20);
    expect(fundstellen(pfade)).toEqual([]);
  });

  it('API-Prompts und die Wissens-Startbestände erwähnen keinen Pilot', () => {
    const pfade = [...dateien(API_APP, /\.(py|json)$/), join(WEB, 'content', 'wissen-start.json')];
    expect(pfade).toContain(join(API_APP, 'wissen_start.json'));
    expect(fundstellen(pfade)).toEqual([]);
  });

  it('Gerätenamen wie Wattpilot bleiben erlaubt', () => {
    expect(PILOT.test('Fronius Wattpilot Go')).toBe(false);
    expect(PILOT.test('Support-Copilot')).toBe(false);
    expect(PILOT.test('Leads im Pilot kostenlos')).toBe(true);
    expect(PILOT.test('Pilotpartner')).toBe(true);
  });
});
