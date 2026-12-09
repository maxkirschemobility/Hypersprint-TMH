#!/usr/bin/env node
/**
 * Holt die öffentliche Solarmanager-Geräteliste und schreibt content/compat/devices.json + meta.json.
 *
 *   node scripts/import-compat.mjs                 # lädt die Live-Seite
 *   node scripts/import-compat.mjs seite.html      # liest eine gespeicherte Kopie der Seite
 *
 * Die Seite liefert die komplette Liste inline als `window.SMD_DATA` (JSON-String), es gibt keine
 * separate API. Wir lesen nur dieses JSON, es wird nichts ausgeführt.
 * Bedeutung der Felder: siehe content/compat/README.md.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const URL_LISTE = 'https://www.solarmanager.ch/produkt/unterstuetzte-geraete/';
const OUT = new URL('../content/compat/', import.meta.url);

const CATEGORY = {
  Inverter: 'wechselrichter', 'Smart Meter': 'smartmeter', Battery: 'speicher', 'Car Charging': 'wallbox',
  V2X: 'v2x', 'Car Charging System': 'ladesystem', Car: 'fahrzeug', Heatpump: 'waermepumpe',
  'Water Heater': 'warmwasser', 'Smart Plug': 'steckdose', 'Energy Measurement': 'energiemessung',
  Temperature: 'temperatur', 'Input Device': 'eingabe', 'External Platform': 'plattform',
  'External Display': 'anzeige', Appliances: 'haushaltsgeraet', Switches: 'schalter',
};
const GATEWAY = { Flux: 'flux', 'Connect 2': 'connect2' };

const text = (o) => (o && typeof o === 'object' ? (o.de || o.en || '') : '').trim();

export function extract(html) {
  const m = html.match(/window\.SMD_DATA = (".*?");\s*window\.SMD_LANG/s);
  if (!m) throw new Error('window.SMD_DATA nicht gefunden: Seitenaufbau hat sich geändert.');
  return JSON.parse(JSON.parse(m[1]));
}

export function mapDevice(x) {
  const category = CATEGORY[x.type];
  if (!category) throw new Error(`Unbekannter Typ "${x.type}" bei ${x.deviceKey}: CATEGORY ergänzen.`);
  const manufacturer = String(x.manufacturer ?? '').trim();
  let model = text(x.labels);
  // Das Label enthält meist schon den Hersteller ("SMA Tripower ..."): nicht doppelt anzeigen.
  if (manufacturer && model.toLowerCase().startsWith(manufacturer.toLowerCase() + ' ')) model = model.slice(manufacturer.length + 1).trim();
  const functions = [
    x.feedInManagement && 'Einspeisemanagement',
    x.loadManagement && 'Lastmanagement',
    x.subMeterAllowed && 'Sub-Meter',
    x.chargingPhaseSwitching && 'Phasenumschaltung',
    x.chargingOcpp && 'OCPP',
    x.batteryActiveControl?.length && 'Aktive Batteriesteuerung',
  ].filter(Boolean);
  const gateway = (x.supportedGateways ?? []).map((g) => GATEWAY[g]).filter(Boolean);
  const docUrl = x.docs?.kb || text(x.docs?.externalUrls) || undefined;
  const d = {
    id: x.deviceKey,
    category,
    manufacturer: manufacturer || undefined,
    model: model || manufacturer,
    variants: text(x.models) || undefined,
    connection: (x.commInterfaces ?? []).join(', ') || undefined,
    gateway: gateway.length ? gateway : undefined,
    functions: functions.length ? functions : undefined,
    // Die Liste kennt nur "in der Liste geführt" (operationStatus ok), keine eigene Prüfstufe.
    status: x.operationStatus === 'ok' ? 'listed' : 'unverified',
    notes: text(x.notes) || undefined,
    docUrl,
  };
  return Object.fromEntries(Object.entries(d).filter(([, v]) => v !== undefined));
}

async function main() {
  const arg = process.argv[2];
  const html = arg ? await readFile(arg, 'utf8') : await (async () => {
    const r = await fetch(URL_LISTE);
    if (!r.ok) throw new Error(`${URL_LISTE}: HTTP ${r.status}`);
    return r.text();
  })();
  const data = extract(html);
  const devices = data.devices.map(mapDevice);
  const ids = new Set(devices.map((d) => d.id));
  if (ids.size !== devices.length) throw new Error('deviceKey ist nicht eindeutig.');

  await writeFile(new URL('devices.json', OUT), '[\n' + devices.map((d) => '  ' + JSON.stringify(d)).join(',\n') + '\n]\n');
  await writeFile(new URL('meta.json', OUT), JSON.stringify({
    source: 'Solarmanager, Unterstützte Geräte (solarmanager.ch/produkt/unterstuetzte-geraete/)',
    retrievedAt: new Date().toISOString().slice(0, 10),
    generatedAt: data.generatedAt,
    isMock: false,
  }, null, 2) + '\n');
  console.log(`${devices.length} Geräte geschrieben (Stand der Liste: ${data.generatedAt}).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
