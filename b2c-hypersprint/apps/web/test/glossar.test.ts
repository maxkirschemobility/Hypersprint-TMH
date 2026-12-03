import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Verbindliche Begriffe: docs/glossar.md. Geprüft werden sichtbare Texte (Kommentarzeilen zählen nicht).
const WEB = fileURLToPath(new URL('..', import.meta.url));
const GLOSSAR = fileURLToPath(new URL('../../../docs/glossar.md', import.meta.url));
const AUSGENOMMEN = new Set([join(WEB, 'content', 'changelog.ts')]);

const OHNE_BINDESTRICH = /Kompatibilitätscheck/;
// „Frag den Energy Manager“ ist der Name des (abgeschalteten) Chats, „Energy Manager (KI)“ sein Kanal in der Wissensbasis.
const CHAT_NAME = /Frag den Energy Manager|Energy Manager \(KI\)/g;
const ENERGY_MANAGER = /Energy Manager/;

function dateien(ordner: string): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) return dateien(pfad);
    return /\.tsx?$/.test(name) && !AUSGENOMMEN.has(pfad) ? [pfad] : [];
  });
}

const istKommentar = (zeile: string) => /^\s*(\/\/|\/\*|\*|\{\/\*)/.test(zeile);

function fundstellen(muster: (zeile: string) => boolean): string[] {
  return ['components', 'content', 'lib'].flatMap((o) => dateien(join(WEB, o))).flatMap((pfad) =>
    readFileSync(pfad, 'utf8').split('\n').flatMap((zeile, i) =>
      !istKommentar(zeile) && muster(zeile) ? [`${relative(WEB, pfad)}:${i + 1}`] : []),
  );
}

describe('Glossar: Schreibweisen in components, content und lib', () => {
  it('„Kompatibilitäts-Check“ immer mit Bindestrich', () => {
    expect(fundstellen((z) => OHNE_BINDESTRICH.test(z))).toEqual([]);
  });

  it('„Energy Manager“ nur als Name des Chats, sonst „eyond Energiemanager“', () => {
    expect(fundstellen((z) => ENERGY_MANAGER.test(z.replace(CHAT_NAME, '')))).toEqual([]);
  });

  it('die Prüfung unterscheidet Chat-Name und Produktname', () => {
    expect(ENERGY_MANAGER.test('Frag den Energy Manager'.replace(CHAT_NAME, ''))).toBe(false);
    expect(ENERGY_MANAGER.test('eyond Home Energy Manager'.replace(CHAT_NAME, ''))).toBe(true);
    expect(istKommentar('  /** Kontext für den Energy Manager */')).toBe(true);
  });
});

describe('docs/glossar.md', () => {
  it('enthält die Kernbegriffe', () => {
    const text = readFileSync(GLOSSAR, 'utf8');
    for (const begriff of [
      'eyond Home', 'Home-Check', 'Kompatibilitäts-Check', 'Lead', 'Anfrage', 'eigener Kunde', 'Kunden einbringen',
      'Support-Anfrage', 'eyond Energiemanager', 'Frag den Energy Manager', 'ChargeLine BiDi', 'eyond Home Stromtarif',
      'Vehicle-to-Home Lösung', 'Inbetriebnahme', 'Installationscheck vor Ort', 'Partnershop', 'Technik-Coach',
      'Smart Meter', 'Metrify',
    ]) expect(text, begriff).toContain(begriff);
  });
});
