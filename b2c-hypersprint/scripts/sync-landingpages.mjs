#!/usr/bin/env node
// Landingpages aus quick-landing in apps/web/public/ holen (CloudFront liefert sie mit aus).
//   APP_URL=https://dxxxx.cloudfront.net node scripts/sync-landingpages.mjs
// Umgebung: APP_URL (Pflicht, ohne Slash am Ende), QL_DIR (Standard ../Hypersprint-TMH/quick-landing),
// ALLOW_LOCALHOST=1 erlaubt http://localhost / http://127.0.0.1 als APP_URL (nur für den lokalen Fallback, Ergebnis NICHT committen).
// TESTMODUS: Standard 1 (Test-Fassung ohne Entwurfshinweise). Nur TESTMODUS=0 erzeugt die Entwurfsfassung.
import { cpSync, existsSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { einbauen } from '../apps/web/scripts/feedback-widget.mjs';

const root = resolve(import.meta.dirname, '..');
const publicDir = join(root, 'apps/web/public');
// Die Partner-Landingpage (eyondhome-partner) ist entfallen: Installateure starten auf /eyond-home/installateur/.
const FOLDERS = ['_design-system', 'eyondhome-waerme'];

function fail(msg) {
  console.error(`sync-landingpages: ${msg}`);
  process.exit(1);
}

function countFiles(dir) {
  return readdirSync(dir).reduce((sum, name) => {
    const p = join(dir, name);
    return sum + (statSync(p).isDirectory() ? countFiles(p) : 1);
  }, 0);
}

const appUrl = process.env.APP_URL?.replace(/\/+$/, '');
if (!appUrl) fail('APP_URL fehlt (z. B. https://dxxxx.cloudfront.net).');
const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)/.test(appUrl);
if (isLocal && process.env.ALLOW_LOCALHOST !== '1') fail('APP_URL darf nicht auf localhost zeigen (nur mit ALLOW_LOCALHOST=1).');
if (isLocal) console.warn('WARNUNG: APP_URL zeigt auf localhost. Diese public-Kopie NICHT committen (danach git checkout -- apps/web/public).');

const qlDir = resolve(root, process.env.QL_DIR ?? '../Hypersprint-TMH/quick-landing');
if (!existsSync(qlDir)) fail(`QL_DIR nicht gefunden: ${qlDir}`);

const testmodus = process.env.TESTMODUS ?? '1';
const env = { ...process.env, TESTMODUS: testmodus, APP_URL: appUrl, BESTELL_URL: `${appUrl}/eyond-home/` };
console.log(`sync-landingpages: TESTMODUS=${testmodus}${testmodus === '1' ? '' : ' (Entwurfsfassung, NICHT für den Testtag)'}`);
const run = (cmd) => execSync(cmd, { cwd: qlDir, env, stdio: 'inherit' });

run('pnpm generate:waerme');
run('pnpm build');

const sources = FOLDERS.map((folder) => ({ folder, src: join(qlDir, 'dist', folder), dest: join(publicDir, folder), tmp: join(publicDir, `.tmp-${folder}`) }));
for (const { folder, src } of sources) if (!existsSync(src)) fail(`dist/${folder} fehlt nach dem Build, public/ bleibt unverändert.`);

// Erst alles in temporäre Ordner kopieren, dann austauschen: ein Fehler lässt public/ nie halb zurück.
try {
  for (const { src, tmp } of sources) {
    rmSync(tmp, { recursive: true, force: true });
    cpSync(src, tmp, { recursive: true });
  }
} catch (err) {
  for (const { tmp } of sources) rmSync(tmp, { recursive: true, force: true });
  fail(`Kopieren fehlgeschlagen, public/ unverändert: ${err.message}`);
}
let total = 0;
for (const { dest, tmp } of sources) {
  rmSync(dest, { recursive: true, force: true });
  renameSync(tmp, dest);
  total += countFiles(dest);
}
console.log(`sync-landingpages: ${total} Dateien nach apps/web/public/ kopiert (${FOLDERS.join(', ')}).`);
// Die alten Segment-Landingpages (*-sm.html) sind Archiv: nichts verlinkt sie, und sie laden ungepinnt ui-sdk.dev.
// Nur Übersicht (index.html) und Newsletter-Mails (*-sm-mail.html) bleiben.
const waermeDir = join(publicDir, 'eyondhome-waerme');
const archiv = readdirSync(waermeDir).filter((n) => /-sm\.html$/.test(n));
for (const n of archiv) rmSync(join(waermeDir, n));
console.log(`sync-landingpages: ${archiv.length} alte Segment-Landingpages entfernt.`);
console.log(`sync-landingpages: Feedback-Button in ${einbauen(publicDir)} Seiten eingebaut.`);
