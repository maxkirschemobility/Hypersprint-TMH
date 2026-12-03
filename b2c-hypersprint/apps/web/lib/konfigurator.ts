/**
 * Konfigurator „Dein Home-Check“ (Offering Studio, 03.12.2026), Kund:innen-Sicht.
 * Rechenmodell 1:1 aus dem Original (`model()` und `compute()`): vereinfachtes Jahresmodell ohne Lastprofile,
 * kein Kauf- oder Ersparnisversprechen. Preise, Tarif und Bonus kommen ausschließlich aus lib/konditionen.ts.
 */
import { TEXTE, type Variante } from '../content/konfigurator-texte';
import { ausUrl, quelleAusUrl } from './bestellung';
import { DEVICES, classify, norm, pruefeZeile, type Category, type Device, type Klasse } from './kompatibilitaet';
import { KONDITIONEN } from './konditionen';
import { QUELLE_INSTALLATEUR, ausParams } from './kundenlink';
import { bestePassung, erkanntName, type Erkannt } from './typenschild';

// ---------- Typen ----------

export type { Variante };

export type JaNein = 'ja' | 'nein';
export type PvAntwort = 'ja' | 'plan' | 'nein';
export type AutoAntwort = 'ja' | 'bald' | 'nein';
/** Smart Meter: Einbau über Metrify, schon vorhanden oder ohne. */
export type SmartMeter = 'metrify' | 'ja' | 'nein';
export type Anwesenheit = 'tag' | 'abend' | 'selten';
export type FahrzeugStatus = 'ok' | 'soon' | 'check' | 'no';
export type Grund = 'stellplatz' | 'pv' | 'auto' | 'marke';
/** Geräte, deren Kompatibilität wir abgleichen (Typenschild oder Eingabe). */
export type GeraetFeld = 'pv' | 'speicher' | 'wp';

export interface Geraet {
  /** Hersteller (aus der Auswahl) oder freie Eingabe. Leer = nicht angegeben. */
  name: string;
  /** Vom Typenschild-Foto erkanntes Modell, nur zur Anzeige. */
  modell?: string;
  klasse: Klasse | null;
}

/** Werte für die Tagessimulation (Zeitraffer), aus dem Kunden-Link des Installateurs. */
export interface ZeitrafferEinstellungen { abfahrt?: number; rueckkehr?: number; zielAkku?: number; minAkku?: number }

export interface KonfigZustand {
  /** Index in SCHRITTE und der weiteste erreichte Schritt (für die Schrittleiste). */
  schritt: number;
  weitester: number;
  plz: string;
  stellplatz: JaNein | null;
  personen: number | null;
  haushaltKwh: number;
  pv: PvAntwort | null;
  kwp: number;
  speicher: JaNein | null;
  speicherKwh: number;
  auto: AutoAntwort | null;
  marke: string | null;
  markeAndere: string;
  modell: string;
  wallbox: JaNein | null;
  kmJahr: number;
  /** Prozent der Ladung zu Hause. */
  anteilZuhause: number;
  anwesenheit: Anwesenheit;
  /** Vorhandener Energiemanager (HEMS) des Kunden und, optional, sein Hersteller. */
  hems: JaNein | null;
  hemsHersteller: string;
  wp: JaNein | null;
  wpKwh: number;
  geraete: Record<GeraetFeld, Geraet>;
  smartMeter: SmartMeter;
  /** Bereit, den Stromtarif innerhalb der nächsten sechs Monate zu wechseln? Optional, leer = bisheriger Tarif. */
  wechsel: JaNein | null;
  ctEingabe: string;
  grundpreisEingabe: string;
  zeitraum: 'jahr' | 'monat';
  empfohlenVonInstallateur: boolean;
  zeitraffer: ZeitrafferEinstellungen;
}

/** Wie lib/zeitraffer.ts `AnlageWerte` (gleiche Felder). */
export interface ZeitrafferAnlage { pvKwp: number; speicherKwh: number; hausKwhJahr: number; autoKwhJahr: number; bidi: boolean }

// ---------- Stammdaten ----------

/** Reihenfolge: Haus, dann die Geräte im Haus (je mit optionalem Kompatibilitätsfeld), Auto, vorhandener Energiemanager, Tarif. */
export const SCHRITTE = ['house', 'pv', 'speicher', 'wp', 'auto', 'hems', 'tarif', 'result'] as const;
export type Schritt = (typeof SCHRITTE)[number];
export const ERGEBNIS = SCHRITTE.length - 1;

/** Installateur-Variante: ohne Tarif-Schritt, gerechnet wird mit Standardwerten (`mitStandardtarif`). */
const SCHRITTE_INSTALLATEUR: readonly Schritt[] = SCHRITTE.filter((s) => s !== 'tarif');

/** Schritte der Variante, das Ergebnis ist immer der letzte. */
export const schritteFuer = (variante: Variante = 'kunde'): readonly Schritt[] => (variante === 'installateur' ? SCHRITTE_INSTALLATEUR : SCHRITTE);
export const ergebnisIndex = (variante: Variante = 'kunde'): number => schritteFuer(variante).length - 1;

export const SCHRITT_LABEL: Record<Exclude<Schritt, 'result'>, string> = {
  house: 'Zuhause', pv: 'PV', speicher: 'Speicher', wp: 'Wärmepumpe', auto: 'E-Auto', hems: 'Energiemanager', tarif: 'Tarif',
};

