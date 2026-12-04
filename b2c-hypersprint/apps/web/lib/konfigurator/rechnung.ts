/**
 * Konfigurator: Rechenmodell 1:1 aus dem Offering Studio (`model()` und `compute()`), vereinfachtes Jahresmodell
 * ohne Lastprofile, kein Kauf- oder Ersparnisversprechen. Preise, Tarif und Bonus kommen ausschließlich aus lib/konditionen.ts.
 */
import { TEXTE, type Variante } from '../../content/konfigurator-texte';
import { KONDITIONEN } from '../konditionen';
import { dezimal, ganz, geld, monateZwischen, prozent, tarifFenster } from './format';
import { frageOk, schritteFuer, type Schritt } from './fragen';
import { steuerbar } from './geraete';
import {
  AUTO_KWH_JE_100KM, PV_ERTRAG_KWH_JE_KWP, STATUS_LABEL, fahrzeugName, fahrzeugStatus, hatAuto, mitStandardtarif, pvAn, smartMeterAnnahme,
  type FahrzeugStatus, type GeraetFeld, type Grund, type KonfigZustand, type SmartMeter, type ZeitrafferAnlage, smartMeterNoetig,
} from './zustand';

// ---------- Rechenmodell ----------

interface Rechenbasis extends Omit<KonfigZustand, 'smartMeter'> {
  /** Antwort der Smart-Meter-Frage, solange offen die Annahme `smartMeterAnnahme`. */
  smartMeter: SmartMeter;
  /** Heutiger Arbeitspreis ct/kWh und Grundpreis €/Monat (Eingabe oder Vergleichswert). */
  ct: number;
  grundpreisHeute: number;
  speicherSteuerbar: boolean;
  wpSteuerbar: boolean;
}

