/**
 * Bidi-Zeitraffer: ein Tag im Haus mit Bidi-Wallbox, eyond Energiemanager und Flex-Tarif, Stunde für Stunde.
 *
 * Vereinfachtes, erklärbares Modell für die Vorführung beim Kunden, keine Prognose:
 * - Das Auto lädt bevorzugt mit PV-Überschuss, sonst in den günstigsten Stunden vor der Abfahrt bis zum Wunschstand.
 * - In teuren Stunden (Preis über dem Tagesschnitt) versorgt das Auto das Haus (V2H), nie unter den Mindest-Akku.
 * - Ohne Wirkungsgradverluste und ohne Heimspeicher. Einspeisung ins Netz nur als PV-Überschuss.
 * - Der Tag ist eingeschwungen: Der Akku endet, wo er beginnt, damit der Vergleich fair ist.
 * Referenz: normale Wallbox mit festem Tarif (KONDITIONEN.vergleichCt), das Auto lädt sofort nach der Rückkehr.
 * Tarif: Der Flex-Preis folgt dem Verlauf des Beispieltags, im ungewichteten Tagesmittel kostet er genau den Arbeitspreis
 * des eyond Stromtarifs (KONDITIONEN.eyondCt). Der Grundpreis ist bei beiden gleich und fehlt deshalb in der Tagesrechnung.
 *
 * Mit `Einstellungen.anlage` (Werte aus dem Konfigurator) wird der Beispieltag auf die Anlage zugeschnitten:
 * - PV: Die Kurve des Beispieltags gehört zu REFERENZ.pvKwp (Winter 5, Sommer 10 kWp, siehe content/zeitraffer.ts)
 *   und wird linear auf pvKwp skaliert.
 * - Haus: Die Lastkurve steht für REFERENZ.hausKwhJahr (4.000 kWh) und wird linear auf hausKwhJahr skaliert.
 * - Auto: Die tägliche Fahrt ist autoKwhJahr / 365 (nur an Tagen, an denen das Auto wegfährt).
 * - bidi: false → das Auto versorgt das Haus nie (kein V2H), Laden bleibt smart.
 * - Heimspeicher (speicherKwh, bis SPEICHER_KW Leistung, verlustfrei): nimmt den PV-Überschuss, der nach dem Auto übrig
 *   bleibt, und deckt die Hauslast, bevor das Auto einspringt. Er lädt nie aus dem Netz und nie ins Auto.
 *   Die Referenz hat denselben Speicher, damit die Ersparnis nur Wallbox, eyond Energiemanager und Flex-Tarif zeigt.
 * - Alle Werte werden in ANLAGE_GRENZEN geklemmt. Ohne `anlage` rechnet das Modell exakt wie vorher.
 */
import { BEISPIELTAGE, type Beispieltag, type Saison } from '../content/zeitraffer';
import { KONDITIONEN } from './konditionen';

export type { Saison };

/** Beispielauto und Wallbox. NUR MOCK. */
export const AUTO = {
  kapazitaetKwh: 60,
  maxKw: 11,
  /** Tägliche Fahrt: etwa 80 km bei 15 kWh/100 km. */
  fahrtKwh: 12,
} as const;

/** Fester Tarif der Referenz in ct/kWh: der Vergleichstarif der Konditionen. */
export const FESTPREIS_CT = KONDITIONEN.vergleichCt;
/** Tagesmittel des Flex-Preises in ct/kWh: der Arbeitspreis des eyond Stromtarifs. */
export const FLEX_MITTEL_CT = KONDITIONEN.eyondCt;

/**
 * Ab wann der Zeitraffer Strom „teuer“ nennt: über dieser Schwelle (ct/kWh) teuer, bis einschließlich günstig.
 * Der Zeitraffer zeigt keine Strompreise in Cent, nur diese Stufe. Das Modell (V2H über dem Tagesmittel) bleibt unberührt.
 */
export const PREIS_SCHWELLE_CT = 30;

export type PreisStufe = 'teuer' | 'guenstig';

/** Qualitative Preisstufe einer Stunde: über PREIS_SCHWELLE_CT teuer, sonst günstig. */
export const preisStufe = (ct: number): PreisStufe => (ct > PREIS_SCHWELLE_CT ? 'teuer' : 'guenstig');

