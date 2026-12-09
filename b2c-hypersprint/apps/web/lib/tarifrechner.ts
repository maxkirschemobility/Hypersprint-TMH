/**
 * Tarifrechner: Nettovorteil eines BiDi-Haushalts pro Jahr in drei Szenarien.
 *
 * Studien- und Marktwerte fremder Anbieter stammen aus der Recherche "11-preislogik-b2c-angebot" (Wiki, Stand 2026-11-27)
 * und dienen nur dem Vergleich. Tarif, Bonus und Gebühren von eyond kommen ausschließlich aus lib/konditionen.ts
 * (Arbeitsstand Offering Studio, 03.12.2026, Annahmen für den Nutzertest).
 * Jeder Wert trägt seine Einordnung (Fakt, Herstellerangabe, Schätzung, Annahme) und eine Quelle.
 * Die Szenarien sind eine Rechnung mit Spannweiten, keine Prognose und kein Versprechen.
 */
import { KONDITIONEN } from './konditionen';

export type Szenario = 'konservativ' | 'mittel' | 'optimistisch';
export const SZENARIEN: readonly Szenario[] = ['konservativ', 'mittel', 'optimistisch'];
export type Einordnung = 'Fakt' | 'Herstellerangabe' | 'Schätzung' | 'Annahme';

export interface Spanne { min: number; max: number }

export interface TarifInput {
  smartMeter: 'have' | 'none';
  auto: 'none' | 'other' | 'bidi';
  wallbox: 'none' | 'ac' | 'bidi-have' | 'bidi-want';
  /** Eigener Wert für die einmaligen Mehrkosten der BiDi-Wallbox gegenüber einer AC-Wallbox. null = Studienwerte. */
  mehrkostenEigen: number | null;
}

export const START_INPUT: TarifInput = { smartMeter: 'have', auto: 'bidi', wallbox: 'bidi-want', mehrkostenEigen: null };

export interface Posten {
  id: string;
  label: string;
  /** Pro Szenario eine Spanne in €/Jahr (negativ = Kosten). */
  werte: Record<Szenario, Spanne>;
  einordnung: Einordnung;
  quelle: string;
  hinweis?: string;
}

/** Brutto-Nutzen aus V2H/V2G pro Jahr. Quelle je Szenario siehe Recherche Abschnitt 4.1. */
export const NUTZEN: Record<Szenario, number> = { konservativ: 150, mittel: 350, optimistisch: 727 };
/** Einmalige Mehrkosten ggü. ungesteuertem Laden (FfE/ADAC): 2024 und 2030. */
const MEHRKOSTEN: Record<Szenario, Spanne> = {
  konservativ: { min: 2700, max: 5800 },
  mittel: { min: 1200, max: 3100 },
  optimistisch: { min: 1200, max: 1200 },
};
export const ABSCHREIBUNG_JAHRE = 10;
const MESSSTELLE: Record<Szenario, Spanne> = {
  konservativ: { min: 50, max: 100 },
  mittel: { min: 50, max: 50 },
  optimistisch: { min: 50, max: 50 },
};

const gleich = (v: number): Record<Szenario, Spanne> => ({
  konservativ: { min: v, max: v }, mittel: { min: v, max: v }, optimistisch: { min: v, max: v },
});

/** Hat der Haushalt alle Voraussetzungen für V2H/V2G (BiDi-Wallbox, BiDi-fähiges Auto, Smart Meter)? */
export function v2gMoeglich(i: TarifInput): boolean {
  return (i.wallbox === 'bidi-have' || i.wallbox === 'bidi-want') && i.auto === 'bidi' && i.smartMeter === 'have';
}

/** Fehlende Voraussetzungen als Klartext für die Anzeige. */
export function fehlt(i: TarifInput): string[] {
  const f: string[] = [];
  if (i.wallbox !== 'bidi-have' && i.wallbox !== 'bidi-want') f.push('eine bidirektionale Wallbox');
  if (i.auto !== 'bidi') f.push('ein bidirektionalfähiges E-Auto');
  if (i.smartMeter !== 'have') f.push('ein intelligentes Messsystem (Smart Meter)');
  return f;
}

