/** Konfigurator: Vorbelegung aus der URL und Link zur Konfiguration (QR-Code auf dem Druckblatt). */
import type { Variante } from '../../content/konfigurator-texte';
import { ausUrl, quelleAusUrl } from '../segment';
import { homeCheckLink } from '../homeCheck';
import { QUELLE_INSTALLATEUR, ausParams } from '../kundenlink';
import { plzOk } from './format';
import { ERGEBNIS, SCHRITTE, ergebnisIndex, frageOk } from './fragen';
import { pruefeGeraet } from './geraete';
import {
  MARKEN, MERCEDES_MODELLE, START_ZUSTAND, hatAuto, mitStandardtarif, pvAn,
  type GeraetFeld, type KonfigZustand, type ZeitrafferEinstellungen,
} from './zustand';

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
      // Ältere Links kennen noch „nein“ (ohne Smart Meter); eyond Home setzt ihn voraus, das heißt heute Einbau in Eigenregie.
      smartMeter: q.get('zaehler') === 'nein' ? 'selbst' : wahl(q.get('zaehler'), ['ja', 'metrify', 'selbst'] as const),
      wechsel: wahl(q.get('wechsel'), jaNein),
      tarifArt: wahl(q.get('tarifart'), ['fest', 'dynamisch'] as const),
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
  if (z.tarifArt === 'dynamisch') setz('tarifart', z.tarifArt);
  setz('ct', z.ctEingabe.trim());
  setz('gp', z.grundpreisEingabe.trim());
  setz('ab', z.zeitraffer.abfahrt);
  setz('zu', z.zeitraffer.rueckkehr);
  setz('ziel', z.zeitraffer.zielAkku);
  setz('min', z.zeitraffer.minAkku);
  if (z.schritt === ergebnisIndex(variante)) q.set('ansicht', 'ergebnis');
  return `${origin.replace(/\/+$/, '')}${homeCheckLink(q.toString())}`;
}