/** Klartext für die Bühne und die Schritte: „Strom ist gerade teuer“ bzw. „… günstig“. */
export const preisText = (ct: number): string => `Strom ist gerade ${preisStufe(ct) === 'teuer' ? 'teuer' : 'günstig'}`;

/**
 * Verschiebt einen Preisverlauf (ct/kWh) so, dass sein ungewichteter Mittelwert `zielCt` ist. Die Abstände zwischen den
 * Stunden bleiben erhalten, die Preise bleiben ganze Cent: Der Rundungsrest wird centweise auf die Stunden mit dem größten
 * Rundungsfehler verteilt (bei Gleichstand die früheren).
 */
export function aufTagesmittel(preise: readonly number[], zielCt: number): number[] {
  const versatz = zielCt - preise.reduce((a, b) => a + b, 0) / preise.length;
  const roh = preise.map((p) => p + versatz);
  const ganz = roh.map(Math.round);
  const rest = Math.round(zielCt * preise.length - ganz.reduce((a, b) => a + b, 0));
  const richtung = Math.sign(rest);
  const nachFehler = roh
    .map((r, i) => ({ i, fehler: Math.round((r - ganz[i]) * richtung * 1e6) }))
    .sort((a, b) => b.fehler - a.fehler || a.i - b.i);
  for (let k = 0; k < Math.abs(rest); k++) ganz[nachFehler[k].i] += richtung;
  return ganz;
}

/** Beispieltage mit dem Preisverlauf auf Tarifhöhe (Tagesmittel = FLEX_MITTEL_CT). */
const TAGE: Record<Saison, Beispieltag> = {
  winter: { ...BEISPIELTAGE.winter, preisCt: aufTagesmittel(BEISPIELTAGE.winter.preisCt, FLEX_MITTEL_CT) },
  sommer: { ...BEISPIELTAGE.sommer, preisCt: aufTagesmittel(BEISPIELTAGE.sommer.preisCt, FLEX_MITTEL_CT) },
};

/** Der Beispieltag einer Saison, wie ihn der Zeitraffer rechnet. */
export const beispieltag = (saison: Saison): Beispieltag => TAGE[saison];

/** Anlage aus dem Konfigurator, gleiche Felder wie `ZeitrafferAnlage` in lib/konfigurator.ts. */
export interface AnlageWerte {
  pvKwp: number;
  speicherKwh: number;
  hausKwhJahr: number;
  autoKwhJahr: number;
  bidi: boolean;
}

/** Wofür die Kurven der Beispieltage stehen (content/zeitraffer.ts). */
export const REFERENZ = {
  pvKwp: { winter: 5, sommer: 10 } as Record<Saison, number>,
  hausKwhJahr: 4000,
} as const;

/** Lade- und Entladeleistung des Heimspeichers in kW. NUR MOCK. */
export const SPEICHER_KW = 5;

export const ANLAGE_GRENZEN = {
  pvKwp: { min: 0, max: 30 },
  speicherKwh: { min: 0, max: 30 },
  hausKwhJahr: { min: 500, max: 15000 },
  /** Höchstens 36 kWh am Tag (60 % des Akkus), sonst reicht ein Tag nicht. */
  autoKwhJahr: { min: 0, max: 36 * 365 },
} as const;

export interface Einstellungen {
  saison: Saison;
  /** Fährt das Auto heute weg? Sonst steht es den ganzen Tag am Haus. */
  unterwegs: boolean;
  /** Volle Stunden. */
  abfahrt: number;
  rueckkehr: number;
  /** Prozent. */
  minAkku: number;
  zielAkku: number;
  /** Anlage aus dem Konfigurator. Ohne: der Beispieltag, wie er ist. */
  anlage?: AnlageWerte;
}

export const START: Einstellungen = { saison: 'winter', unterwegs: true, abfahrt: 7, rueckkehr: 17, minAkku: 30, zielAkku: 80 };

