import devicesJson from '../content/compat/devices.json';
import metaJson from '../content/compat/meta.json';

export const CATEGORIES = [
  'wechselrichter', 'smartmeter', 'speicher', 'wallbox', 'v2x', 'ladesystem', 'fahrzeug', 'waermepumpe', 'warmwasser',
  'steckdose', 'energiemessung', 'temperatur', 'eingabe', 'plattform', 'anzeige', 'haushaltsgeraet', 'schalter',
] as const;
export const STATUSES = ['verified', 'listed', 'unverified', 'incompatible'] as const;
export const GATEWAYS = ['flux', 'connect2'] as const;

export type Category = (typeof CATEGORIES)[number];
export type Status = (typeof STATUSES)[number];
export type Gateway = (typeof GATEWAYS)[number];

export interface Device {
  id: string;
  category: Category;
  /** Fehlt bei generischen Einträgen der Quelle (z. B. OCPP-Ladestation, Virtual Switch). */
  manufacturer?: string;
  model: string;
  /** Baureihen/Varianten, nur für Anzeige und Suche. */
  variants?: string;
  connection?: string;
  gateway?: Gateway[];
  functions?: string[];
  status: Status;
  notes?: string;
  docUrl?: string;
  mock?: boolean;
}

export interface Meta { source: string; retrievedAt: string; generatedAt?: string; isMock: boolean }

/** Ergebnisklassen: nicht gelistet heißt nicht inkompatibel. */
export type Klasse = 'kompatibel' | 'nicht-gelistet' | 'nicht-kompatibel';

export const CATEGORY_LABEL: Record<Category, string> = {
  wechselrichter: 'Wechselrichter', smartmeter: 'Smart Meter', speicher: 'Batterie', wallbox: 'Auto-Ladestation',
  v2x: 'V2X Bidirektionales Laden', ladesystem: 'Auto-Ladesystem', fahrzeug: 'Auto', waermepumpe: 'Heizung / Wärmepumpe',
  warmwasser: 'Warmwasser', steckdose: 'Smart Plug', energiemessung: 'Energiemessung', temperatur: 'Temperaturmessung',
  eingabe: 'Input Geräte', plattform: 'Externe Plattform', anzeige: 'Externe Anzeigen', haushaltsgeraet: 'Haushaltsgeräte',
  schalter: 'Schalter',
};
export const STATUS_LABEL: Record<Status, string> = {
  verified: 'Geprüft', listed: 'Gelistet', unverified: 'Nicht geprüft', incompatible: 'Nicht kompatibel',
};
export const KLASSE_LABEL: Record<Klasse, string> = {
  kompatibel: 'Kompatibel', 'nicht-gelistet': 'Nicht gelistet', 'nicht-kompatibel': 'Nicht kompatibel',
};
export const GATEWAY_LABEL: Record<Gateway, string> = { flux: 'Flux', connect2: 'Connect 2' };

/** Einziger Ort für Feldumbenennungen, falls der echte Export andere Namen nutzt. */
export function mapRaw(raw: Record<string, unknown>): Device {
  return raw as unknown as Device;
}

export const DEVICES: Device[] = (devicesJson as Record<string, unknown>[]).map(mapRaw);
export const META: Meta = metaJson as Meta;

/** Klein, ohne Leerzeichen, Bindestriche und Sonderzeichen (Umlaute bleiben). */
export const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

export interface Filter { q?: string; category?: Category | ''; gateway?: Gateway | ''; status?: Status | '' }

export function searchDevices(devices: Device[], f: Filter = {}): Device[] {
  const tokens = (f.q ?? '').split(/\s+/).map(norm).filter(Boolean);
  return devices.filter((d) => {
    if (f.category && d.category !== f.category) return false;
    if (f.gateway && !d.gateway?.includes(f.gateway)) return false;
    if (f.status && d.status !== f.status) return false;
    if (!tokens.length) return true;
    const hay = norm(`${d.manufacturer ?? ''} ${d.model} ${d.variants ?? ''}`);
    return tokens.every((t) => hay.includes(t));
  });
}

