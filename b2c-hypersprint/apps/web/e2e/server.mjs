// Kleiner Server für den statischen Export (apps/web/out/) in den E2E-Flows: Ordner → index.html, sonst 404.html.
// /api/* beantwortet er nicht; die Flows stubben die API per Route-Mock in Playwright.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const WURZEL = fileURLToPath(new URL('../out/', import.meta.url));
const PORT = Number(process.env.E2E_PORT ?? 3100);
const TYPEN = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4',
};

if (!existsSync(WURZEL)) {
  console.error('apps/web/out/ fehlt: erst `npm run build` (bzw. `npm run e2e`, das baut vorher).');
  process.exit(1);
}

createServer((req, res) => {
  const pfad = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  let datei = normalize(join(WURZEL, pfad));
  if (!datei.startsWith(WURZEL)) { res.writeHead(403).end(); return; }
  if (existsSync(datei) && statSync(datei).isDirectory()) datei = join(datei, 'index.html');
  const status = existsSync(datei) ? 200 : 404;
  if (status === 404) datei = join(WURZEL, '404.html');
  res.writeHead(status, { 'content-type': TYPEN[extname(datei)] ?? 'application/octet-stream' });
  createReadStream(datei).pipe(res);
}).listen(PORT, () => console.log(`E2E-Server: http://localhost:${PORT}`));
