import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const publicDir = resolve(import.meta.dirname, '../public');
const waermeDir = join(publicDir, 'eyondhome-waerme');
const APP_ROUTES = ['/eyond-home/', '/partner/', '/kompatibilitaet/', '/zeitraffer/'];

function landingFiles(): string[] {
  const waerme = existsSync(waermeDir) ? readdirSync(waermeDir).filter((f) => f.endsWith('.html')).map((f) => join(waermeDir, f)) : [];
  return waerme;
}

describe('Landingpages in public/', () => {
  it('eyondhome-waerme/index.html existiert und verlinkt die Mail-Seite', () => {
    expect(existsSync(join(waermeDir, 'index.html'))).toBe(true);
    expect(readFileSync(join(waermeDir, 'index.html'), 'utf8')).toContain('hot-mit-sm-mail.html');
  });

  it('Mail-CTAs führen auf die Landingpage mit Konfigurator mit Segment und Smart Meter', () => {
    for (const segment of ['hot', 'medium', 'cold']) {
      for (const sm of ['mit', 'ohne']) {
        const html = readFileSync(join(waermeDir, `${segment}-${sm}-sm-mail.html`), 'utf8');
        expect(html).toMatch(new RegExp(`href="https://[^"]+/eyond-home/\\?segment=${segment}&amp;sm=${sm}"`));
        expect(html).not.toContain(`href="${segment}-${sm}-sm.html"`);
      }
    }
  });

  it('7 Wärme-Seiten (Übersicht + 6 Mails) sind vorhanden, alte Segment-Landingpages und Partner-Seite sind entfernt', () => {
    expect(landingFiles()).toHaveLength(7);
    expect(existsSync(join(waermeDir, 'hot-mit-sm.html'))).toBe(false);
    expect(existsSync(join(publicDir, 'eyondhome-partner'))).toBe(false);
  });

  it('laden kein ungepinntes Skript von ui-sdk.dev und verlinken nicht auf /bestellung/', () => {
    for (const file of landingFiles()) {
      const html = readFileSync(file, 'utf8');
      expect(html, file).not.toContain('ui-sdk.dev');
      expect(html, file).not.toContain('/bestellung/');
    }
  });

  it('enthalten weder localhost noch Platzhalter-Impressum (Impressum nur Warnung)', () => {
    for (const file of landingFiles()) {
      const html = readFileSync(file, 'utf8');
      expect(html, file).not.toContain('localhost');
      if (html.includes('example.invalid/impressum')) console.warn(`Platzhalter-Impressum in ${file}`);
    }
  });

  it('enthalten keine Entwurfs- oder Platzhalter-Texte (Testmodus)', () => {
    for (const file of landingFiles()) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/Vorschau-Entwurf|Annahme|Platzhalter|Offering Studio/);
    }
  });

  it('App-Links beginnen mit der Prototyp-URL und enden auf eine bekannte Route', () => {
    const base = process.env.PROTOTYP_URL ?? 'https://';
    for (const file of landingFiles()) {
      const html = readFileSync(file, 'utf8');
      const hrefs = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
      const appHrefs = hrefs.filter((h) => APP_ROUTES.some((r) => new URL(h).pathname.startsWith(r)));
      for (const href of appHrefs) {
        expect(href.startsWith(base), `${file}: ${href}`).toBe(true);
        expect(APP_ROUTES.some((r) => new URL(href).pathname.endsWith(r)), `${file}: ${href}`).toBe(true);
      }
    }
  });
});

describe('Newsletter-Mails ohne Preise (Feedback 03.12.)', () => {
  it('keine der 6 Mails nennt Preise', async () => {
    const { readdirSync, readFileSync } = await import('node:fs');
    const { join } = await import('node:path');
    const dir = join(__dirname, '../public/eyondhome-waerme');
    const mails = readdirSync(dir).filter((f) => f.endsWith('-mail.html'));
    expect(mails).toHaveLength(6);
    for (const f of mails) expect(readFileSync(join(dir, f), 'utf8'), f).not.toMatch(/€|UVP/);
  });
});
