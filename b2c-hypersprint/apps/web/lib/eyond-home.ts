import { KONDITIONEN } from './konditionen';

/**
 * Logik der Endkunden-Landingpage /eyond-home/ (Offering-Design).
 * Segment-Hero aus den bisherigen sechs Endkunden-Landingpages (quick-landing, eyondhome-waerme),
 * Produktnamen an das Offering angeglichen (ChargeLine BiDi, eyond Energiemanager).
 */

export type Segment = 'hot' | 'medium' | 'cold';
export type SmStatus = 'mit' | 'ohne';

export interface HeroText {
  titel: string;
  unterzeile: string;
  /** Zusatz unter der Unterzeile, z. B. Smart-Meter-Hinweis bei sm=ohne. */
  hinweis?: string;
}

/** Hero des Originals (Offering Studio), wenn kein Segment übergeben wird. */
export const HERO_STANDARD: HeroText = {
  titel: 'Autarkie steigern und Stromkosten senken',
  unterzeile: 'eyond Home verbindet dein Haus und Fahrzeug zu einem intelligenten Energiesystem.',
};

const HERO_SEGMENT: Record<Segment, HeroText> = {
  hot: {
    titel: 'Dein Auto wird Teil deines Heimspeichers',
    unterzeile: 'Du hast schon PV und Speicher. Mit der ChargeLine BiDi und dem eyond Energiemanager nutzt du zusätzlich die Batterie deines E-Autos. Das hilft besonders im Winter und über Nacht.',
  },
  medium: {
    titel: 'Dein Solarstrom im Auto und zurück ins Haus',
    unterzeile: 'Du hast schon eine PV-Anlage. Mit der ChargeLine BiDi und dem eyond Energiemanager wird dein E-Auto zum Speicher, auch ohne Heimspeicher.',
  },
  cold: {
    titel: 'Die Wallbox, die mit deinem Zuhause wächst',
    unterzeile: 'Mit der ChargeLine BiDi lädst du zu Hause und bist bereit, dein Auto später als Speicher zu nutzen. PV und Speicher kannst du jederzeit ergänzen.',
  },
};

const HINWEIS_OHNE_SM = 'Für das System brauchst du einen Smart Meter. Unser Partner Metrify baut ihn kostenfrei für dich ein.';

const SEGMENTE: readonly Segment[] = ['hot', 'medium', 'cold'];

function istSegment(s: string | null | undefined): s is Segment {
  return !!s && (SEGMENTE as readonly string[]).includes(s);
}

/** Hero-Text je Segment; ohne gültiges Segment der Original-Hero. sm=ohne ergänzt den Smart-Meter-Hinweis. */
export function heroFuer(segment?: string | null, sm?: string | null): HeroText {
  if (!istSegment(segment)) return HERO_STANDARD;
  const basis = HERO_SEGMENT[segment];
  return sm === 'ohne' ? { ...basis, hinweis: HINWEIS_OHNE_SM } : basis;
}

/** Hero aus dem Query-String (?segment=hot|medium|cold&sm=mit|ohne). */
export function heroAusUrl(search: string): HeroText {
  const p = new URLSearchParams(search);
  return heroFuer(p.get('segment'), p.get('sm'));
}

/** Zahl im deutschen Format (Tausenderpunkt, Dezimalkomma). */
export function zahl(n: number): string {
  return new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(n);
}

/* ---------- Ersparnis-Teaser „Was ist für dich drin?“ ---------- */

export interface TeaserEingabe {
  /** Stromverbrauch Haus, kWh pro Jahr */
  hh: number;
  auto: boolean;
  /** PV-Anlage vorhanden (Standard: ja, 9 kWp wie im Original). */
  pv?: boolean;
  speicher?: boolean;
}

/** Feste Annahmen des Teasers wie im Original: 9 kWp PV, Mercedes-Benz GLC, 15.000 km, 80 % zu Hause, abends zu Hause, Smart Meter vorhanden. */
const T = { kwp: 9, pvErtragJeKwp: 950, speicherKwh: 10, km: 15000, verbrauchJe100: 18, anteilZuhause: 0.8, homeF: 0.6, v2hF: 0.9 } as const;

interface Variante { em: boolean; tarif: boolean; wallbox: boolean; bidi: boolean; p14a: boolean; basis: boolean }

