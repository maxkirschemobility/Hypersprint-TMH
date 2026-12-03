/**
 * Konfigurator „Dein Home-Check“: Typen, Stammdaten, Startwerte und Fahrzeug-Hilfen.
 * Unterste Schicht der Konfigurator-Module, importiert keine anderen Teile von lib/konfigurator/.
 */
import type { Variante } from '../../content/konfigurator-texte';
import type { Category, Klasse } from '../kompatibilitaet/geraete';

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

// ---------- Fahrzeug ----------

export const markeZeile = (id: string | null) => MARKEN.find((m) => m.id === id) ?? null;
export const modellZeile = (id: string) => MERCEDES_MODELLE.find((m) => m.id === id) ?? null;
export const hatAuto = (z: Pick<KonfigZustand, 'auto'>) => z.auto === 'ja' || z.auto === 'bald';
export const pvAn = (z: Pick<KonfigZustand, 'pv'>) => z.pv === 'ja' || z.pv === 'plan';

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