export interface Stunde {
  h: number;
  zuhause: boolean;
  preisCt: number;
  pvKw: number;
  hausKw: number;
  ladenKw: number;
  quelle: 'pv' | 'netz' | null;
  entladenKw: number;
  /** Heimspeicher: Laden aus PV, Entladen ins Haus und Stand in kWh am Ende der Stunde (ohne Speicher alles 0). */
  speicherLadenKw: number;
  speicherEntladenKw: number;
  speicherKwh: number;
  /** Netzbezug positiv, Einspeisung negativ. */
  netzKw: number;
  /** Akku in Prozent zu Beginn (nach einer Rückkehr schon ohne die Fahrt) und am Ende der Stunde. */
  akkuStart: number;
  akku: number;
  kostenCt: number;
  referenzCt: number;
}

export interface Tag {
  stunden: Stunde[];
  akkuBeiAbfahrt: number;
  zielErreicht: boolean;
  /** Alles in € für den ganzen Tag. */
  kosten: number;
  referenz: number;
  ersparnis: number;
  /** Ersparnis durch Flex-Tarif und smartes Laden, ohne das Auto als Stromquelle. */
  anteilFlex: number;
  /** Zusätzliche Ersparnis, weil das Auto das Haus versorgt. */
  anteilBidi: number;
  /** Kosten je Stunde (Index = Uhrzeit) in ct, wenn das Auto das Haus nicht versorgt: Grundlage der Anteile im Lauf des Tages. */
  kostenOhneBidiCt: number[];
}

const klemme = (n: number, lo: number, hi: number) => (Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo);

function bereinigeAnlage(a: AnlageWerte): AnlageWerte {
  const g = ANLAGE_GRENZEN;
  return {
    pvKwp: klemme(a.pvKwp, g.pvKwp.min, g.pvKwp.max),
    speicherKwh: klemme(a.speicherKwh, g.speicherKwh.min, g.speicherKwh.max),
    hausKwhJahr: klemme(a.hausKwhJahr, g.hausKwhJahr.min, g.hausKwhJahr.max),
    autoKwhJahr: klemme(a.autoKwhJahr, g.autoKwhJahr.min, g.autoKwhJahr.max),
    bidi: a.bidi !== false,
  };
}

export function bereinige(e: Einstellungen): Einstellungen {
  const abfahrt = Math.round(klemme(e.abfahrt, 4, 11));
  return {
    ...e,
    ...(e.anlage ? { anlage: bereinigeAnlage(e.anlage) } : {}),
    abfahrt,
    rueckkehr: Math.round(klemme(e.rueckkehr, Math.max(abfahrt + 1, 12), 23)),
    minAkku: klemme(e.minAkku, 0, 100),
    zielAkku: klemme(e.zielAkku, 0, 100),
  };
}

const kwh = (prozent: number) => (prozent / 100) * AUTO.kapazitaetKwh;
const prozent = (k: number) => (k / AUTO.kapazitaetKwh) * 100;

/** Lädt das Auto in Stunde h aus dem Netz? Ja, wenn h zu den günstigsten Stunden bis zur Abfahrt gehört, die es noch braucht. */
function netzLaden(tag: Beispieltag, h: number, abfahrt: number, fehltKwh: number): boolean {
  if (fehltKwh <= 0 || h >= abfahrt) return false;
  const rest = tag.preisCt.slice(h, abfahrt).sort((a, b) => a - b);
  const brauche = Math.ceil(fehltKwh / AUTO.maxKw - 1e-9);
  return brauche >= rest.length || tag.preisCt[h] <= rest[brauche - 1];
}

/** Der Beispieltag auf die Anlage zugeschnitten (ohne Anlage unverändert), dazu Fahrt, Speicher und Bidi. */
interface Rahmen {
  tag: Beispieltag;
  pvKw: number[];
  hausKw: number[];
  fahrtKwh: number;
  speicherKwh: number;
  bidi: boolean;
}

