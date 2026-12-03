import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Der Pro Score ist raus aus der Kommunikation mit Installateuren (Feedback 20261203T150423-410468).
// Premium-Partner/-Status hängen am Score und fliegen mit raus (Feedback 20261203T151758-b2715d).
const PRO_SCORE = /pro[\s-]?score|score-punkte|premium[\s-]?(partner|status)|pa-premium/i;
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
    readFileSync(pfad, 'utf8').split('\n').flatMap((zeile, i) => (PRO_SCORE.test(zeile) ? [`${relative(WEB, pfad)}:${i + 1}`] : [])),
  );
}

describe('kein Pro Score in Texten für Installateure', () => {
  it('content, components und lib erwähnen keinen Pro Score (außer der Changelog-Historie)', () => {
    const pfade = ['content', 'components', 'lib'].flatMap((o) => dateien(join(WEB, o), /\.(tsx?|json|css)$/));
    expect(pfade.length).toBeGreaterThan(20);
    expect(fundstellen(pfade)).toEqual([]);
  });

  it('API-Prompts und die Wissens-Startbestände erwähnen keinen Pro Score', () => {
    const pfade = [...dateien(API_APP, /\.(py|json)$/)];
    expect(pfade).toContain(join(API_APP, 'wissen_start.json'));
    expect(fundstellen(pfade)).toEqual([]);
  });

  it('erkennt alle Schreibweisen', () => {
    for (const t of ['Pro Score', 'Pro-Score-Punkte', 'ProScore', 'pro score']) expect(PRO_SCORE.test(t)).toBe(true);
    expect(PRO_SCORE.test('Protokoll-Score')).toBe(false);
    for (const t of ['Ab Premium-Partner', 'Premium-Status', 'Premiumpartner', 'pa-premium']) expect(PRO_SCORE.test(t)).toBe(true);
    expect(PRO_SCORE.test('HEMS-Abo Premium')).toBe(false);
  });
});
