// Feedback-Widget für die statischen Landingpages und Mails unter public/eyondhome-*.
//   node scripts/feedback-widget.mjs build    baut public/_feedback/widget.js + widget.css (läuft vor next build)
//   node scripts/feedback-widget.mjs einbauen hängt das Widget in alle HTML-Dateien der Landingpage-Ordner
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const webDir = resolve(import.meta.dirname, '..');
export const LANDINGPAGE_ORDNER = ['eyondhome-waerme'];
export const WIDGET_TAGS = '<link rel="stylesheet" href="/_feedback/widget.css"><script src="/_feedback/widget.js" defer></script>';

/** Hängt das Widget vor </body> ein. Unverändert, wenn es schon drin ist oder kein </body> existiert. */
export function mitFeedback(html) {
  if (html.includes('/_feedback/widget.js')) return html;
  const i = html.lastIndexOf('</body>');
  return i < 0 ? html : `${html.slice(0, i)}${WIDGET_TAGS}\n${html.slice(i)}`;
}

function htmlDateien(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? htmlDateien(p) : n.endsWith('.html') ? [p] : [];
  });
}

export function einbauen(publicDir = join(webDir, 'public')) {
  let n = 0;
  for (const ordner of LANDINGPAGE_ORDNER) {
    for (const datei of htmlDateien(join(publicDir, ordner))) {
      const alt = readFileSync(datei, 'utf8');
      const neu = mitFeedback(alt);
      if (neu !== alt) { writeFileSync(datei, neu); n += 1; }
    }
  }
  return n;
}

async function build() {
  const { build: esbuild } = await import('esbuild');
  await esbuild({
    entryPoints: [join(webDir, 'components/feedback/widget.tsx')],
    bundle: true, minify: true, format: 'iife', target: 'es2020', jsx: 'automatic',
    outfile: join(webDir, 'public/_feedback/widget.js'),
    define: { 'process.env.NODE_ENV': '"production"', 'process.env.NEXT_PUBLIC_API_BASE': '""' },
    logLevel: 'warning',
  });
  console.log('feedback-widget: public/_feedback/widget.js + widget.css gebaut');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2];
  if (cmd === 'build') await build();
  else if (cmd === 'einbauen') console.log(`feedback-widget: in ${einbauen()} Dateien eingebaut`);
  else { console.error('Aufruf: node scripts/feedback-widget.mjs build|einbauen'); process.exit(1); }
}
