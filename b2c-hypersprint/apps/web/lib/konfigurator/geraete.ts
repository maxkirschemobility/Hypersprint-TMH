/** Konfigurator: Kompatibilitätsabgleich der Geräte (Hersteller-Vorschläge, Typenschild-Foto). */
import { DEVICES, classify, norm, pruefeZeile, type Category, type Device, type Klasse } from '../kompatibilitaet/geraete';
import { bestePassung, erkanntName, type Erkannt } from '../typenschild';
import { GERAET_KATEGORIE, type Geraet, type GeraetFeld } from './zustand';

// ---------- Kompatibilität ----------

/**
 * Schalter für das Typenschild-Foto (Knopf, Upload, QR-Code fürs Handy) im Home-Check, beiden Varianten und im
 * Kompatibilitäts-Check der Konfigurator-Formulare. Vorerst aus (Feedback 03.12.2026); der Code bleibt für eine spätere Variante.
 */
export const TYPENSCHILD_AKTIV = false;

/** Häufige Hersteller aus dem Original (Reihenfolge = Priorität der „Häufig“-Schnellauswahl). */
export const HAEUFIG_ORIGINAL: Record<GeraetFeld, readonly string[]> = {
  pv: ['SMA', 'Fronius', 'Huawei', 'SolarEdge', 'Kostal', 'GoodWe', 'Sungrow', 'Enphase', 'Fox ESS'],
  speicher: ['BYD', 'sonnen', 'E3/DC', 'SENEC', 'Huawei', 'SMA', 'VARTA', 'Tesla', 'LG'],
  wp: ['Vaillant', 'Viessmann', 'Bosch', 'Stiebel Eltron', 'NIBE', 'Daikin'],
};
export const MAX_VORSCHLAEGE = 8;
const MAX_HAEUFIG = 4;

export interface Hersteller { name: string; kompatibel: boolean }
export interface HerstellerStatus { name: string; klasse: Klasse | null; bekannt: boolean }

/** Gesamtaussage je Hersteller: ein kompatibles Gerät reicht; nur inkompatible = nicht kompatibel. */
function herstellerKlasse(geraete: Device[]): Klasse {
  const klassen = new Set(geraete.map(classify));
  if (klassen.has('kompatibel')) return 'kompatibel';
  return klassen.size === 1 && klassen.has('nicht-kompatibel') ? 'nicht-kompatibel' : 'nicht-gelistet';
}

/** Hersteller der Kategorie, eindeutig (normalisiert) und alphabetisch (de). */
function herstellerDerKategorie(kategorie: Category, devices: Device[]): (HerstellerStatus & { schluessel: string })[] {
  const gruppen = new Map<string, { name: string; geraete: Device[] }>();
  for (const d of devices) {
    const name = d.manufacturer?.trim();
    if (d.category !== kategorie || !name) continue;
    const schluessel = norm(name);
    const g = gruppen.get(schluessel) ?? { name, geraete: [] };
    g.geraete.push(d);
    gruppen.set(schluessel, g);
  }
  return [...gruppen.entries()]
    .map(([schluessel, g]) => ({ schluessel, name: g.name, klasse: herstellerKlasse(g.geraete), bekannt: true }))
    .sort((a, b) => a.name.localeCompare(b.name, 'de', { sensitivity: 'base' }));
}

/** Combobox-Vorschläge: passende Hersteller (max. 8) und ggf. die freie Eingabe als „anderer Hersteller“. */
export function herstellerVorschlaege(kategorie: Category, eingabe: string, devices: Device[] = DEVICES): { vorschlaege: Hersteller[]; frei: string | null } {
  const roh = eingabe.trim();
  const q = norm(roh);
  const alle = herstellerDerKategorie(kategorie, devices);
  const vorschlaege = alle
    .filter((h) => !q || h.schluessel.includes(q))
    .slice(0, MAX_VORSCHLAEGE)
    .map((h) => ({ name: h.name, kompatibel: h.klasse === 'kompatibel' }));
  const genau = alle.some((h) => h.schluessel === q);
  return { vorschlaege, frei: roh && !genau ? roh : null };
}

/** Aussage zu einem Hersteller in der Kategorie; unbekannt = nicht gelistet. */
export function herstellerStatus(kategorie: Category, name: string, devices: Device[] = DEVICES): HerstellerStatus {
  const roh = name.trim();
  if (!roh) return { name: '', klasse: null, bekannt: false };
  const alle = herstellerDerKategorie(kategorie, devices);
  const n = norm(roh);
  // Genau gleich, sonst eindeutiger Wortanfang ab 4 Zeichen, bevorzugt an einer Wortgrenze
  // (z. B. „sonnen“ → „sonnenBatterie“, nicht „Sonnenkraft“).
  const anfang = n.length >= 4 ? alle.filter((h) => h.schluessel.startsWith(n)) : [];
  const anGrenze = anfang.filter((h) => /^[^a-zäöüß]/.test(h.name.slice(roh.length)));
  const eindeutig = anfang.length === 1 ? anfang[0] : anGrenze.length === 1 ? anGrenze[0] : undefined;
  const treffer = alle.find((h) => h.schluessel === n) ?? eindeutig;
  return treffer ? { name: treffer.name, klasse: treffer.klasse, bekannt: true } : { name: roh, klasse: 'nicht-gelistet', bekannt: false };
}

/** „Häufig:“-Schnellauswahl: die ersten vier Original-Hersteller, die in unserer Liste stehen (Schreibweise unserer Liste). */
export function haeufigeHersteller(feld: GeraetFeld, devices: Device[] = DEVICES): string[] {
  return HAEUFIG_ORIGINAL[feld]
    .map((n) => herstellerStatus(GERAET_KATEGORIE[feld], n, devices))
    .filter((s) => s.bekannt)
    .map((s) => s.name)
    .slice(0, MAX_HAEUFIG);
}

/** Abgleich einer Eingabe mit der Geräteliste: zuerst als Hersteller, sonst als Modell. Leer = keine Aussage. */
export function pruefeGeraet(feld: GeraetFeld, name: string, devices: Device[] = DEVICES): Geraet {
  const hersteller = herstellerStatus(GERAET_KATEGORIE[feld], name, devices);
  if (hersteller.bekannt) return { name: hersteller.name, klasse: hersteller.klasse };
  const ergebnis = pruefeZeile(devices, GERAET_KATEGORIE[feld], name);
  return { name: name.trim(), klasse: ergebnis ? ergebnis.klasse ?? 'nicht-gelistet' : null };
}

/** Typenschild-Foto: Hersteller füllt die Auswahl, das Modell erscheint im Status. Ein gelistetes Modell geht vor. */
export function geraetAusFoto(feld: GeraetFeld, e: Pick<Erkannt, 'hersteller' | 'modell' | 'kategorie'>, devices: Device[] = DEVICES): Geraet {
  const passung = bestePassung(devices, e);
  const modellKlasse = passung.klasse === 'nicht-gelistet' ? null : passung.klasse;
  const hersteller = e.hersteller?.trim();
  if (!hersteller) return { name: erkanntName(e), klasse: modellKlasse ?? 'nicht-gelistet' };
  const status = herstellerStatus(GERAET_KATEGORIE[feld], hersteller, devices);
  const modell = e.modell?.trim();
  return { name: status.name, ...(modell ? { modell } : {}), klasse: modellKlasse ?? status.klasse };
}

/** Gerät mit Hersteller, laut Liste kompatibel und damit vom Energiemanager steuerbar. */
export const steuerbar = (g: Geraet) => Boolean(g.name) && g.klasse === 'kompatibel';