export function posten(i: TarifInput): Posten[] {
  if (!v2gMoeglich(i)) return [];
  const p: Posten[] = [
    {
      id: 'nutzen',
      label: 'Nutzen aus V2H/V2G',
      werte: {
        konservativ: { min: NUTZEN.konservativ, max: NUTZEN.konservativ },
        mittel: { min: NUTZEN.mittel, max: NUTZEN.mittel },
        optimistisch: { min: NUTZEN.optimistisch, max: NUTZEN.optimistisch },
      },
      einordnung: 'Schätzung',
      quelle: 'Agora Verkehrswende 2025 (150 €), FfE für ADAC 2023 (350 €), Fraunhofer ISI/ISE für T&E 2024 (727 €, Obergrenze)',
      hinweis: 'Studien rechnen teils mit Strompreisen von 2021/22. Der Herstellerwert von 720 € (E.ON) ist nur ein Bonus-Deckel und steht deshalb nicht hier.',
    },
    {
      id: 'messstelle',
      label: 'Smart-Meter-Entgelt',
      werte: { konservativ: neg(MESSSTELLE.konservativ), mittel: neg(MESSSTELLE.mittel), optimistisch: neg(MESSSTELLE.optimistisch) },
      einordnung: 'Fakt',
      quelle: '§ 30 MsbG, Preisobergrenzen 30 bis 100 € pro Jahr (über Sekundärquellen, Gesetzestext nicht geprüft)',
    },
  ];
  if (i.wallbox === 'bidi-want') {
    const eigen = i.mehrkostenEigen;
    const proJahr = (s: Szenario): Spanne => eigen != null
      ? { min: -eigen / ABSCHREIBUNG_JAHRE, max: -eigen / ABSCHREIBUNG_JAHRE }
      : { min: -MEHRKOSTEN[s].max / ABSCHREIBUNG_JAHRE, max: -MEHRKOSTEN[s].min / ABSCHREIBUNG_JAHRE };
    p.push({
      id: 'hardware',
      label: `BiDi-Wallbox: Mehrkosten über ${ABSCHREIBUNG_JAHRE} Jahre verteilt`,
      werte: { konservativ: proJahr('konservativ'), mittel: proJahr('mittel'), optimistisch: proJahr('optimistisch') },
      einordnung: 'Schätzung',
      quelle: eigen != null ? 'Dein eigener Wert' : 'FfE für ADAC 2023: einmalige Mehrkosten 2.700 bis 5.800 € (2024) und 1.200 bis 3.100 € (2030)',
      hinweis: 'Einfache Verteilung ohne Zins. Mehrkosten gegenüber einer normalen AC-Wallbox, nicht der volle Wallbox-Preis.',
    });
  }
  return p;
}

function neg(s: Spanne): Spanne { return { min: -s.max, max: -s.min }; }

export function summe(ps: Posten[]): Record<Szenario, Spanne> {
  const out = {} as Record<Szenario, Spanne>;
  for (const s of SZENARIEN) {
    out[s] = ps.reduce((a, p) => ({ min: a.min + p.werte[s].min, max: a.max + p.werte[s].max }), { min: 0, max: 0 });
  }
  return out;
}

/** Weitere Effekte, die sich überschneiden oder nicht V2G-spezifisch sind. Werden bewusst NICHT in die Summe gerechnet. */
export interface Zusatz { id: string; label: string; spanne: Spanne; einordnung: Einordnung; quelle: string; hinweis: string }

export function zusaetze(i: TarifInput): Zusatz[] {
  const z: Zusatz[] = [];
  const steuerbar = i.wallbox !== 'none';
  const eAuto = i.auto !== 'none';
  z.push({
    id: 'dynamisch',
    label: 'Dynamischer Stromtarif',
    spanne: eAuto && steuerbar ? { min: 100, max: 400 } : { min: 20, max: 70 },
    einordnung: 'Schätzung',
    quelle: 'Neon/Naturstrom-Studie (Auftraggeber ist ein Tarifanbieter)',
    hinweis: eAuto && steuerbar
      ? 'Mit E-Auto und aktivem Lastmanagement. Überschneidet sich teilweise mit V2G und wird deshalb nicht addiert. Unabhängige Auswertungen widersprechen sich, ob sich dynamische Tarife lohnen.'
      : 'Ohne steuerbare Lasten. Unabhängige Auswertungen widersprechen sich, ob sich dynamische Tarife lohnen.',
  });
  if (steuerbar) {
    z.push({
      id: '14a',
      label: 'Netzentgelt-Rabatt nach § 14a EnWG (Modul 1)',
      spanne: { min: 110, max: 190 },
      einordnung: 'Fakt',
      quelle: 'BNetzA-Festlegung, Beträge je Netzbetreiber (über Ratgeberseiten)',
      hinweis: 'Gilt für steuerbare Verbrauchseinrichtungen wie eine Wallbox, unabhängig von bidirektionalem Laden. Genaue Beträge veröffentlicht dein Netzbetreiber.',
    });
    if (i.smartMeter === 'have') {
      z.push({
        id: '14a-modul3',
        label: 'Zusätzlich § 14a Modul 3 (zeitvariable Netzentgelte)',
        spanne: { min: 50, max: 250 },
        einordnung: 'Schätzung',
        quelle: 'Ratgeberseiten, nur mit Smart Meter',
        hinweis: 'Spanne ist eine Schätzung.',
      });
    }
  }
  return z;
}