interface Optionen {
  em: boolean; tarif: boolean; wallboxNeu: boolean; bidi: boolean; vergleich?: boolean; par14a: boolean;
  /** Einspeisevergütung in `netto` abziehen (nur Installateur-Rechnung; Kund:innen bekommen sie unverändert weiter). */
  einspeisung: boolean;
  /** Smart-Meter-Messkosten auch ohne eyond Tarif (Installateur-Variante, Option 1 mit Smart Meter über Metrify). */
  smartMeterOhneTarif?: boolean;
}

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
  /** Jährliche Nettokosten: Rechnung − §14a + Gebühren, in der Installateur-Rechnung zusätzlich − Einspeisevergütung. */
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

  // Bonus nur mit aktivem eyond Tarif und Energiemanager (ein Smart Meter ist Voraussetzung für eyond Home). Kein Bonus für die PV-Anlage selbst.
  let teile = { speicher: 0, wp: 0, auto: 0 };
  if (opt.tarif && opt.em) {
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
  // Messkosten nur, wenn ein Smart Meter nötig ist: mit eyond Tarif (Kunde ohne Tarif = nur Hardware, kein Smart Meter).
  const smartMeterJahr = !opt.vergleich && (opt.tarif || opt.smartMeterOhneTarif) && s.smartMeter === 'metrify' ? K.meterJahr : 0;
  const einspeiseErloes = (einspeisung * K.einspeiseCt) / 100;
  const rechnung = arbeitskosten + grundpreisMonat * 12 - bonusEuro;
  const bonusKwh = preisCt > 0 ? bonusEuro / (preisCt / 100) : 0;

  return {
    last, haus, haushalt, wp, ev, pvErtrag,
    eigen, eigenHaus, eigenHaushalt, eigenWp, eigenEv, autarkie: last ? eigen / last : 0,
    netz, netzHaushalt, netzWp, netzEv, einspeisung, einspeiseErloes,
    preisCt, grundpreisMonat, arbeitskosten, bonusTeile: teile, bonusKwh, bonusEuro, bonusRoh, gedeckelt: bonusRoh > bonusEuro + 0.01,
    par14a, rechnung, gebuehrHems, smartMeterJahr, bezahlteKwh: Math.max(0, netz - bonusKwh),
    netto: rechnung - par14a + gebuehrHems + smartMeterJahr - (opt.einspeisung ? einspeiseErloes : 0),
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
    smartMeter: smartMeterAnnahme(z),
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

/**
 * Statuszeile ganz oben im Kunden-Ergebnis, wenn bidirektionales Laden grundsätzlich passt (`gruende` leer):
 * kompatibel, Fahrzeug bald freigegeben, Fahrzeugmodell in Prüfung oder ein vorhandenes Gerät laut Liste nicht kompatibel.
 */
export type SetupStatus = 'kompatibel' | 'fahrzeugBald' | 'fahrzeugPruefen' | 'geraetPruefen';

export function setupStatus(z: KonfigZustand): SetupStatus {
  const status = fahrzeugStatus(z);
  if (status === 'soon') return 'fahrzeugBald';
  if (status === 'check') return 'fahrzeugPruefen';
  const vorhanden = (feld: GeraetFeld, da: boolean) => da && z.geraete[feld].klasse === 'nicht-kompatibel';
  if (vorhanden('pv', pvAn(z)) || vorhanden('speicher', z.speicher === 'ja') || vorhanden('wp', z.wp === 'ja')) return 'geraetPruefen';
  return 'kompatibel';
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
    smartMeterNoetig(z, variante)
      ? { label: 'Smart Meter', relevant: true, stand: b.smartMeter === 'ja' ? 'pruefen' : 'neu', text: b.smartMeter === 'ja'
        ? t.smartMeterJa
        : b.smartMeter === 'metrify' ? t.smartMeterMetrify : t.smartMeterSelbst }
      : { label: 'Smart Meter', relevant: false, stand: 'fehlt', text: t.smartMeterOhneTarif ?? '' },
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
  return rechne(eingabe, heute, variante, variante === 'installateur');
}

/**
 * Kern von `berechne`. `einspeisung`: Einspeisevergütung in den Nettokosten. Im Kunden-Ergebnis nicht (die EEG-Vergütung
 * bekommen Kund:innen weiter, Feedback 20261204T072439-7db441), in der Installateur-Rechnung wie bisher.
 */
function rechne(eingabe: KonfigZustand, heute: Date, variante: Variante, einspeisung: boolean): Ergebnis {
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

  const smartMeterOhneTarif = variante === 'installateur';
  const vorher = jahresmodell(b, { em: z.hems === 'ja', tarif: false, wallboxNeu: false, bidi: false, vergleich: true, par14a: z.wallbox === 'ja', einspeisung });
  const physisch = jahresmodell(b, { em: true, tarif: false, wallboxNeu: true, bidi: bidiRechnung, par14a: true, smartMeterOhneTarif, einspeisung });
  const nachher = jahresmodell(b, { em: true, tarif: tarifAktiv, wallboxNeu: true, bidi: bidiRechnung, par14a: true, smartMeterOhneTarif, einspeisung });
  const mitTarif = tarifAktiv ? nachher : jahresmodell(b, { em: true, tarif: true, wallboxNeu: true, bidi: bidiRechnung, par14a: true, einspeisung });

  const ersparnisJahr = vorher.netto - nachher.netto;
  const xVorher = vorher.netto + vorher.par14a;
  const xPhysisch = physisch.netto - physisch.gebuehrHems - physisch.smartMeterJahr + physisch.par14a;
  const xNachher = nachher.netto - nachher.gebuehrHems - nachher.smartMeterJahr + nachher.par14a + nachher.bonusEuro;
  const bruecke = {
    eigenverbrauch: xVorher - xPhysisch, tarif: xPhysisch - xNachher, bonus: nachher.bonusEuro,
    par14a: nachher.par14a - vorher.par14a, gebuehr: nachher.gebuehrHems, smartMeter: nachher.smartMeterJahr,
  };
  // Ein neuer Smart Meter (Metrify oder Eigenregie) läuft erst nach dem Einbau, in der Regel nach 6 bis 8 Wochen.
  const smartMeterVerzug = b.smartMeter === 'ja' ? 0 : 2 / 12;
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

/** Kennzahlen einer Option im Installateur-Ergebnis, jeweils gegenüber dem bisherigen Setup mit Grundversorgung. */
export interface InstallateurOption {
  ersparnisJahr: number;
  ersparnisErstesJahr: number;
  autarkie: number;
  amortisationJahre: number | null;
  /** Bonus pro Jahr (nur mit eyond Stromtarif), schon in der Ersparnis enthalten. */
  bonusJahr: number;
}

export interface InstallateurVergleich {
  /** Annahme Grundversorgung: Arbeitspreis ct/kWh und Grundpreis € pro Monat (lib/konditionen.ts). */
  basis: { ct: number; grundpreis: number };
  /** Autarkie heute, im bisherigen Setup. */
  autarkieHeute: number;
  /** Option 1: ChargeLine BiDi + eyond Energiemanager, ohne Tarifwechsel. */
  hardware: InstallateurOption;
  /** Option 2 (Add-on): zusätzlich eyond Stromtarif mit Bonus, Wechsel wie in der Kunden-Variante. */
  mitTarif: InstallateurOption;
  /** Zusätzliche Ersparnis pro Jahr durch den Tarif (Option 2 − Option 1), in ganzen Euro passend zu den Anzeigewerten. */
  mehrProJahr: number;
  /** Spätester Lieferbeginn im eyond Stromtarif (YYYY-MM). */
  tarifGrenze: string;
}

const alsOption = (e: Ergebnis): InstallateurOption => ({
  ersparnisJahr: e.ersparnisJahr, ersparnisErstesJahr: e.ersparnisErstesJahr, autarkie: e.nachher.autarkie,
  amortisationJahre: e.amortisationJahre, bonusJahr: e.tarifAktiv ? e.nachher.bonusEuro : 0,
});

/**
 * Installateur-Ergebnis: zwei Optionen gegenüber dem bisherigen Setup mit Grundversorgung (Standardtarif als Annahme).
 * Option 2 rechnet mit derselben Tarif-Logik wie die Kunden-Variante bei „Wechsel: ja“ (eyond Stromtarif, Bonus,
 * Wechselfenster). Tarifangaben des Kunden zählen in keiner Option.
 */
export function installateurOptionen(eingabe: KonfigZustand, heute: Date = new Date()): InstallateurVergleich {
  const hardware = berechne(eingabe, heute, 'installateur');
  // Variante „kunde“ nur für die Rechnung: sie übernimmt `wechsel: 'ja'`, die Installateur-Variante setzt ihn zurück.
  const mitTarif = rechne({ ...mitStandardtarif(eingabe), wechsel: 'ja' }, heute, 'kunde', true);
  return {
    basis: { ct: K.vergleichCt, grundpreis: K.vergleichGrundpreis },
    autarkieHeute: hardware.vorher.autarkie,
    hardware: alsOption(hardware),
    mitTarif: alsOption(mitTarif),
    mehrProJahr: Math.round(mitTarif.ersparnisJahr) - Math.round(hardware.ersparnisJahr),
    tarifGrenze: mitTarif.tarifGrenze,
  };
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
const SMART_METER_KURZ: Record<SmartMeter, string> = { ja: 'vorhanden', metrify: 'Einbau über Metrify', selbst: 'Einbau in Eigenregie' };

/** Kurzer Kontext für den Energy Manager im Ergebnis. */
export function chatFokus(z: KonfigZustand, e: Ergebnis): string {
  const teile = [
    pvAn(z) ? `PV ${dezimal(z.kwp)} kWp${z.pv === 'plan' ? ' (geplant)' : ''}` : 'keine PV-Anlage',
    z.speicher === 'ja' ? `Heimspeicher ${dezimal(z.speicherKwh)} kWh` : 'kein Heimspeicher',
    hatAuto(z) ? `E-Auto ${fahrzeugName(z) || 'Marke offen'} (${e.fahrzeugStatus ? STATUS_LABEL[e.fahrzeugStatus] : 'offen'}), ${ganz(z.kmJahr)} km/Jahr` : 'kein E-Auto',
    `Haushalt ${ganz(z.haushaltKwh)} kWh/Jahr`,
    z.wp === 'ja' ? `Wärmepumpe ${ganz(z.wpKwh)} kWh/Jahr` : 'keine Wärmepumpe',
    z.hems === 'ja' ? `vorhandener Energiemanager${z.hemsHersteller.trim() ? ` (${z.hemsHersteller.trim()})` : ''}` : 'kein Energiemanager',
    `Smart Meter: ${smartMeterNoetig(z) ? SMART_METER_KURZ[smartMeterAnnahme(z)] : 'nicht nötig ohne Tarifwechsel'}`,
  ];
  const ergebnis = e.passtNicht
    ? 'Ergebnis: bidirektionales Laden passt gerade nicht.'
    : `Ergebnis: Autarkie ${prozent(e.vorher.autarkie)} heute, ${prozent(e.nachher.autarkie)} mit eyond Home, rund ${geld(e.ersparnisJahr)} Ersparnis pro Jahr${e.tarifAktiv ? ' mit eyond Stromtarif' : ''}.`;
  return `Konfigurator „Dein Home-Check“: ${teile.join(', ')}. ${ergebnis}`.slice(0, 600);
}
