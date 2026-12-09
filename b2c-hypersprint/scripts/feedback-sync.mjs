#!/usr/bin/env node
// Feedback-Board <-> lokaler Plan-Ordner.
//   node scripts/feedback-sync.mjs pull [spalte]   zieht eine Spalte (Standard prio, z. B. new = „Angelegt“) nach .claude/plans/feedback/ (Reihenfolge = Board)
//   node scripts/feedback-sync.mjs status <id> <new|prio|progress|done|rejected>
// Zugang: FEEDBACK_BASE_URL (z. B. https://dxxxx.cloudfront.net, lokal http://localhost:8000),
// WEB_PASSWORD (+ optional WEB_USERNAME, Standard "tmhe"). Beides aus der Umgebung oder aus der ungetrackten Datei .env.feedback.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const outDir = join(root, '.claude/plans/feedback');
const STATUSES = ['new', 'prio', 'progress', 'done', 'rejected'];

function loadEnvFile() {
  const file = join(root, '.env.feedback');
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

function config() {
  loadEnvFile();
  const base = process.env.FEEDBACK_BASE_URL?.replace(/\/$/, '');
  if (!base) fail('FEEDBACK_BASE_URL fehlt (Umgebung oder .env.feedback).');
  const headers = {};
  if (process.env.WEB_PASSWORD) {
    headers.authorization = 'Basic ' + Buffer.from(`${process.env.WEB_USERNAME ?? 'tmhe'}:${process.env.WEB_PASSWORD}`).toString('base64');
  }
  return { base, headers };
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

async function call(cfg, path, init = {}) {
  const res = await fetch(cfg.base + path, { ...init, headers: { ...cfg.headers, ...init.headers } });
  if (!res.ok) fail(`${init.method ?? 'GET'} ${path}: HTTP ${res.status}`);
  return res;
}

export function renderMarkdown(item, rank) {
  return `---
id: ${item.id}
rang: ${rank}
seite: ${item.page}
von: ${item.name}
angelegt: ${item.created_at}
status: ${item.status}
---

# Feedback ${rank}: ${item.page}

${item.comment}

Screenshot (mit roter Markierung): ${item.id}.jpg
`;
}

async function pull(spalte = 'prio') {
  if (!STATUSES.includes(spalte)) fail(`Aufruf: pull [${STATUSES.join('|')}]`);
  const cfg = config();
  const { items } = await (await call(cfg, '/api/feedback')).json();
  const prio = items.filter((i) => i.status === spalte).sort((a, b) => a.position - b.position);
  mkdirSync(outDir, { recursive: true });
  // Karten, die nicht mehr in Prio liegen, lokal entfernen, damit der Ordner dem Board entspricht.
  // Dazu zählen auch Pläne (<id>.plan.md), solange die Karte in Prio liegt.
  const ids = prio.map((i) => i.id);
  for (const f of readdirSync(outDir)) if (!ids.some((id) => f.startsWith(`${id}.`))) rmSync(join(outDir, f));
  for (const [n, item] of prio.entries()) {
    writeFileSync(join(outDir, `${item.id}.md`), renderMarkdown(item, n + 1));
    const img = Buffer.from(await (await call(cfg, `/api/feedback/${item.id}/screenshot`)).arrayBuffer());
    writeFileSync(join(outDir, `${item.id}.jpg`), img);
  }
  console.log(prio.length ? prio.map((i, n) => `${n + 1}. ${i.id} ${i.page}: ${i.comment.split('\n')[0]}`).join('\n') : `Keine Karten in Spalte ${spalte}.`);
}

async function status(id, next) {
  if (!id || !STATUSES.includes(next)) fail(`Aufruf: status <id> <${STATUSES.join('|')}>`);
  const cfg = config();
  await call(cfg, `/api/feedback/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ status: next }),
  });
  console.log(`${id} -> ${next}`);
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'pull') await pull(...args);
else if (cmd === 'status') await status(...args);
else if (cmd) fail('Unbekannter Befehl. Erlaubt: pull, status');