function rahmen(e: Einstellungen): Rahmen {
  const tag = TAGE[e.saison];
  const a = e.anlage;
  if (!a) return { tag, pvKw: tag.pvKw, hausKw: tag.hausKw, fahrtKwh: AUTO.fahrtKwh, speicherKwh: 0, bidi: true };
  const pvFaktor = a.pvKwp / REFERENZ.pvKwp[e.saison];
  const hausFaktor = a.hausKwhJahr / REFERENZ.hausKwhJahr;
  return {
    tag,
    pvKw: tag.pvKw.map((k) => k * pvFaktor),
    hausKw: tag.hausKw.map((k) => k * hausFaktor),
    fahrtKwh: a.autoKwhJahr / 365,
    speicherKwh: a.speicherKwh,
    bidi: a.bidi,
  };
}

interface Start { akku: number; speicher: number; refSpeicher: number }

function rechneTag(e: Einstellungen, r: Rahmen, start: Start, bidi: boolean): { stunden: Stunde[]; ende: Start } {
  const { tag } = r;
  const mittel = tag.preisCt.reduce((a, b) => a + b, 0) / tag.preisCt.length;
  let akku = start.akku;
  let speicher = start.speicher;
  let refSpeicher = start.refSpeicher;
  let refRest = 0;
  const stunden: Stunde[] = [];

  for (let h = 0; h < 24; h++) {
    const zuhause = !e.unterwegs || h < e.abfahrt || h >= e.rueckkehr;
    if (e.unterwegs && h === e.rueckkehr) {
      akku = Math.max(0, akku - prozent(r.fahrtKwh));
      refRest = r.fahrtKwh;
    }
    const akkuStart = akku;
    const preis = tag.preisCt[h];
    const pv = r.pvKw[h];
    const haus = r.hausKw[h];
    const ueberschuss = Math.max(0, pv - haus);
    const defizit = Math.max(0, haus - pv);

    let laden = 0;
    let quelle: Stunde['quelle'] = null;
    let entladen = 0;
    if (zuhause) {
      const platz = kwh(100 - akku);
      if (ueberschuss > 0 && platz > 0) {
        laden = Math.min(ueberschuss, AUTO.maxKw, platz);
        quelle = 'pv';
      } else {
        const fehlt = kwh(e.zielAkku - akku);
        if (netzLaden(tag, h, e.abfahrt, fehlt)) {
          laden = Math.min(AUTO.maxKw, fehlt, platz);
          quelle = 'netz';
        }
      }
    }
    // Heimspeicher: nimmt den PV-Rest nach dem Auto und deckt die Hauslast vor dem Auto.
    const pvRest = ueberschuss - (quelle === 'pv' ? laden : 0);
    const spLaden = Math.min(pvRest, SPEICHER_KW, r.speicherKwh - speicher);
    const spEntladen = Math.min(defizit, SPEICHER_KW, speicher);
    speicher += spLaden - spEntladen;
    const restDefizit = defizit - spEntladen;

    if (zuhause && bidi && laden === 0 && restDefizit > 0 && preis >= mittel) {
      const boden = h < e.abfahrt ? Math.max(e.minAkku, e.zielAkku) : e.minAkku;
      entladen = Math.min(restDefizit, AUTO.maxKw, Math.max(0, kwh(akku - boden)));
    }
    akku += prozent(laden - entladen);

    const netz = restDefizit - entladen + (quelle === 'netz' ? laden : 0) - (pvRest - spLaden);
    const kostenCt = netz > 0 ? netz * preis : netz * KONDITIONEN.einspeiseCt;

    const refLaden = Math.min(AUTO.maxKw, refRest);
    refRest -= refLaden;
    // Referenz-Speicher wie oben: PV-Rest nach dem Auto rein, nur die Hauslast raus.
    const refSpLaden = Math.min(Math.max(0, ueberschuss - refLaden), SPEICHER_KW, r.speicherKwh - refSpeicher);
    const refSpEntladen = Math.min(defizit, SPEICHER_KW, refSpeicher);
    refSpeicher += refSpLaden - refSpEntladen;
    const refNetz = haus + refLaden - pv + refSpLaden - refSpEntladen;
    const referenzCt = refNetz > 0 ? refNetz * FESTPREIS_CT : refNetz * KONDITIONEN.einspeiseCt;

    stunden.push({
      h, zuhause, preisCt: preis, pvKw: pv, hausKw: haus, ladenKw: laden, quelle, entladenKw: entladen,
      speicherLadenKw: spLaden, speicherEntladenKw: spEntladen, speicherKwh: speicher,
      netzKw: netz, akkuStart, akku, kostenCt, referenzCt,
    });
  }
  return { stunden, ende: { akku, speicher, refSpeicher } };
}