/** Ansteckbonus am Markt, als Vergleich. Das ist ein Bonus und kein Nettovorteil. */
export interface Bonusmodell {
  id: string; anbieter: string; bedingung: string; quelle: string;
  /** Vergütung je ins Netz oder Haus zurückgespeister kWh in ct. Nur wenn aktuell ausgezahlt. */
  rueckspeisungCt?: number;
  /** Wallbox-Preis in € laut Anbieter (ohne Installation, außer im Hinweis genannt). */
  wallboxEuro?: number;
  wallboxHinweis?: string;
  /** Jahresbonus bei h Stunden Ansteckzeit pro Tag. */
  proJahr: (stundenProTag: number) => number;
}

const TAGE = 365;
const monat = (h: number) => (h * TAGE) / 12;

export const BONUSMODELLE: Bonusmodell[] = [
  {
    id: 'eon-bmw', anbieter: 'E.ON mit BMW', quelle: 'BMW Newsroom, 09.02.2026',
    bedingung: '24 ct je angesteckter Stunde (egal ob geladen wird), höchstens 60 € pro Monat. Dazu 40 ct je zurückgespeister kWh. Nur BMW Neue Klasse, PV nur als Volleinspeiser.',
    rueckspeisungCt: 40, wallboxEuro: 2095, wallboxHinweis: 'ohne Installation, 700 € Rabatt für die ersten 100 iX3-Kunden',
    proJahr: (h) => 12 * Math.min(60, monat(h) * 0.24),
  },
  {
    id: 'elli', anbieter: 'Elli (VW-Konzern)', quelle: 'pv magazine, 25.11.2026',
    bedingung: '24 ct je angesteckter Stunde, höchstens 60 € pro Monat, nur im ersten Vertragsjahr. Presse nennt teils "pro kWh", Stunde ist wahrscheinlicher. Vergütung für Rückspeisung (40 ct/kWh) nur "perspektivisch", deshalb nicht gerechnet.',
    wallboxEuro: 1995, wallboxHinweis: 'inkl. MwSt. und Versand',
    proJahr: (h) => 12 * Math.min(60, monat(h) * 0.24),
  },
  {
    id: 'mercedes', anbieter: 'Mercedes mit TMHE', quelle: 'Mercedes-Benz Media, Oktober 2026',
    bedingung: '11,75 ct je angesteckter Stunde, kein Deckel. Nur Haushalte ohne PV.',
    wallboxEuro: 1990, wallboxHinweis: 'erste 500 Kunden bis 03/2027, regulär 2.990 €, ohne Installation',
    proJahr: (h) => h * TAGE * 0.1175,
  },
  {
    id: 'octopus-ford', anbieter: 'Octopus mit Ford', quelle: 'Ford Presse, 09.02.2026',
    bedingung: '30 € pro Monat ab 300 Stunden Ansteckzeit, darunter kein Bonus. Dazu 18 ct/kWh Rabatt auf Ladestrom (nicht eingerechnet).',
    wallboxEuro: 4599, wallboxHinweis: 'Ambibox-Paket inkl. Installation (Vergleichsseite)',
    proJahr: (h) => (monat(h) >= 300 ? 360 : 0),
  },
  {
    id: 'tibber', anbieter: 'Tibber (Ladebonus)', quelle: 'tibber.com, 2026',
    bedingung: '7 ct je Stunde, höchstens 15 € pro Monat. Auszahlung nach 12 Monaten. Kein V2G, nur Laden.',
    proJahr: (h) => 12 * Math.min(15, monat(h) * 0.07),
  },
];