export const MARKEN: readonly { id: string; name: string; status: FahrzeugStatus }[] = [
  { id: 'mercedes', name: 'Mercedes-Benz', status: 'ok' },
  { id: 'vw', name: 'Volkswagen', status: 'soon' },
  { id: 'skoda', name: 'Škoda', status: 'soon' },
  { id: 'cupra', name: 'Cupra', status: 'soon' },
  { id: 'bmw', name: 'BMW', status: 'no' },
  { id: 'audi', name: 'Audi', status: 'no' },
  { id: 'porsche', name: 'Porsche', status: 'no' },
  { id: 'opel', name: 'Opel', status: 'no' },
  { id: 'other', name: 'Andere Marke', status: 'no' },
];

export const MERCEDES_MODELLE: readonly { id: string; name: string; status: FahrzeugStatus }[] = [
  { id: 'glc', name: 'GLC elektrisch', status: 'ok' },
  { id: 'cclass', name: 'C-Klasse elektrisch', status: 'ok' },
  { id: 'cla', name: 'CLA elektrisch', status: 'soon' },
  { id: 'eqs', name: 'EQS, neue Generation ab Baujahr 2026', status: 'soon' },
  { id: 'vle', name: 'VLE', status: 'soon' },
  { id: 'other', name: 'Anderes Modell', status: 'check' },
];

export const STATUS_LABEL: Record<FahrzeugStatus, string> = {
  ok: 'Wird unterstützt', soon: 'Bald verfügbar', no: 'Noch nicht unterstützt', check: 'Wird geprüft',
};

export const GERAET_KATEGORIE: Record<GeraetFeld, Category> = { pv: 'wechselrichter', speicher: 'speicher', wp: 'waermepumpe' };

/** Annahmen des Originals: PV-Ertrag je kWp, Verbrauch E-Auto je 100 km, Vergleichstarif. */
export const PV_ERTRAG_KWH_JE_KWP = 950;
export const AUTO_KWH_JE_100KM = 18;
/**
 * Fenster für den Wechsel in den eyond Stromtarif: Monate ab heute. Wer wechseln will, wird vorsichtig mit dem
 * spätesten Termin im Fenster gerechnet (bis dahin bisheriger Tarif, ohne Bonus und ohne Energiemanager-Gebühr).
 */
export const WECHSEL_FENSTER_MONATE = 6;

const MONATSNAMEN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

const LEERES_GERAET: Geraet = { name: '', klasse: null };

export const START_ZUSTAND: KonfigZustand = {
  schritt: 0, weitester: 0, plz: '', stellplatz: null, personen: null, haushaltKwh: 3400,
  pv: null, kwp: 9, speicher: null, speicherKwh: 10,
  auto: null, marke: null, markeAndere: '', modell: '', wallbox: null, kmJahr: 15000, anteilZuhause: 80, anwesenheit: 'abend',
  hems: null, hemsHersteller: '', wp: null, wpKwh: 3000,
  geraete: { pv: LEERES_GERAET, speicher: LEERES_GERAET, wp: LEERES_GERAET },
  smartMeter: 'metrify', wechsel: null, ctEingabe: '', grundpreisEingabe: '', zeitraum: 'jahr',
  empfohlenVonInstallateur: false, zeitraffer: {},
};

/**
 * Installateur-Variante: keine Tarifdaten des Kunden. Es gelten die Startwerte des Tarif-Schritts (Vergleichspreis und
 * Grundpreis aus lib/konditionen.ts, Smart Meter über Metrify), ohne Wechsel in den eyond Stromtarif wie beim Überspringen.
 */
export function mitStandardtarif(z: KonfigZustand): KonfigZustand {
  const { smartMeter, wechsel, ctEingabe, grundpreisEingabe } = START_ZUSTAND;
  return { ...z, smartMeter, wechsel, ctEingabe, grundpreisEingabe };
}

// ---------- Formatierung ----------

export const ganz = (n: number) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format(Math.round(n));
export const dezimal = (n: number) => String(n).replace('.', ',');
export const euro2 = (n: number) => `${new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)} €`;
export const prozent = (x: number) => `${Math.round(x * 100)} %`;
/** Betrag ohne Vorzeichen, negativ als „Mehrkosten“. */
export const geld = (n: number) => `${ganz(Math.abs(n))} €${n < 0 ? ' Mehrkosten' : ''}`;
export const mailOk = (x: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x || '');
export const plzOk = (x: string) => /^\d{5}$/.test((x || '').trim());

// ---------- Monatslogik ----------

/** YYYY-MM des Monats von `heute`. */
export function monatVon(heute: Date): string {
  return `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, '0')}`;
}

export function monateZwischen(a: string, b: string): number {
  const [ay, am] = a.split('-').map(Number);
  const [by, bm] = b.split('-').map(Number);
  return (by - ay) * 12 + (bm - am);
}

export function plusMonate(a: string, n: number): string {
  let y = Number(a.slice(0, 4));
  let m = Number(a.slice(5)) - 1 + n;
  y += Math.floor(m / 12);
  m = ((m % 12) + 12) % 12;
  return `${y}-${String(m + 1).padStart(2, '0')}`;
}

const monatsname = (m: string) => MONATSNAMEN[Number(m.slice(5)) - 1];
export const monatLabel = (m: string) => `${monatsname(m)} ${m.slice(0, 4)}`;

/** Start (heutiger Monat) und Ende des Wechselfensters (spätester Lieferbeginn im eyond Stromtarif). */
export function tarifFenster(heute: Date = new Date()): { start: string; grenze: string } {
  const start = monatVon(heute);
  return { start, grenze: plusMonate(start, WECHSEL_FENSTER_MONATE) };
}

// ---------- Fahrzeug ----------