/** Jährliche Nettokosten einer Variante (vereinfachte Übernahme des Jahresmodells aus dem Offering Studio). */
function nettoJahr(e: TeaserEingabe, v: Variante): number {
  const k = KONDITIONEN;
  const pvY = e.pv === false ? 0 : T.kwp * T.pvErtragJeKwp;
  const H = e.hh;
  const EV = e.auto ? Math.round((T.km * T.verbrauchJe100) / 100 * T.anteilZuhause) : 0;
  const sHH = e.speicher ? 0.35 * Math.min(1, T.speicherKwh / (H / 365 * 0.9)) : 0;
  let aHH = 0.3 + sHH;
  let eEV = (v.wallbox ? 0.2 : 0.1) * T.homeF;
  if (v.em) { aHH += 0.05; eEV = v.wallbox ? 0.6 * T.homeF + 0.1 : 0.25 * T.homeF + 0.05; }
  if (v.bidi && e.auto) aHH += (e.speicher ? 0.08 : 0.25) * T.v2hF;
  aHH = Math.min(aHH, 0.9);
  eEV = Math.min(eEV, 0.8);
  let selfH = aHH * H;
  let selfEV = eEV * EV;
  let self = selfH + selfEV;
  if (self > 0.8 * pvY && self > 0) { const f = 0.8 * pvY / self; selfH *= f; selfEV *= f; self = 0.8 * pvY; }
  const netz = H + EV - self;
  const einspeisung = Math.max(0, pvY - self);
  const preisCt = v.tarif ? k.eyondCt : k.vergleichCt;
  const energiekosten = netz * preisCt / 100;
  let bonus = 0;
  if (v.tarif && v.em) {
    if (e.speicher) bonus += k.bonusSpeicher * 12;
    if (e.auto && v.wallbox) bonus += EV * k.bonusAutoCt / 100;
  }
  bonus = Math.min(bonus, energiekosten);
  const grundpreis = v.tarif ? k.grundpreis : k.vergleichGrundpreis;
  const par14a = v.p14a && e.auto ? k.par14aYear : 0;
  const abo = v.em && !v.basis ? k.hemsMonat * 12 : 0;
  return energiekosten + grundpreis * 12 - bonus - par14a + abo - einspeisung * k.einspeiseCt / 100;
}

/** Mögliche Ersparnis pro Jahr in € (auf 50 € gerundet); null, wenn kein E-Auto oder keine Ersparnis. */
export function teaserErsparnis(e: TeaserEingabe): number | null {
  const vorher = nettoJahr(e, { em: false, tarif: false, wallbox: false, bidi: false, p14a: false, basis: true });
  const nachher = nettoJahr(e, { em: true, tarif: true, wallbox: e.auto, bidi: e.auto, p14a: e.auto, basis: false });
  const ersparnis = vorher - nachher;
  return e.auto && ersparnis > 0 ? Math.round(ersparnis / 50) * 50 : null;
}

/* ---------- Installateur vor Ort ---------- */

const PLZ_REGION: Record<string, string> = {
  '0': 'Leipzig', '1': 'Berlin', '2': 'Hamburg', '3': 'Hannover', '4': 'Dortmund',
  '5': 'Köln', '6': 'Frankfurt', '7': 'Stuttgart', '8': 'München', '9': 'Nürnberg',
};

/** Beispiel-Ort eines Partnerbetriebs zur Postleitzahl (Demo, nach erster Ziffer); null bei ungültiger Eingabe. */
export function partnerOrt(plz: string): string | null {
  const p = plz.trim();
  if (!/^\d{2,5}$/.test(p)) return null;
  return PLZ_REGION[p[0]] ?? null;
}

/* ---------- Übergabe Teaser → Konfigurator ---------- */

/** Name des Ereignisses, mit dem der Teaser seine Angaben an den Konfigurator übergibt. */
export const BESTAND_EVENT = 'eh-bestand';

const jn = (b: boolean) => (b ? 'ja' : 'nein') as 'ja' | 'nein';

/** Angaben aus dem Teaser (Stromverbrauch, PV, E-Auto) als Vorbelegung für den Konfigurator. */
export function vorbelegungAusTeaser(haushaltKwh: number, pv: boolean, auto: boolean) {
  return { haushaltKwh, pv: jn(pv), auto: jn(auto) };
}