/** Rechnet den Tag so oft, bis Akku und Speicher am Ende dort stehen, wo sie morgens begannen (gleicher Tag immer wieder). */
function eingeschwungen(e: Einstellungen, r: Rahmen, bidi: boolean): Stunde[] {
  let start: Start = { akku: e.zielAkku, speicher: 0, refSpeicher: 0 };
  let lauf = rechneTag(e, r, start, bidi);
  for (let i = 0; i < 60; i++) {
    const { ende } = lauf;
    if (Math.abs(ende.akku - start.akku) < 0.01 && Math.abs(ende.speicher - start.speicher) < 0.01
      && Math.abs(ende.refSpeicher - start.refSpeicher) < 0.01) break;
    start = ende;
    lauf = rechneTag(e, r, start, bidi);
  }
  return lauf.stunden;
}

const summeEuro = (st: Stunde[], k: 'kostenCt' | 'referenzCt') => st.reduce((a, s) => a + s[k], 0) / 100;

export function simuliere(eingabe: Einstellungen): Tag {
  const e = bereinige(eingabe);
  const r = rahmen(e);
  const stunden = eingeschwungen(e, r, r.bidi);
  const ohneBidi = eingeschwungen(e, r, false);
  const kosten = summeEuro(stunden, 'kostenCt');
  const referenz = summeEuro(stunden, 'referenzCt');
  const kostenOhneBidi = summeEuro(ohneBidi, 'kostenCt');
  const akkuBeiAbfahrt = stunden[e.abfahrt].akkuStart;
  return {
    stunden,
    akkuBeiAbfahrt,
    zielErreicht: akkuBeiAbfahrt >= e.zielAkku - 0.01,
    kosten,
    referenz,
    ersparnis: referenz - kosten,
    anteilFlex: referenz - kostenOhneBidi,
    anteilBidi: kostenOhneBidi - kosten,
    kostenOhneBidiCt: ohneBidi.map((s) => s.kostenCt),
  };
}

/** Anteil des Hausverbrauchs des Tages in %, der nicht aus dem Netz kommt (PV direkt, Speicher oder Auto), ganze Prozent. */
export function autarkie(tag: Tag): number {
  let haus = 0;
  let netz = 0;
  for (const s of tag.stunden) {
    haus += s.hausKw;
    netz += Math.max(0, s.hausKw - s.pvKw - s.speicherEntladenKw - s.entladenKw);
  }
  return haus > 0 ? Math.round(klemme(((haus - netz) / haus) * 100, 0, 100)) : 0;
}

/**
 * Die Vorführung läuft von Mittag bis Mittag: Heimkehr, Abendspitze, Nacht, Abfahrt. So wächst die Ersparnis mit der
 * Geschichte. Ab Mitternacht gezählt läge Bidi morgens scheinbar hinten, weil die Referenz erst abends lädt.
 * Der Tag ist eingeschwungen, deshalb ist jede Startstunde gleich fair.
 * `p` ist die Position in der Vorführung (0 bis 24 Stunden ab TAG_BEGINN).
 */
export const TAG_BEGINN = 12;

/** Uhrzeit (0 bis 24) zur Position p. */
export const uhrBei = (p: number) => (klemme(p, 0, 24) + TAG_BEGINN) % 24;

/** Stunden in der Reihenfolge der Vorführung. */
export const reihenfolge = (tag: Tag): Stunde[] => [...tag.stunden.slice(TAG_BEGINN), ...tag.stunden.slice(0, TAG_BEGINN)];

export function stundeBei(tag: Tag, p: number): Stunde {
  return reihenfolge(tag)[Math.min(23, Math.floor(klemme(p, 0, 23.999)))];
}

/** Bis zur Position p aufgelaufene Ersparnis in €, innerhalb einer Stunde gleichmäßig verteilt. */
export function ersparnisBis(tag: Tag, p: number): number {
  return reihenfolge(tag).reduce((a, s, i) => a + ((s.referenzCt - s.kostenCt) / 100) * klemme(p - i, 0, 1), 0);
}