export const markeZeile = (id: string | null) => MARKEN.find((m) => m.id === id) ?? null;
export const modellZeile = (id: string) => MERCEDES_MODELLE.find((m) => m.id === id) ?? null;
export const hatAuto = (z: Pick<KonfigZustand, 'auto'>) => z.auto === 'ja' || z.auto === 'bald';
const pvAn = (z: Pick<KonfigZustand, 'pv'>) => z.pv === 'ja' || z.pv === 'plan';

export function markenName(z: KonfigZustand): string {
  if (z.marke === 'other') return z.markeAndere.trim() || 'Andere Marke';
  return markeZeile(z.marke)?.name ?? '';
}

/** Marke plus Mercedes-Modell, z. B. „Mercedes-Benz GLC elektrisch“. */
export function fahrzeugName(z: KonfigZustand): string {
  const modell = z.marke === 'mercedes' ? modellZeile(z.modell) : null;
  return markenName(z) + (modell ? ` ${modell.name}` : '');
}

export function fahrzeugStatus(z: KonfigZustand): FahrzeugStatus | null {
  if (!hatAuto(z) || !z.marke) return null;
  const marke = markeZeile(z.marke);
  if (!marke) return null;
  if (z.marke !== 'mercedes') return marke.status;
  return modellZeile(z.modell)?.status ?? 'ok';
}

/** Typischer Haushaltsverbrauch nach Personen. */
export function haushaltSchaetzung(personen: number): number {
  return personen <= 1 ? 1800 : personen === 2 ? 2600 : personen === 3 ? 3400 : personen === 4 ? 4000 : 4800;
}

export const smartMeterOk = (sm: SmartMeter) => sm === 'ja' || sm === 'metrify';

// ---------- Kompatibilität ----------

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

const steuerbar = (g: Geraet) => Boolean(g.name) && g.klasse === 'kompatibel';

// ---------- Rechenmodell ----------

interface Rechenbasis extends KonfigZustand {
  /** Heutiger Arbeitspreis ct/kWh und Grundpreis €/Monat (Eingabe oder Vergleichswert). */
  ct: number;
  grundpreisHeute: number;
  speicherSteuerbar: boolean;
  wpSteuerbar: boolean;
}

interface Optionen { em: boolean; tarif: boolean; wallboxNeu: boolean; bidi: boolean; vergleich?: boolean; par14a: boolean }

export interface Jahresmodell {
  /** Gesamtlast, Haus (Haushalt + Wärmepumpe), Haushalt, Wärmepumpe, E-Auto, PV-Ertrag (kWh/Jahr) */
  last: number; haus: number; haushalt: number; wp: number; ev: number; pvErtrag: number;
  eigen: number; eigenHaus: number; eigenHaushalt: number; eigenWp: number; eigenEv: number;
  autarkie: number;
  netz: number; netzHaushalt: number; netzWp: number; netzEv: number;
  einspeisung: number; einspeiseErloes: number;
  preisCt: number; grundpreisMonat: number; arbeitskosten: number;
  bonusTeile: { speicher: number; wp: number; auto: number };
  /** Bonus umgerechnet in kWh, in Euro, ungedeckelt in Euro. */
  bonusKwh: number; bonusEuro: number; bonusRoh: number; gedeckelt: boolean;
  par14a: number; rechnung: number; gebuehrHems: number; smartMeterJahr: number; bezahlteKwh: number;
  /** Jährliche Nettokosten: Rechnung − §14a + Gebühren − Einspeisevergütung. */
  netto: number;
}

const K = KONDITIONEN;