export function bonusVergleich(stundenProTag: number, entladeKwhProJahr = 0) {
  const h = Math.min(24, Math.max(0, Number.isFinite(stundenProTag) ? stundenProTag : 0));
  const kwh = Number.isFinite(entladeKwhProJahr) ? Math.max(0, entladeKwhProJahr) : 0;
  return BONUSMODELLE.map((m) => {
    const betrag = Math.round(m.proJahr(h));
    const rueckspeisung = m.rueckspeisungCt ? Math.round((kwh * m.rueckspeisungCt) / 100) : 0;
    const gesamt = betrag + rueckspeisung;
    /** Jahre, bis der Wallbox-Preis durch Bonus und Rückspeisung zurückkommt. Ohne Stromkosten, Verluste und Installation. */
    const amortisationJahre = m.wallboxEuro && gesamt > 0 ? m.wallboxEuro / gesamt : null;
    return { ...m, betrag, rueckspeisung, gesamt, amortisationJahre };
  });
}

/* ------------------------------------------------------------------ */
/* Ladestrom: eyond Stromtarif im Vergleich                            */
/* ------------------------------------------------------------------ */

/** Quelle aller eyond-Werte in diesem Rechner (lib/konditionen.ts). */
export const QUELLE_EYOND = 'Arbeitsstand Offering Studio, 03.12.2026';

/** Marktwert eines fremden Anbieters, nur als Vergleich: Arbeitspreis, mit dem E.ON den Bonus rechnet (ct/kWh). */
export const EON_CT = 32.97;

/** Bonus fürs Auto in ct je zu Hause geladener kWh. Wie im Konfigurator gibt es ihn nur mit Smart Meter. */
export const bonusCt = (smartMeter: LadeInput['smartMeter']): number => (smartMeter === 'have' ? KONDITIONEN.bonusAutoCt : 0);

export interface LadeInput {
  km: number;
  verbrauchKwhPro100km: number;
  /** Anteil des Ladestroms, der zu Hause gesteuert geladen wird (nur dafür gibt es den Bonus), in Prozent. */
  anteilSmart: number;
  smartMeter: 'have' | 'none';
}

/** Startwerte: Beispielhaushalt (Kleinwagen, 15.000 km im Jahr, alles zu Hause geladen). */
export const LADE_START: LadeInput = { km: 15000, verbrauchKwhPro100km: 13.8, anteilSmart: 100, smartMeter: 'have' };

const klemme = (n: number, lo: number, hi: number) => (Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo);

export function ladeKwh(i: LadeInput): number {
  return (klemme(i.km, 0, 200000) * klemme(i.verbrauchKwhPro100km, 0, 100)) / 100;
}

export interface Ladeangebot {
  id: string; anbieter: string; arbeitspreisCt: number;
  /** Ladestrom-Kosten pro Jahr in € nach Abzug von Rückerstattungen, ohne Grundpreis. */
  kosten: number;
  /** Einmalige laufende Zusatzkosten pro Jahr, z. B. Smart-Meter-Entgelt. */
  zusatz: number;
  einordnung: Einordnung; quelle: string; hinweis: string;
}