/**
 * Die bis zur Position p aufgelaufene Ersparnis, aufgeteilt wie `anteilFlex`/`anteilBidi`: Ihre Summe ist immer `ersparnisBis(tag, p)`,
 * am Ende des Tages sind es die Tageswerte.
 */
export function anteileBis(tag: Tag, p: number): { flex: number; bidi: number } {
  const ohneBidi = [...tag.kostenOhneBidiCt.slice(TAG_BEGINN), ...tag.kostenOhneBidiCt.slice(0, TAG_BEGINN)];
  return reihenfolge(tag).reduce((a, s, i) => {
    const anteil = klemme(p - i, 0, 1) / 100;
    return { flex: a.flex + (s.referenzCt - ohneBidi[i]) * anteil, bidi: a.bidi + (ohneBidi[i] - s.kostenCt) * anteil };
  }, { flex: 0, bidi: 0 });
}

/** Akku in Prozent an Position p, zwischen Stundenbeginn und -ende linear. */
export function akkuBei(tag: Tag, p: number): number {
  const i = Math.min(23, Math.floor(klemme(p, 0, 23.999)));
  const s = reihenfolge(tag)[i];
  return s.akkuStart + (s.akku - s.akkuStart) * klemme(p - i, 0, 1);
}

/** 0 = Tag, 1 = Nacht, mit je einer Stunde Dämmerung um Sonnenauf- und -untergang. */
export function dunkelheit(t: number, saison: Saison): number {
  const { aufgang, untergang } = BEISPIELTAGE[saison];
  const morgens = klemme(aufgang + 0.5 - t, 0, 1);
  const abends = klemme(t - (untergang - 0.5), 0, 1);
  return Math.max(morgens, abends);
}

/** Position der Sonne zwischen Auf- und Untergang (0 bis 1), null bei Nacht. */
export function sonnenstand(t: number, saison: Saison): number | null {
  const { aufgang, untergang } = BEISPIELTAGE[saison];
  return t < aufgang || t > untergang ? null : (t - aufgang) / (untergang - aufgang);
}

export function status(s: Stunde): string {
  if (!s.zuhause) return 'Unterwegs';
  if (s.entladenKw > 0) return 'Auto versorgt das Haus';
  if (s.ladenKw > 0) return s.quelle === 'pv' ? 'Lädt mit Sonnenstrom' : 'Lädt günstig aus dem Netz';
  return 'Steht bereit und wartet auf günstigen Strom';
}

/** Ein Schlüsselmoment für „Schritt für Schritt“: Position p wie im Zeitraffer (0 bis 24 ab TAG_BEGINN). */
export interface Moment {
  p: number;
  titel: string;
  text: string;
}

const zahl1 = (n: number) => n.toLocaleString('de-DE', { maximumFractionDigits: 1 });
const euro = (n: number) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const uhr = (h: number) => `${String(h % 24).padStart(2, '0')}:00`;
/** Position der vollen Stunde h in der Vorführung, plus Versatz innerhalb der Stunde. */
const posVon = (h: number, versatz = 0.5) => ((h - TAG_BEGINN + 24) % 24) + versatz;
const summe = (st: Stunde[], f: (s: Stunde) => number) => st.reduce((a, s) => a + f(s), 0);
const mitBidi = (e: Einstellungen) => e.anlage?.bidi !== false;