/** Jahresmodell für ein Setup. Port von `model(s, opt)` aus dem Offering Studio. */
export function jahresmodell(s: Rechenbasis, opt: Optionen): Jahresmodell {
  const pvOn = pvAn(s);
  const pvErtrag = pvOn ? s.kwp * PV_ERTRAG_KWH_JE_KWP : 0;
  const haushalt = s.haushaltKwh;
  const wp = s.wp === 'ja' ? s.wpKwh || 3000 : 0;
  const haus = haushalt + wp;
  const auto = hatAuto(s);
  const ev = auto ? Math.round((((s.kmJahr * AUTO_KWH_JE_100KM) / 100) * s.anteilZuhause) / 100) : 0;
  const homeF = { tag: 1, abend: 0.6, selten: 0.3 }[s.anwesenheit] ?? 0.6;
  const v2hF = { tag: 1, abend: 0.9, selten: 0.4 }[s.anwesenheit] ?? 0.9;
  const sp = s.speicher === 'ja';
  const wb = s.wallbox === 'ja' || opt.wallboxNeu;

  const sHH = sp ? 0.35 * Math.min(1, s.speicherKwh / ((haus / 365) * 0.9)) : 0;
  let aHH = pvOn ? 0.3 + sHH : 0;
  let eEV = pvOn ? (wb ? 0.2 : 0.1) * homeF : 0;
  if (opt.em && pvOn) {
    aHH += 0.05;
    eEV = wb ? 0.6 * homeF + 0.1 : 0.25 * homeF + 0.05;
  }
  if (opt.bidi && auto && pvOn) aHH += (sp ? 0.08 : 0.25) * v2hF;
  aHH = Math.min(aHH, 0.9);
  eEV = Math.min(eEV, 0.8);

  let eigenHaus = aHH * haus;
  let eigenEv = eEV * ev;
  let eigen = eigenHaus + eigenEv;
  if (eigen > 0.8 * pvErtrag && eigen > 0) {
    const k = (0.8 * pvErtrag) / eigen;
    eigenHaus *= k; eigenEv *= k; eigen = 0.8 * pvErtrag;
  }
  const last = haus + ev;
  const netz = last - eigen;
  const netzHaus = haus - eigenHaus;
  const netzEv = ev - eigenEv;
  const netzHaushalt = haus ? (netzHaus * haushalt) / haus : 0;
  const netzWp = netzHaus - netzHaushalt;
  const eigenHaushalt = haus ? (eigenHaus * haushalt) / haus : 0;
  const eigenWp = eigenHaus - eigenHaushalt;
  const einspeisung = Math.max(0, pvErtrag - eigen);

  const preisCt = opt.tarif ? K.eyondCt : s.ct;
  const arbeitskosten = (netz * preisCt) / 100;

  // Bonus nur mit aktivem eyond Tarif, Energiemanager und Smart Meter. Kein Bonus für die PV-Anlage selbst.
  let teile = { speicher: 0, wp: 0, auto: 0 };
  if (opt.tarif && opt.em && smartMeterOk(s.smartMeter)) {
    if (sp && s.speicherSteuerbar) teile.speicher = K.bonusSpeicher * 12;
    if (s.wp === 'ja' && s.wpSteuerbar) teile.wp = K.bonusWp * 12;
    if (auto && wb) teile.auto = (ev * K.bonusAutoCt) / 100;
  }
  // Vorsichtig: Bonus höchstens bis zur Arbeitspreissumme, kein Guthabenübertrag.
  const bonusRoh = teile.speicher + teile.wp + teile.auto;
  const bonusEuro = Math.min(bonusRoh, arbeitskosten);
  const deckel = bonusRoh > 0 ? bonusEuro / bonusRoh : 1;
  teile = { speicher: teile.speicher * deckel, wp: teile.wp * deckel, auto: teile.auto * deckel };

  const grundpreisMonat = opt.tarif ? K.grundpreis : s.grundpreisHeute;
  const par14a = opt.par14a && auto ? K.par14aYear : 0;
  const gebuehrHems = opt.em && !opt.vergleich ? K.hemsMonat * 12 : 0;
  const smartMeterJahr = !opt.vergleich && s.smartMeter === 'metrify' ? K.meterJahr : 0;
  const einspeiseErloes = (einspeisung * K.einspeiseCt) / 100;
  const rechnung = arbeitskosten + grundpreisMonat * 12 - bonusEuro;
  const bonusKwh = preisCt > 0 ? bonusEuro / (preisCt / 100) : 0;

  return {
    last, haus, haushalt, wp, ev, pvErtrag,
    eigen, eigenHaus, eigenHaushalt, eigenWp, eigenEv, autarkie: last ? eigen / last : 0,
    netz, netzHaushalt, netzWp, netzEv, einspeisung, einspeiseErloes,
    preisCt, grundpreisMonat, arbeitskosten, bonusTeile: teile, bonusKwh, bonusEuro, bonusRoh, gedeckelt: bonusRoh > bonusEuro + 0.01,
    par14a, rechnung, gebuehrHems, smartMeterJahr, bezahlteKwh: Math.max(0, netz - bonusKwh),
    netto: rechnung - par14a + gebuehrHems + smartMeterJahr - einspeiseErloes,
  };
}

/** Stand je Punkt der Prüfliste: laut Liste kompatibel, vor Ort zu prüfen, kommt neu dazu, nicht vorhanden. */
export type PruefStand = 'ok' | 'pruefen' | 'neu' | 'fehlt';
export interface Pruefung { label: string; text: string; relevant: boolean; stand: PruefStand }

export interface Ergebnis {
  schritt: Schritt;
  /** Anzahl Fragen (ohne Ergebnis) */
  fragen: number;
  fortschritt: number;
  auto: boolean;
  fahrzeugStatus: FahrzeugStatus | null;
  bidiAuto: boolean;
  bidiRechnung: boolean;
  passtNicht: boolean;
  gruende: Grund[];
  tarifAktiv: boolean;
  ctEigen: boolean;
  ct: number;
  speicherSteuerbar: boolean;
  wpSteuerbar: boolean;
  vorher: Jahresmodell;
  physisch: Jahresmodell;
  nachher: Jahresmodell;
  /** Wie nachher, aber immer mit eyond Stromtarif (und Smart Meter), für „was der Tarif bringen würde“. */
  mitTarif: Jahresmodell;
  bruecke: { eigenverbrauch: number; tarif: number; bonus: number; par14a: number; gebuehr: number; smartMeter: number };
  ersparnisJahr: number;
  ersparnisErstesJahr: number;
  bonusErstesJahr: number;
  gebuehrErstesJahr: number;
  wartezeitAnteil: number;
  wartemonate: number;
  bezahltVorher: number;
  bezahltNachher: number;
  bezahltMinus: number;
  hardware: number;
  /** Jahre bis die Hardware (ohne Installation) über die Ersparnis bezahlt ist, null ohne Ersparnis. */
  amortisationJahre: number | null;
  tarifStart: string;
  tarifGrenze: string;
  pruefungen: Pruefung[];
  frageOk: boolean;
}

function rechenbasis(z: KonfigZustand): Rechenbasis & { ctEigen: boolean } {
  const ctZahl = parseFloat(z.ctEingabe.replace(',', '.'));
  const ctEigen = Number.isFinite(ctZahl) && ctZahl >= 10 && ctZahl <= 80;
  const gpZahl = parseFloat(z.grundpreisEingabe.replace(',', '.'));
  const gpEigen = Number.isFinite(gpZahl) && gpZahl >= 0 && gpZahl <= 60;
  return {
    ...z,
    ct: ctEigen ? ctZahl : K.vergleichCt,
    grundpreisHeute: gpEigen ? gpZahl : K.vergleichGrundpreis,
    speicherSteuerbar: z.speicher === 'ja' && steuerbar(z.geraete.speicher),
    wpSteuerbar: z.wp === 'ja' && steuerbar(z.geraete.wp),
    ctEigen,
  };
}