export function ladeangebote(i: LadeInput): Ladeangebot[] {
  const kwh = ladeKwh(i);
  const anteil = klemme(i.anteilSmart, 0, 100) / 100;
  const bonus = bonusCt(i.smartMeter);
  const K = KONDITIONEN;
  return [
    {
      id: 'normal', anbieter: 'Normaler Tarif (Vergleich)', arbeitspreisCt: K.vergleichCt,
      kosten: (kwh * K.vergleichCt) / 100, zusatz: 0, einordnung: 'Annahme',
      quelle: `${QUELLE_EYOND}: Vergleichstarif ${K.vergleichCt} ct/kWh und ${K.vergleichGrundpreis} € Grundpreis im Monat`,
      hinweis: 'Vergleichswert, kein konkreter Anbieter.',
    },
    {
      id: 'eyond', anbieter: 'eyond Stromtarif mit Bonus', arbeitspreisCt: K.eyondCt,
      kosten: (kwh * K.eyondCt) / 100 - (kwh * anteil * bonus) / 100,
      zusatz: i.smartMeter === 'have' ? K.meterJahr : 0, einordnung: 'Annahme',
      quelle: `${QUELLE_EYOND}: ${K.eyondCt} ct/kWh und ${K.grundpreis} € Grundpreis im Monat, Bonus ${K.bonusAutoCt} ct je zu Hause geladener kWh`,
      hinweis: i.smartMeter === 'have'
        ? `Bonus nur mit Smart Meter und eyond Energiemanager. Messkosten ${K.meterJahr} € im Jahr (Smart Meter über Metrify).`
        : 'Ohne Smart Meter gibt es keinen Bonus.',
    },
    {
      id: 'eon', anbieter: 'Vergleich am Markt: E.ON ÖkoStrom Home & Drive V2G', arbeitspreisCt: EON_CT,
      kosten: (kwh * EON_CT) / 100, zusatz: 0, einordnung: 'Herstellerangabe',
      quelle: 'BMW Newsroom 09.02.2026 (Arbeitspreis, mit dem E.ON den Bonus rechnet)',
      hinweis: 'Fremder Anbieter, nur zum Vergleich. Ohne Ansteckbonus und ohne Rückspeisevergütung, die stehen im Rechner "Nettovorteil BiDi". Nur mit BMW Neue Klasse.',
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Ohne BiDi starten, später upgraden                                  */
/* ------------------------------------------------------------------ */

export interface UpgradeInput {
  lade: LadeInput;
  auto: 'other' | 'bidi';
  mehrkostenEigen: number | null;
}

export interface UpgradeErgebnis {
  /** Ersparnis des eyond Stromtarifs mit Bonus ggü. dem normalen Tarif (Vergleich) pro Jahr, nach Smart-Meter-Messkosten. */
  basis: number;
  /** Zusätzlicher Effekt eines Upgrades je Szenario, null wenn das Auto nicht BiDi-fähig ist. */
  upgrade: Record<Szenario, Spanne> | null;
  /** Aufschlüsselung des Upgrades. */
  upgradePosten: Posten[];
}

export function upgrade(u: UpgradeInput): UpgradeErgebnis {
  const l = ladeangebote(u.lade);
  const normal = l.find((x) => x.id === 'normal')!;
  const eyond = l.find((x) => x.id === 'eyond')!;
  const basis = normal.kosten - eyond.kosten - eyond.zusatz;
  if (u.auto !== 'bidi') return { basis, upgrade: null, upgradePosten: [] };

  // Messstellenentgelt ist in der Basis schon enthalten (wenn Smart Meter da ist) und wird nicht doppelt gerechnet.
  const bidi = posten({ smartMeter: 'have', auto: 'bidi', wallbox: 'bidi-want', mehrkostenEigen: u.mehrkostenEigen }).filter((p) => p.id !== 'messstelle');
  const ps: Posten[] = [...bidi];
  if (u.lade.smartMeter === 'none') {
    const kwh = ladeKwh(u.lade);
    const anteil = klemme(u.lade.anteilSmart, 0, 100) / 100;
    const plus = (kwh * anteil * (bonusCt('have') - bonusCt('none'))) / 100 - KONDITIONEN.meterJahr;
    ps.unshift({
      id: 'smartmeter-nachruesten', label: 'Smart Meter nachrüsten: Bonus minus Messkosten',
      werte: gleich(plus), einordnung: 'Annahme',
      quelle: `${QUELLE_EYOND}: Bonus ${KONDITIONEN.bonusAutoCt} ct je zu Hause geladener kWh nur mit Smart Meter, Messkosten ${KONDITIONEN.meterJahr} € im Jahr`,
    });
  }
  return { basis, upgrade: summe(ps), upgradePosten: ps };
}

/* ------------------------------------------------------------------ */
/* Fremdes HEMS mit dynamischem Tarif                                  */
/* ------------------------------------------------------------------ */

export const HEMS_FREMD = {
  aboBasis: 48,
  aboPremium: 72,
  hardware: { min: 699, max: 699 } as Spanne,
} as const;

export interface HemsInput { abo: 'basic' | 'premium'; eAutoSteuerbar: boolean }

export interface HemsErgebnis {
  nutzen: Spanne; kostenProJahr: Spanne; netto: Spanne; einmalig: Spanne;
}

/** Fremd-HEMS (Beispiel Solar Manager) plus dynamischer Tarif eines Drittanbieters, ohne eyond. */
export function hemsFremd(h: HemsInput): HemsErgebnis {
  const nutzen: Spanne = h.eAutoSteuerbar ? { min: 100, max: 400 } : { min: 20, max: 70 };
  const abo = h.abo === 'premium' ? HEMS_FREMD.aboPremium : HEMS_FREMD.aboBasis;
  const kostenProJahr: Spanne = {
    min: abo + HEMS_FREMD.hardware.min / ABSCHREIBUNG_JAHRE,
    max: abo + HEMS_FREMD.hardware.max / ABSCHREIBUNG_JAHRE,
  };
  return {
    nutzen, kostenProJahr, einmalig: HEMS_FREMD.hardware,
    netto: { min: nutzen.min - kostenProJahr.max, max: nutzen.max - kostenProJahr.min },
  };
}