/** unverified ist bewusst "nicht gelistet", nie "nicht kompatibel". */
export function classify(d: Device): Klasse {
  if (d.status === 'verified' || d.status === 'listed') return 'kompatibel';
  if (d.status === 'incompatible') return 'nicht-kompatibel';
  return 'nicht-gelistet';
}

/** Gesamtaussage zu einer Suche: ohne Treffer nicht gelistet, bei gemischten Treffern keine. */
export function classifyResult(treffer: Device[]): Klasse | null {
  if (!treffer.length) return 'nicht-gelistet';
  const k = new Set(treffer.map(classify));
  return k.size === 1 ? [...k][0] : null;
}

export function toParams(f: Filter): string {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.category) p.set('kategorie', f.category);
  if (f.gateway) p.set('gateway', f.gateway);
  if (f.status) p.set('status', f.status);
  return p.toString();
}

export function fromParams(search: string): Filter {
  const p = new URLSearchParams(search);
  const pick = <T extends string>(v: string | null, list: readonly T[]) => (list.includes(v as T) ? (v as T) : '');
  return {
    q: p.get('q') ?? '',
    category: pick(p.get('kategorie'), CATEGORIES),
    gateway: pick(p.get('gateway'), GATEWAYS),
    status: pick(p.get('status'), STATUSES),
  };
}

/** Kategorien der "Mein Zuhause"-Eingabe: die, die Kunden zu Hause haben. */
export const HOME_CATEGORIES = ['wechselrichter', 'speicher', 'wallbox', 'waermepumpe', 'smartmeter', 'fahrzeug'] as const satisfies readonly Category[];

export interface ZeilenErgebnis {
  klasse: Klasse | null;
  anzahl: number;
  /** Die Geräte, auf die die Eingabe passt (alle Wörter). */
  treffer?: Device[];
  /** Nur wenn es keinen Treffer gibt: Geräte, die zu einem Teil der Eingabe passen (z. B. nur der Hersteller). */
  teiltreffer?: Device[];
}

/** Geräte der Kategorie, die mindestens ein Wort der Eingabe enthalten, die besten zuerst. */
export function teilTreffer(devices: Device[], category: Category, q: string, max = 3): Device[] {
  const tokens = q.split(/\s+/).map(norm).filter(Boolean);
  return devices
    .filter((d) => d.category === category)
    .map((d) => {
      const hay = norm(`${d.manufacturer ?? ''} ${d.model} ${d.variants ?? ''}`);
      return { d, n: tokens.filter((t) => hay.includes(t)).length };
    })
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map((x) => x.d);
}

/** Ergebnis für eine Eingabezeile. Leere Eingabe: noch keine Aussage (null). Unbekannt: nie "nicht kompatibel". */
export function pruefeZeile(devices: Device[], category: Category, q: string): ZeilenErgebnis | null {
  if (!q.trim()) return null;
  const treffer = searchDevices(devices, { category, q });
  return {
    klasse: classifyResult(treffer),
    anzahl: treffer.length,
    treffer,
    teiltreffer: treffer.length ? [] : teilTreffer(devices, category, q),
  };
}

export interface Zusammenfassung { geprueft: number; kompatibel: number; nichtGelistet: number; nichtKompatibel: number }

export function fasseZusammen(ergebnisse: (ZeilenErgebnis | null)[]): Zusammenfassung {
  const z: Zusammenfassung = { geprueft: 0, kompatibel: 0, nichtGelistet: 0, nichtKompatibel: 0 };
  for (const e of ergebnisse) {
    if (!e) continue;
    z.geprueft++;
    if (e.klasse === 'kompatibel') z.kompatibel++;
    else if (e.klasse === 'nicht-kompatibel') z.nichtKompatibel++;
    else z.nichtGelistet++; // gemischte Treffer gelten vorsichtig als "keine klare Aussage"
  }
  return z;
}