/** Gründe, warum bidirektionales Laden gerade nicht passt. Leer = passt. */
export function gruende(z: KonfigZustand): Grund[] {
  const r: Grund[] = [];
  if (z.stellplatz === 'nein') r.push('stellplatz');
  if (z.pv === 'nein') r.push('pv');
  if (z.auto === 'nein') r.push('auto');
  else if (fahrzeugStatus(z) === 'no') r.push('marke');
  return r;
}

/** Ist der Schritt vollständig beantwortet (Weiter möglich)? */
export function frageOk(z: KonfigZustand, schritt: Schritt, variante: Variante = 'kunde'): boolean {
  // Installateur: ein vorhandenes Gerät braucht einen geprüften Hersteller, bevor es weitergeht.
  const geprueft = (feld: GeraetFeld) => variante !== 'installateur' || Boolean(z.geraete[feld].name.trim());
  switch (schritt) {
    case 'house': return plzOk(z.plz) && Boolean(z.stellplatz);
    case 'pv': return Boolean(z.pv) && (z.pv !== 'ja' || geprueft('pv'));
    case 'speicher': return Boolean(z.speicher) && (z.speicher !== 'ja' || geprueft('speicher'));
    case 'wp': return Boolean(z.wp) && (z.wp !== 'ja' || geprueft('wp'));
    case 'auto': return z.auto === 'nein' || (hatAuto(z) && Boolean(z.marke) && (z.marke !== 'mercedes' || Boolean(z.modell)) && Boolean(z.wallbox));
    case 'hems': return Boolean(z.hems);
    // Tarif ist optional: ohne Antwort rechnen wir mit dem bisherigen Tarif.
    default: return true;
  }
}

function pruefungen(z: KonfigZustand, b: Rechenbasis, status: FahrzeugStatus | null, variante: Variante): Pruefung[] {
  const pv = z.geraete.pv;
  const t = TEXTE[variante].pruefung;
  return [
    { label: 'Zuhause', relevant: true, stand: z.stellplatz === 'nein' ? 'fehlt' : 'pruefen', text: z.stellplatz === 'nein'
      ? 'Kein eigener Stellplatz angegeben. Eine Wallbox braucht einen festen Stellplatz.'
      : t.stellplatzJa },
    { label: 'PV-Anlage', relevant: true, stand: z.pv === 'nein' ? 'fehlt' : steuerbar(pv) ? 'ok' : 'pruefen', text: steuerbar(pv) ? t.pvOk(pv.name) : t.pvOffen },
    { label: 'Heimspeicher', relevant: z.speicher === 'ja', stand: z.speicher !== 'ja' ? 'fehlt' : b.speicherSteuerbar ? 'ok' : 'pruefen', text: z.speicher === 'ja'
      ? (b.speicherSteuerbar ? t.speicherOk : t.speicherOffen)
      : 'Nicht vorhanden. Optional.' },
    { label: 'E-Auto', relevant: true, stand: !hatAuto(z) ? 'fehlt' : status === 'ok' ? 'ok' : 'pruefen', text: hatAuto(z)
      ? `${fahrzeugName(z)}: ${status ? STATUS_LABEL[status] : 'offen'}. Fahrzeug- und Softwarefreigabe werden vor der Inbetriebnahme bestätigt.`
      : 'Kein E-Auto angegeben.' },
    { label: 'Wallbox', relevant: true, stand: 'neu', text: t.wallbox },
    { label: 'Smart Meter', relevant: true, stand: z.smartMeter === 'ja' ? 'pruefen' : z.smartMeter === 'metrify' ? 'neu' : 'fehlt', text: z.smartMeter === 'ja'
      ? t.smartMeterJa
      : z.smartMeter === 'metrify' ? t.smartMeterMetrify
        : 'Kein Smart Meter geplant. Ohne Smart Meter rechnen wir ohne Bonus.' },
    { label: 'Energiemanager', relevant: true, stand: z.hems === 'ja' ? 'pruefen' : 'neu', text: z.hems === 'ja' ? t.hemsJa(z.hemsHersteller.trim()) : 'eyond Energiemanager neu vorgesehen.' },
    { label: 'Wärmepumpe', relevant: z.wp !== 'nein', stand: z.wp === 'nein' ? 'fehlt' : b.wpSteuerbar ? 'ok' : 'pruefen', text: z.wp === 'ja'
      ? (b.wpSteuerbar ? t.wpOk : t.wpOffen)
      : z.wp === 'nein' ? 'Nicht vorhanden.' : 'Noch offen. Im Installationscheck klären.' },
  ];
}

/**
 * Alles, was die Oberfläche braucht. Port von `compute()`; `heute` bestimmt das Fenster für den Tarifwechsel.
 * `variante` bestimmt die Schritte und die Texte der Prüfliste; `installateur` rechnet immer mit Standardtarif.
 */
