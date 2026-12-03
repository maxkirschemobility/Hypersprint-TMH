/**
 * Typenschild fotografieren: API-Aufruf, Grenzen (gespiegelt aus apps/api/app/typenschild.py)
 * und Abgleich des erkannten Geräts mit der Kompatibilitätsliste.
 */
import { classifyResult, norm, searchDevices, type Category, type Device, type Klasse } from './kompatibilitaet';
import type { Passport } from './bestellung';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

/** Gespiegelt aus der API: dekodierte Bildgröße und erlaubte Formate. */
export const MAX_BILD_BYTES = 1_500_000;
export const BILD_FORMATE = ['jpeg', 'png', 'webp'] as const;

export const TYPENSCHILD_KATEGORIEN = ['wechselrichter', 'speicher', 'wallbox', 'waermepumpe', 'smartmeter'] as const satisfies readonly Category[];
export type TypenschildKategorie = (typeof TYPENSCHILD_KATEGORIEN)[number];

export interface Erkannt {
  hersteller: string | null;
  modell: string | null;
  kategorie: TypenschildKategorie | null;
  sicherheit: 'hoch' | 'mittel' | 'niedrig';
}

/** Gleiche Prüfung wie die API, damit Nutzer:innen den Fehler sofort sehen. null = in Ordnung. */
export function bildFehler(dataUrl: string): string | null {
  const m = /^data:image\/(jpeg|png|webp);base64,/.exec(dataUrl);
  if (!m) return 'Bitte nimm ein Foto als JPEG, PNG oder WebP.';
  const b64 = dataUrl.length - m[0].length;
  if (Math.floor((b64 * 3) / 4) > MAX_BILD_BYTES) return 'Das Foto ist zu groß. Bitte nimm ein kleineres Foto (höchstens 1,5 MB).';
  return null;
}

export const FEHLER_ALLGEMEIN = 'Das hat gerade nicht geklappt. Bitte versuch es noch einmal.';

/** Schickt das Foto an die API. Wirft einen Error mit freundlicher deutscher Meldung. */
export async function leseTypenschild(bild: string, fetcher: typeof fetch = fetch): Promise<Erkannt> {
  const fehler = bildFehler(bild);
  if (fehler) throw new Error(fehler);
  let res: Response;
  try {
    res = await fetcher(`${API_BASE}/api/typenschild`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ bild }),
    });
  } catch {
    throw new Error('Keine Verbindung. Prüf dein Netz und versuch es noch einmal.');
  }
  if (!res.ok) {
    const detail = await res.json().then((b: { detail?: unknown }) => b.detail).catch(() => null);
    throw new Error(typeof detail === 'string' ? detail : FEHLER_ALLGEMEIN);
  }
  return (await res.json()) as Erkannt;
}

export const erkanntName = (e: Pick<Erkannt, 'hersteller' | 'modell'>) => [e.hersteller, e.modell].filter(Boolean).join(' ');

export interface Passung {
  /** Fürs Suchfeld: liefert mit searchDevices genau die Treffer. */
  suchbegriff: string;
  treffer: Device[];
  klasse: Klasse | null;
  /** true: Hersteller und Modell passen vollständig. */
  genau: boolean;
}

const tokens = (s: string) => s.split(/\s+/).filter((t) => norm(t).length >= 2);
const heuhaufen = (d: Device) => norm(`${d.manufacturer ?? ''} ${d.model} ${d.variants ?? ''}`);
const herstellerPasst = (d: Device, h: string) => {
  const m = norm(d.manufacturer ?? '');
  return Boolean(m) && (h.includes(m) || m.includes(h));
};

/**
 * Bester Eintrag der Liste zum erkannten Gerät. Erst vollständig (Hersteller + Modell),
 * sonst Geräte des Herstellers, die die meisten (längsten) Modell-Wörter enthalten.
 * Nur der Hersteller allein reicht nicht: dann „nicht gelistet“.
 */
export function bestePassung(devices: Device[], e: Pick<Erkannt, 'hersteller' | 'modell' | 'kategorie'>): Passung {
  const voll = erkanntName(e);
  const nichtGelistet: Passung = { suchbegriff: voll, treffer: [], klasse: 'nicht-gelistet', genau: false };
  if (!voll) return nichtGelistet;
  const exakt = searchDevices(devices, { q: voll });
  if (exakt.length) return { suchbegriff: voll, treffer: exakt, klasse: classifyResult(exakt), genau: true };

  const h = norm(e.hersteller ?? '');
  const woerter = tokens(e.modell ?? '');
  if (!h || !woerter.length) return nichtGelistet;

  const bewertet = devices
    .filter((d) => herstellerPasst(d, h))
    .map((d) => {
      const hay = heuhaufen(d);
      const passend = woerter.filter((w) => hay.includes(norm(w)));
      return { d, passend, punkte: passend.reduce((s, w) => s + norm(w).length, 0) };
    })
    .filter((x) => x.punkte > 0);
  const inKategorie = bewertet.filter((x) => x.d.category === e.kategorie);
  const kandidaten = inKategorie.length ? inKategorie : bewertet;
  if (!kandidaten.length) return nichtGelistet;

  const bester = kandidaten.reduce((a, b) => (b.punkte > a.punkte ? b : a));
  const suchbegriff = [bester.d.manufacturer, ...bester.passend].join(' ');
  const treffer = searchDevices(devices, { q: suchbegriff });
  return { suchbegriff, treffer, klasse: classifyResult(treffer), genau: false };
}

/** Feld im Schritt „Was ist schon da?“, das ein erkanntes Gerät mit „Ja“ belegt. Wärmepumpe hat kein Feld. */
export type BestandFeld = 'pv' | 'speicher' | 'wallbox' | 'smartMeter';
export const BESTAND_FELD: Record<TypenschildKategorie, BestandFeld | null> = {
  wechselrichter: 'pv', speicher: 'speicher', wallbox: 'wallbox', smartmeter: 'smartMeter', waermepumpe: null,
};

/** Trägt das erkannte Gerät in den Passport ein (mutiert den Entwurf). Gibt das Feld zurück oder null. */
export function uebernimmFoto(d: Passport, e: Erkannt): BestandFeld | null {
  const feld = e.kategorie ? BESTAND_FELD[e.kategorie] : null;
  const name = erkanntName(e);
  if (!feld || !name) return null;
  d.check[feld] = 'ja';
  d.ausFoto[feld] = name;
  return feld;
}
