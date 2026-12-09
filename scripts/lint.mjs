#!/usr/bin/env node
// Prüft Frontmatter, Pflichtfelder je Typ, Status-Werte, Capability-IDs und Wikilinks. Ohne Abhängigkeiten.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SKIP = new Set(['.git', '.obsidian', '.opencode', 'node_modules', '_templates', 'team-kit', 'quick-landing', 'node_modules', '50-artifacts']);
const NO_FM = new Set(['AGENTS.md', 'README.md', 'KOMMUNIKATION.md', 'ARBEITSWEISE.md', 'CLAUDE.md', 'index.md']);
const CAPS = ['business-steering', 'challenge-board', 'orchestration', 'offering-studio', 'customer-journey', 'installer-journey', 'creative-studio', 'asset-factory', 'validation-lab', 'service-operations', 'agentic-enablement', 'tech-foundation'];
const LIEFERUNG = ['entwurf', 'uebergeben', 'angenommen', 'zurueck', 'ersetzt'];
const TYPES = {
  rahmen:       { req: ['id', 'owner', 'status', 'from', 'to'], status: LIEFERUNG },
  spec:         { req: ['id', 'kind', 'owner', 'status', 'from', 'to'], status: LIEFERUNG, kind: ['angebotssteckbrief', 'uebergaben', 'journey', 'touchpoint', 'umsetzungspaket', 'preislogik', 'systeme'] },
  build:        { req: ['id', 'owner', 'status', 'from', 'to'], status: LIEFERUNG },
  check:        { req: ['id', 'kind', 'owner', 'status', 'from', 'to'], status: LIEFERUNG, kind: ['umsetzbarkeit', 'betreibbarkeit'] },
  report:       { req: ['id', 'kind', 'owner', 'status', 'from', 'to'], status: LIEFERUNG, kind: ['insight', 'challenge', 'agent-setup'] },
  vorlage:      { req: ['id', 'owner', 'status', 'gate', 'decided-by'], status: ['entwurf', 'eingereicht', 'challenged', 'entschieden', 'vertagt'] },
  entscheidung: { req: ['id', 'status', 'gate', 'decided-by'], status: ['angenommen', 'abgelehnt', 'vertagt'] },
  frage:        { req: ['id', 'owner', 'status', 'to', 'gate'], status: ['offen', 'beantwortet', 'zur-vorlage'] },
  anfrage:      { req: ['id', 'kind', 'owner', 'status', 'to'], status: ['offen', 'zugesagt', 'abgelehnt'] },
  status:       { req: ['owner', 'updated'] },
  source:       { req: ['id', 'owner', 'origin'] },
  wiki:         { req: ['id', 'kind', 'owner'], kind: ['source', 'entity', 'concept', 'workshop', 'synthesis', 'research'] },
  ledger:       { req: ['id', 'kind', 'owner', 'status', 'decisions'], status: ['entwurf', 'stabil'] },
  deliverable:  { req: ['id', 'owner', 'status'], status: ['offen', 'v1', 'final'] },
  capability:   { req: ['id', 'name', 'lead'] },
  recipe:       { req: ['inputs', 'output'] },
  artifact:     { req: ['recipe', 'base_commit', 'generated_at'] },
};

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else files.push(p);
  }
})(ROOT);

const names = new Set(files.map(f => path.basename(f).replace(/\.md$/, '')));
const errors = [];
const err = (f, m) => errors.push(`${path.relative(ROOT, f)}: ${m}`);

function parseFm(txt) {
  const m = txt.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*?)\s*(#.*)?$/);
    if (!kv) continue;
    let v = kv[2];
    if (v.startsWith('[')) v = v.replace(/^\[|\]$/g, '').split(',').map(s => s.trim().replace(/^"|"$/g, '')).filter(Boolean);
    else v = v.replace(/^"|"$/g, '');
    fm[kv[1]] = v;
  }
  return fm;
}
const list = v => (Array.isArray(v) ? v : v ? [v] : []);
const isEmpty = v => (Array.isArray(v) ? false : v === undefined || v === '');

for (const f of files.filter(f => f.endsWith('.md'))) {
  const base = path.basename(f);
  const txt = fs.readFileSync(f, 'utf8');
  const prose = txt.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  if (!f.includes(`${path.sep}00-inbox${path.sep}`)) // Rohmaterial bleibt unverändert, seine Links werden nicht geprüft
  for (const [, target] of prose.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)) {
    const t = target.trim();
    if (t.includes('…') || t.includes('<')) continue; // Platzhalter
    if (!names.has(t)) err(f, `toter Link [[${t}]]`);
  }
  if (NO_FM.has(base)) continue;
  const fm = parseFm(txt);
  if (!fm) { err(f, 'kein Frontmatter'); continue; }
  const spec = TYPES[fm.type];
  if (!spec) { err(f, `unbekannter type "${fm.type}"`); continue; }
  for (const k of spec.req) if (isEmpty(fm[k])) err(f, `Pflichtfeld "${k}" fehlt`);
  if (spec.status && fm.status && !spec.status.includes(fm.status)) err(f, `status "${fm.status}" nicht erlaubt (${spec.status.join('|')})`);
  if (spec.kind && fm.kind && !spec.kind.includes(fm.kind)) err(f, `kind "${fm.kind}" nicht erlaubt`);
  if (fm.id && fm.type !== 'status' && fm.id !== base.replace(/\.md$/, '') && !['capability'].includes(fm.type)) err(f, `id "${fm.id}" ≠ Dateiname`);
  for (const k of ['owner', 'from', 'to', 'decided-by', 'helpers', 'co-owner'])
    for (const v of list(fm[k])) if (v && !CAPS.includes(v)) err(f, `${k}: unbekannte Capability "${v}"`);
  if (f.includes(`${path.sep}30-ledger${path.sep}`) && fm.type !== 'ledger') err(f, 'im Ledger sind nur type: ledger erlaubt');
}

if (errors.length) { console.log(errors.join('\n')); console.log(`\n✗ ${errors.length} Befund(e)`); process.exit(1); }
console.log(`✓ ${files.length} Dateien geprüft, alles in Ordnung`);