export function berechne(eingabe: KonfigZustand, heute: Date = new Date(), variante: Variante = 'kunde'): Ergebnis {
  const z = variante === 'installateur' ? mitStandardtarif(eingabe) : eingabe;
  const schritte = schritteFuer(variante);
  const ende = schritte.length - 1;
  const b = rechenbasis(z);
  const { start, grenze } = tarifFenster(heute);
  const status = fahrzeugStatus(z);
  const bidiRechnung = Boolean(status) && status !== 'no';
  const gr = gruende(z);
  const idx = Math.max(0, Math.min(z.schritt, ende));
  const schritt = schritte[idx];

  const tarifAktiv = z.wechsel === 'ja';
  const wartemonate = tarifAktiv ? monateZwischen(start, grenze) : 12;
  const wartezeitAnteil = tarifAktiv ? Math.min(1, wartemonate / 12) : 1;

  const vorher = jahresmodell(b, { em: z.hems === 'ja', tarif: false, wallboxNeu: false, bidi: false, vergleich: true, par14a: z.wallbox === 'ja' });
  const physisch = jahresmodell(b, { em: true, tarif: false, wallboxNeu: true, bidi: bidiRechnung, par14a: true });
  const nachher = jahresmodell(b, { em: true, tarif: tarifAktiv, wallboxNeu: true, bidi: bidiRechnung, par14a: true });
  const mitTarif = tarifAktiv ? nachher : jahresmodell(
    { ...b, smartMeter: z.smartMeter === 'nein' ? 'metrify' : z.smartMeter },
    { em: true, tarif: true, wallboxNeu: true, bidi: bidiRechnung, par14a: true },
  );

  const ersparnisJahr = vorher.netto - nachher.netto;
  const xVorher = vorher.netto + vorher.par14a;
  const xPhysisch = physisch.netto - physisch.gebuehrHems - physisch.smartMeterJahr + physisch.par14a;
  const xNachher = nachher.netto - nachher.gebuehrHems - nachher.smartMeterJahr + nachher.par14a + nachher.bonusEuro;
  const bruecke = {
    eigenverbrauch: xVorher - xPhysisch, tarif: xPhysisch - xNachher, bonus: nachher.bonusEuro,
    par14a: nachher.par14a - vorher.par14a, gebuehr: nachher.gebuehrHems, smartMeter: nachher.smartMeterJahr,
  };
  const smartMeterVerzug = z.smartMeter === 'metrify' ? 2 / 12 : 0;
  const gebuehrErstesJahr = tarifAktiv ? nachher.gebuehrHems * (1 - wartezeitAnteil) : nachher.gebuehrHems;
  const bonusErstesJahr = tarifAktiv ? nachher.bonusEuro * (1 - Math.max(wartezeitAnteil, smartMeterVerzug)) : 0;
  const ersparnisErstesJahr = bruecke.eigenverbrauch + bruecke.par14a + bruecke.tarif * (1 - wartezeitAnteil)
    + bonusErstesJahr - gebuehrErstesJahr - bruecke.smartMeter;
  const hardware = K.emPreis + K.clPreis;
  const bezahltVorher = Math.max(0, vorher.netz);
  const bezahltNachher = nachher.bezahlteKwh;

  return {
    schritt, fragen: ende, fortschritt: Math.round((idx / ende) * 100),
    auto: hatAuto(z), fahrzeugStatus: status, bidiAuto: status === 'ok', bidiRechnung,
    passtNicht: gr.length > 0, gruende: gr, tarifAktiv, ctEigen: b.ctEigen, ct: b.ct,
    speicherSteuerbar: b.speicherSteuerbar, wpSteuerbar: b.wpSteuerbar,
    vorher, physisch, nachher, mitTarif, bruecke, ersparnisJahr, ersparnisErstesJahr, bonusErstesJahr, gebuehrErstesJahr,
    wartezeitAnteil, wartemonate, bezahltVorher, bezahltNachher, bezahltMinus: bezahltVorher > 0 ? 1 - bezahltNachher / bezahltVorher : 0,
    hardware, amortisationJahre: ersparnisJahr > 0 ? Math.round((hardware / ersparnisJahr) * 10) / 10 : null,
    tarifStart: start, tarifGrenze: grenze, pruefungen: pruefungen(z, b, status, variante), frageOk: frageOk(z, schritt, variante),
  };
}

/**
 * Vergleich für Kund:innen ohne Tarifwechsel: dasselbe Setup mit `wechsel: 'ja'` gerechnet. Mit Wechsel (oder in der
 * Installateur-Variante, die immer mit Standardtarif rechnet) gibt es nichts zu vergleichen.
 */
export function vergleichMitWechsel(z: KonfigZustand, heute: Date = new Date(), variante: Variante = 'kunde'): Ergebnis | null {
  if (variante !== 'kunde' || z.wechsel === 'ja') return null;
  return berechne({ ...z, wechsel: 'ja' }, heute, variante);
}

// ---------- Schnittstellen nach außen ----------

/** Werte für die Tagessimulation aus dem Setup (gleiche Annahmen wie das Jahresmodell). */
export function alsZeitrafferAnlage(z: KonfigZustand): ZeitrafferAnlage {
  const status = fahrzeugStatus(z);
  const auto = hatAuto(z);
  return {
    pvKwp: pvAn(z) ? z.kwp : 0,
    speicherKwh: z.speicher === 'ja' ? z.speicherKwh : 0,
    hausKwhJahr: z.haushaltKwh + (z.wp === 'ja' ? z.wpKwh : 0),
    autoKwhJahr: auto ? Math.round((((z.kmJahr * AUTO_KWH_JE_100KM) / 100) * z.anteilZuhause) / 100) : 0,
    bidi: auto && Boolean(status) && status !== 'no',
  };
}