function mittag(tag: Tag, e: Einstellungen): Moment {
  const s = tag.stunden[TAG_BEGINN];
  const anlage = e.anlage ? `deine ${zahl1(e.anlage.pvKwp)} kWp` : 'deine PV-Anlage';
  const p = posVon(TAG_BEGINN);
  if (s.pvKw < 0.05) {
    return { p, titel: 'Mittag: Strom aus dem Netz', text: `Ohne Sonnenstrom kommt dein Strom mittags aus dem Netz, zum Flex-Preis. ${preisText(s.preisCt)}.` };
  }
  const ernte = `Über den ganzen Tag erntest du ${zahl1(summe(tag.stunden, (x) => x.pvKw))} kWh.`;
  if (s.ladenKw > 0 && s.quelle === 'pv') {
    return { p, titel: 'Mittag: Die Sonne lädt dein Auto', text: `Um 12 Uhr liefern ${anlage} ${zahl1(s.pvKw)} kW. ${zahl1(s.ladenKw)} kW davon fließen direkt in dein Auto. ${ernte}` };
  }
  const gefuellt = summe(tag.stunden.slice(0, TAG_BEGINN + 1), (x) => x.speicherLadenKw);
  if (gefuellt > 0.05) {
    const auto = s.zuhause ? 'Dein Auto ist schon voll' : 'Dein Auto ist unterwegs';
    return { p, titel: 'Mittag: Die Sonne füllt deinen Speicher', text: `Um 12 Uhr liefern ${anlage} ${zahl1(s.pvKw)} kW. ${auto}, also hat der Überschuss deinen Heimspeicher auf ${zahl1(s.speicherKwh)} kWh gefüllt, für den Abend. ${ernte}` };
  }
  const anteil = Math.round(Math.min(1, s.pvKw / Math.max(s.hausKw, 0.01)) * 100);
  const rest = s.netzKw < -0.05 ? ` Den Überschuss von ${zahl1(-s.netzKw)} kW speist du ins Netz ein.` : '';
  return { p, titel: 'Mittag: Die Sonne versorgt dein Haus', text: `Um 12 Uhr liefern ${anlage} ${zahl1(s.pvKw)} kW und decken ${anteil} % deines Verbrauchs.${rest} ${ernte}` };
}

function rueckkehr(tag: Tag, e: Einstellungen): Moment | null {
  if (!e.unterwegs) return null;
  const s = tag.stunden[e.rueckkehr];
  const fahrt = ((tag.akkuBeiAbfahrt - s.akkuStart) / 100) * AUTO.kapazitaetKwh;
  return {
    p: posVon(e.rueckkehr, 0.05),
    titel: 'Zurück zu Hause',
    text: `Um ${uhr(e.rueckkehr)} kommst du mit ${Math.round(s.akkuStart)} % Akku zurück, die Fahrt hat ${zahl1(fahrt)} kWh gebraucht. Statt sofort teuer zu laden, plant der eyond Energiemanager die günstigsten Stunden bis zu deiner Abfahrt.`,
  };
}

function abend(tag: Tag, e: Einstellungen): Moment {
  const abends = tag.stunden.slice(e.unterwegs ? Math.max(17, e.rueckkehr) : 17);
  const auto = summe(abends, (s) => s.entladenKw);
  const speicher = summe(abends, (s) => s.speicherEntladenKw);
  const spitze = abends.reduce((a, s) => (s.preisCt > a.preisCt ? s : a));
  const versorgt = abends.reduce((a, s) => (s.entladenKw + s.speicherEntladenKw > a.entladenKw + a.speicherEntladenKw ? s : a));
  const teuer = preisStufe(spitze.preisCt) === 'teuer'
    ? `Um ${uhr(spitze.h)} ist Strom gerade teuer.`
    : `Um ${uhr(spitze.h)} ist Strom am teuersten, aber noch günstig.`;
  const p = posVon(versorgt.h);
  if (auto > 0.05 && speicher > 0.05) {
    return { p, titel: 'Abend: Speicher und Auto versorgen dein Haus', text: `${teuer} Dein Speicher liefert ${zahl1(speicher)} kWh, dein Auto weitere ${zahl1(auto)} kWh, nie unter deinen Mindest-Akku von ${e.minAkku} %.` };
  }
  if (auto > 0.05) {
    return { p, titel: 'Abend: Dein Auto versorgt dein Haus', text: `${teuer} Dein Auto liefert ${zahl1(auto)} kWh ins Haus, statt dass du teuer einkaufst. Unter deinen Mindest-Akku von ${e.minAkku} % geht es nie.` };
  }
  if (speicher > 0.05) {
    const ohne = mitBidi(e) ? '' : ' Dein Auto versorgt das Haus nicht, dafür bräuchtest du eine bidirektionale Wallbox.';
    return { p, titel: 'Abend: Dein Speicher versorgt dein Haus', text: `${teuer} Dein Heimspeicher liefert ${zahl1(speicher)} kWh Sonnenstrom vom Tag.${ohne}` };
  }
  const grund = mitBidi(e) ? 'Dein Auto behält seinen Akku für morgen.' : 'Ohne Bidi kann dein Auto das Haus nicht versorgen.';
  return { p: posVon(spitze.h), titel: 'Abend: Teure Stunden abwarten', text: `${teuer} Der eyond Energiemanager lädt jetzt nicht, sondern wartet auf günstigere Stunden. ${grund}` };
}