/**
 * Vorbelegung aus dem Link der Landingpage, wie die Bestellstrecke:
 * `segment` hot = PV + Speicher, medium = PV ohne Speicher, cold = weder noch; `sm=mit` = Smart Meter vorhanden,
 * `sm=ohne` = Einbau über Metrify; `quelle=installateur` = Hinweis „Empfohlen von deinem Installateur“;
 * Zeitraffer-Werte (ab, zu, ziel, min) wie im Kunden-Link, nur wenn im Link vorhanden.
 */
export function vorbelegungAusUrl(search: string): Partial<KonfigZustand> {
  const q = new URLSearchParams(search);
  const { segment, sm } = ausUrl(search);
  const v: Partial<KonfigZustand> = {};
  if (segment) {
    v.pv = segment === 'cold' ? 'nein' : 'ja';
    v.speicher = segment === 'hot' ? 'ja' : 'nein';
  }
  if (sm) v.smartMeter = sm === 'mit' ? 'ja' : 'metrify';
  if (quelleAusUrl(search)) v.empfohlenVonInstallateur = true;

  const e = ausParams(search).einstellungen;
  const zeitraffer: ZeitrafferEinstellungen = {};
  if (q.has('ab')) zeitraffer.abfahrt = e.abfahrt;
  if (q.has('zu')) zeitraffer.rueckkehr = e.rueckkehr;
  if (q.has('ziel')) zeitraffer.zielAkku = e.zielAkku;
  if (q.has('min')) zeitraffer.minAkku = e.minAkku;
  if (Object.keys(zeitraffer).length) v.zeitraffer = zeitraffer;
  return angabenAusLink(q, v);
}

// ---------- Link zur Konfiguration (QR-Code auf dem Druckblatt) ----------

/** Grenzen der Regler, damit ein veränderter Link keine unsinnigen Werte einschleust. */
const LINK_GRENZEN = {
  hh: [1000, 9000], kwp: [3, 25], batkwh: [3, 20], km: [5000, 40000], heim: [0, 100], wpkwh: [500, 10000], pers: [1, 5],
} as const;
const LINK_TEXT_MAX = 60;
const LINK_GERAET: Record<GeraetFeld, string> = { pv: 'gpv', speicher: 'gbat', wp: 'gwp' };
const PREIS_EINGABE = /^\d{1,2}([.,]\d{1,2})?$/;

function wahl<T extends string>(roh: string | null, erlaubt: readonly T[]): T | undefined {
  return (erlaubt as readonly string[]).includes(roh ?? '') ? (roh as T) : undefined;
}

function zahlAusLink(q: URLSearchParams, key: keyof typeof LINK_GRENZEN): number | undefined {
  const roh = q.get(key);
  if (roh == null || roh.trim() === '') return undefined;
  const n = Number(roh);
  const [min, max] = LINK_GRENZEN[key];
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : undefined;
}

/** Nur gesetzte Werte übernehmen, damit die Vorbelegung nichts mit `undefined` überschreibt. */
function ohneLeere<T extends object>(o: T): Partial<T> {
  return Object.fromEntries(Object.entries(o).filter(([, w]) => w !== undefined)) as Partial<T>;
}

/** Liest die Angaben aus einem Link von `konfigLink`. Ausdrückliche Angaben gehen vor `segment` und `sm`. */
function angabenAusLink(q: URLSearchParams, basis: Partial<KonfigZustand>): Partial<KonfigZustand> {
  const jaNein = ['ja', 'nein'] as const;
  const plz = q.get('plz') ?? '';
  const ct = q.get('ct') ?? '';
  const gp = q.get('gp') ?? '';
  const v: Partial<KonfigZustand> = {
    ...basis,
    ...ohneLeere<Partial<KonfigZustand>>({
      plz: plzOk(plz) ? plz : undefined,
      stellplatz: wahl(q.get('stell'), jaNein),
      personen: zahlAusLink(q, 'pers'),
      haushaltKwh: zahlAusLink(q, 'hh'),
      pv: wahl(q.get('pv'), ['ja', 'plan', 'nein'] as const),
      kwp: zahlAusLink(q, 'kwp'),
      speicher: wahl(q.get('bat'), jaNein),
      speicherKwh: zahlAusLink(q, 'batkwh'),
      auto: wahl(q.get('ev'), ['ja', 'bald', 'nein'] as const),
      marke: wahl(q.get('marke'), MARKEN.map((m) => m.id)),
      markeAndere: q.get('markex')?.slice(0, LINK_TEXT_MAX),
      modell: wahl(q.get('modell'), MERCEDES_MODELLE.map((m) => m.id)),
      wallbox: wahl(q.get('wb'), jaNein),
      kmJahr: zahlAusLink(q, 'km'),
      anteilZuhause: zahlAusLink(q, 'heim'),
      hems: wahl(q.get('hems'), jaNein),
      hemsHersteller: q.get('hemsx')?.slice(0, LINK_TEXT_MAX),
      wp: wahl(q.get('wp'), jaNein),
      wpKwh: zahlAusLink(q, 'wpkwh'),
      smartMeter: wahl(q.get('zaehler'), ['metrify', 'ja', 'nein'] as const),
      wechsel: wahl(q.get('wechsel'), jaNein),
      ctEingabe: PREIS_EINGABE.test(ct) ? ct : undefined,
      grundpreisEingabe: PREIS_EINGABE.test(gp) ? gp : undefined,
    }),
  };
  const felder = (Object.keys(LINK_GERAET) as GeraetFeld[]).filter((f) => q.get(LINK_GERAET[f])?.trim());
  if (felder.length) {
    v.geraete = { ...START_ZUSTAND.geraete };
    for (const f of felder) v.geraete[f] = pruefeGeraet(f, (q.get(LINK_GERAET[f]) ?? '').slice(0, LINK_TEXT_MAX));
  }
  // Direkt ins Ergebnis nur, wenn alle Fragen beantwortet sind; sonst beginnt der Check vorn, mit den Angaben vorbelegt.
  if (q.get('ansicht') === 'ergebnis') {
    const voll = { ...START_ZUSTAND, ...v };
    if (SCHRITTE.every((s) => frageOk(voll, s))) { v.schritt = ERGEBNIS; v.weitester = ERGEBNIS; }
  }
  return v;
}

/**
 * Link, der den Konfigurator mit denselben Angaben öffnet (QR-Code auf dem Druckblatt).
 * Nur Angaben zum Haus, keine personenbezogenen Daten. Gegenstück: `vorbelegungAusUrl`.
 * Nicht im Link: das per Typenschild-Foto erkannte Modell (nur der Hersteller) und die Ansicht Monat/Jahr.
 * Der Link führt immer in den öffentlichen Endkunden-Konfigurator. Aus der Installateur-Variante trägt er die
 * Standard-Tarifwerte und den Hinweis „Empfohlen von deinem Installateur“.
 */
export function konfigLink(eingabe: KonfigZustand, origin: string, variante: Variante = 'kunde'): string {
  const vomInstallateur = variante === 'installateur';
  const z = vomInstallateur ? mitStandardtarif(eingabe) : eingabe;
  const q = new URLSearchParams();
  const setz = (key: string, wert: string | number | null | undefined) => {
    if (wert != null && wert !== '') q.set(key, String(wert));
  };
  if (z.empfohlenVonInstallateur || vomInstallateur) q.set('quelle', QUELLE_INSTALLATEUR);
  setz('plz', plzOk(z.plz) ? z.plz.trim() : '');
  setz('stell', z.stellplatz);
  setz('pers', z.personen);
  setz('hh', z.haushaltKwh);
  setz('pv', z.pv);
  if (pvAn(z)) { setz('kwp', z.kwp); setz(LINK_GERAET.pv, z.geraete.pv.name); }
  setz('bat', z.speicher);
  if (z.speicher === 'ja') { setz('batkwh', z.speicherKwh); setz(LINK_GERAET.speicher, z.geraete.speicher.name); }
  setz('ev', z.auto);
  if (hatAuto(z)) {
    setz('marke', z.marke);
    if (z.marke === 'other') setz('markex', z.markeAndere.trim());
    if (z.marke === 'mercedes') setz('modell', z.modell);
    setz('wb', z.wallbox);
    setz('km', z.kmJahr);
    setz('heim', z.anteilZuhause);
  }
  setz('hems', z.hems);
  if (z.hems === 'ja') setz('hemsx', z.hemsHersteller.trim());
  setz('wp', z.wp);
  if (z.wp === 'ja') { setz('wpkwh', z.wpKwh); setz(LINK_GERAET.wp, z.geraete.wp.name); }
  setz('zaehler', z.smartMeter);
  setz('wechsel', z.wechsel);
  setz('ct', z.ctEingabe.trim());
  setz('gp', z.grundpreisEingabe.trim());
  setz('ab', z.zeitraffer.abfahrt);
  setz('zu', z.zeitraffer.rueckkehr);
  setz('ziel', z.zeitraffer.zielAkku);
  setz('min', z.zeitraffer.minAkku);
  if (z.schritt === ergebnisIndex(variante)) q.set('ansicht', 'ergebnis');
  return `${origin.replace(/\/+$/, '')}/eyond-home/?${q.toString()}#konfigurator`;
}

/** Kurzer Kontext für den Energy Manager im Ergebnis. */
export function chatFokus(z: KonfigZustand, e: Ergebnis): string {
  const teile = [
    pvAn(z) ? `PV ${dezimal(z.kwp)} kWp${z.pv === 'plan' ? ' (geplant)' : ''}` : 'keine PV-Anlage',
    z.speicher === 'ja' ? `Heimspeicher ${dezimal(z.speicherKwh)} kWh` : 'kein Heimspeicher',
    hatAuto(z) ? `E-Auto ${fahrzeugName(z) || 'Marke offen'} (${e.fahrzeugStatus ? STATUS_LABEL[e.fahrzeugStatus] : 'offen'}), ${ganz(z.kmJahr)} km/Jahr` : 'kein E-Auto',
    `Haushalt ${ganz(z.haushaltKwh)} kWh/Jahr`,
    z.wp === 'ja' ? `Wärmepumpe ${ganz(z.wpKwh)} kWh/Jahr` : 'keine Wärmepumpe',
    z.hems === 'ja' ? `vorhandener Energiemanager${z.hemsHersteller.trim() ? ` (${z.hemsHersteller.trim()})` : ''}` : 'kein Energiemanager',
    `Smart Meter: ${z.smartMeter === 'ja' ? 'vorhanden' : z.smartMeter === 'metrify' ? 'Einbau über Metrify' : 'ohne'}`,
  ];
  const ergebnis = e.passtNicht
    ? 'Ergebnis: bidirektionales Laden passt gerade nicht.'
    : `Ergebnis: Autarkie ${prozent(e.vorher.autarkie)} heute, ${prozent(e.nachher.autarkie)} mit eyond Home, rund ${geld(e.ersparnisJahr)} Ersparnis pro Jahr${e.tarifAktiv ? ' mit eyond Stromtarif' : ''}.`;
  return `Konfigurator „Dein Home-Check“: ${teile.join(', ')}. ${ergebnis}`.slice(0, 600);
}