function nacht(tag: Tag, e: Einstellungen): Moment {
  const netz = reihenfolge(tag).filter((s) => s.quelle === 'netz' && s.ladenKw > 0);
  if (netz.length === 0) {
    return { p: posVon((e.abfahrt + 21) % 24), titel: 'Nacht: Nichts zu tun', text: 'Dein Auto hat genug Energie für morgen, nachts muss nichts nachgeladen werden.' };
  }
  const geladen = summe(netz, (s) => s.ladenKw);
  const ct = summe(netz, (s) => s.ladenKw * s.preisCt) / geladen;
  const wann = preisStufe(ct) === 'guenstig'
    ? `Ab ${uhr(netz[0].h)} ist Strom gerade günstig.`
    : `Ab ${uhr(netz[0].h)} kommen die günstigsten Stunden bis zu deiner Abfahrt.`;
  return {
    p: posVon(netz[0].h),
    titel: 'Nacht: Günstig laden',
    text: `${wann} Dein Auto lädt ${zahl1(geladen)} kWh aus dem Netz, statt sofort nach der Rückkehr zum festen Tarif.`,
  };
}

function morgen(tag: Tag, e: Einstellungen): Moment {
  const akku = Math.round(tag.akkuBeiAbfahrt);
  const p = posVon(e.abfahrt, -0.05);
  if (!e.unterwegs) {
    return { p, titel: 'Morgen: Dein Auto ist bereit', text: `Dein Auto bleibt heute zu Hause und steht um ${uhr(e.abfahrt)} mit ${akku} % bereit, falls du doch los musst.` };
  }
  const ziel = tag.zielErreicht ? `Dein Wunsch von ${e.zielAkku} % ist erfüllt.` : `Dein Wunsch von ${e.zielAkku} % ist heute knapp verfehlt.`;
  return { p, titel: 'Morgen: Abfahrbereit', text: `Um ${uhr(e.abfahrt)} fährst du mit ${akku} % Akku los. ${ziel}` };
}

function fazit(tag: Tag, e: Einstellungen): Moment {
  const anteile = mitBidi(e) && tag.anteilBidi > 0.005
    ? ` ${euro(tag.anteilFlex)} durch Flex-Tarif und smartes Laden, ${euro(tag.anteilBidi)}, weil dein Auto das Haus versorgt.`
    : '';
  const selbst = `${autarkie(tag)} % deines Hausverbrauchs kommen nicht aus dem Netz.`;
  if (tag.ersparnis < 0.005) {
    return {
      p: 24,
      titel: 'Fazit: Dein Tag',
      text: `An diesem Tag lohnt sich der Flex-Tarif nicht: Du zahlst ${euro(Math.abs(tag.ersparnis))} mehr als mit festem Tarif, weil dein Haus abends teuren Strom braucht und das Auto kaum günstig laden muss. ${selbst}`,
    };
  }
  return {
    p: 24,
    titel: 'Fazit: Dein Tag',
    text: `Heute sparst du ${euro(tag.ersparnis)} gegenüber einer normalen Wallbox mit festem Tarif.${anteile} ${selbst}`,
  };
}

/** 5 bis 6 Schlüsselmomente des simulierten Tags in der Reihenfolge der Vorführung (Mittag bis Mittag), am Ende das Fazit. */
export function momente(tag: Tag, einstellungen: Einstellungen): Moment[] {
  const e = bereinige(einstellungen);
  const liste = [mittag(tag, e), rueckkehr(tag, e), abend(tag, e), nacht(tag, e), morgen(tag, e)].filter((m): m is Moment => m != null);
  return [...liste.sort((a, b) => a.p - b.p), fazit(tag, e)];
}
