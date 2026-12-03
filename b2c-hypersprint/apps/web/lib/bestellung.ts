/**
 * Bestellstrecke (/bestellung/): von der Landingpage bis zur Anfrage beim Installateur.
 * Schritte und Pflichtfelder laut Umsetzungspaket „Endkunden Wärme-Segmente“ (Entwurf 02.12.2026).
 * Alle Eingaben landen im Kundenpassport. Prototyp: nichts wird gespeichert oder versendet.
 */
import { PARTNER_MOCK, type Partner } from '../content/bestellung';
import { PREISE } from './preise';
import { KONDITIONEN } from './konditionen';

export type Segment = 'hot' | 'medium' | 'cold';
export type SmartMeterVariante = 'mit' | 'ohne';
type JaNein = 'ja' | 'nein' | '';

export const SCHRITTE = ['plz', 'objekt', 'fotos', 'check', 'angebot', 'simulation', 'installateur', 'kontakt'] as const;
export type Schritt = (typeof SCHRITTE)[number] | 'danke';

export const SCHRITT_TITEL: Record<Schritt, string> = {
  plz: 'Start', objekt: 'Dein Haus', fotos: 'Fotos', check: 'Was ist schon da?', angebot: 'Deine Empfehlung',
  simulation: 'Was es dir bringt', installateur: 'Installateur', kontakt: 'Anfrage', danke: 'Fertig',
};

export interface Passport {
  segment: Segment | null;
  smartMeterVariante: SmartMeterVariante | null;
  plz: string;
  objekt: { wohnsituation: string; eigentum: string; strom: string; installationsort: string; stellplatz: JaNein };
  fotos: { installationsort: string | null; zaehlerschrank: string | null };
  check: {
    smartMeter: 'ja' | 'nein' | 'unbekannt' | '';
    pv: JaNein; pvKwp: string;
    speicher: JaNein; speicherKwh: string;
    wallbox: JaNein; wallboxBidi: 'ja' | 'nein' | 'unbekannt' | '';
    hems: JaNein;
    verbrauchKwh: string;
    fahrzeugBidi: 'ja' | 'nein' | 'geplant' | 'unbekannt' | '';
    standzeitStunden: string;
  };
  /** Per Typenschild-Foto erkannte Geräte je Feld im Schritt „Was ist schon da?“ (z. B. pv → „SMA Sunny Tripower 8.0“). */
  ausFoto: Partial<Record<'pv' | 'speicher' | 'wallbox' | 'smartMeter', string>>;
  installateur: string | null;
  kontakt: { vorname: string; nachname: string; email: string; telefon: string; adresse: string };
  einwilligungen: { weitergabe: boolean; vertrag: boolean; newsletter: boolean; werbung: boolean };
}

const SEGMENTE: readonly Segment[] = ['hot', 'medium', 'cold'];
const VARIANTEN: readonly SmartMeterVariante[] = ['mit', 'ohne'];

/** Segment und Smart-Meter-Variante aus dem Link der Landingpage (?segment=hot&sm=mit). */
export function ausUrl(search: string): { segment: Segment | null; sm: SmartMeterVariante | null } {
  const q = new URLSearchParams(search);
  const s = q.get('segment');
  const sm = q.get('sm');
  return {
    segment: (SEGMENTE as readonly string[]).includes(s ?? '') ? (s as Segment) : null,
    sm: (VARIANTEN as readonly string[]).includes(sm ?? '') ? (sm as SmartMeterVariante) : null,
  };
}

/** Wer den Kunden geschickt hat (?quelle=installateur aus dem Kunden-Link im Zeitraffer), sonst null. */
export function quelleAusUrl(search: string): 'installateur' | null {
  return new URLSearchParams(search).get('quelle') === 'installateur' ? 'installateur' : null;
}

/** Leerer Passport, vorbelegt mit dem, was das Segment über das Haus schon verrät. */
export function startPassport(segment: Segment | null, sm: SmartMeterVariante | null): Passport {
  const pv: JaNein = segment === 'hot' || segment === 'medium' ? 'ja' : segment === 'cold' ? 'nein' : '';
  const speicher: JaNein = segment === 'hot' ? 'ja' : segment ? 'nein' : '';
  return {
    segment,
    smartMeterVariante: sm,
    plz: '',
    objekt: { wohnsituation: '', eigentum: '', strom: '', installationsort: '', stellplatz: '' },
    fotos: { installationsort: null, zaehlerschrank: null },
    check: {
      smartMeter: sm === 'mit' ? 'ja' : sm === 'ohne' ? 'nein' : '',
      pv, pvKwp: '', speicher, speicherKwh: '',
      wallbox: '', wallboxBidi: '', hems: '', verbrauchKwh: '', fahrzeugBidi: '', standzeitStunden: '',
    },
    ausFoto: {},
    installateur: null,
    kontakt: { vorname: '', nachname: '', email: '', telefon: '', adresse: '' },
    einwilligungen: { weitergabe: false, vertrag: false, newsletter: false, werbung: false },
  };
}

/** Felder, die startPassport aus Segment und Smart-Meter-Variante vorbelegt. */
export function vorbelegt(segment: Segment | null, sm: SmartMeterVariante | null): (keyof Passport['check'])[] {
  const felder: (keyof Passport['check'])[] = segment ? ['pv', 'speicher'] : [];
  if (sm) felder.push('smartMeter');
  return felder;
}

const leer = (v: string) => v.trim() === '';
const zahl = (v: string) => Number.isFinite(Number(v.replace(',', '.'))) && Number(v.replace(',', '.')) > 0;

/** Was im Schritt noch fehlt, als Klartext. Leer = weiter möglich. */
export function fehlend(p: Passport, schritt: Schritt): string[] {
  const f: string[] = [];
  switch (schritt) {
    case 'plz':
      if (!/^\d{5}$/.test(p.plz.trim())) f.push('Postleitzahl');
      break;
    case 'objekt': {
      const o = p.objekt;
      if (!o.wohnsituation) f.push('Wohnsituation');
      if (!o.eigentum) f.push('Eigentum oder Miete');
      if (!o.strom) f.push('Stromversorgung');
      if (!o.installationsort) f.push('Installationsort');
      if (!o.stellplatz) f.push('Eigener Stellplatz');
      break;
    }
    case 'check': {
      const c = p.check;
      if (!c.smartMeter) f.push('Smart Meter');
      if (!c.pv) f.push('PV-Anlage');
      if (c.pv === 'ja' && !zahl(c.pvKwp)) f.push('Leistung der PV-Anlage');
      if (!c.speicher) f.push('Heimspeicher');
      if (c.speicher === 'ja' && !zahl(c.speicherKwh)) f.push('Kapazität des Speichers');
      if (!c.wallbox) f.push('Wallbox');
      if (c.wallbox === 'ja' && !c.wallboxBidi) f.push('Ist deine Wallbox bidirektional?');
      if (!c.hems) f.push('Energiemanagement (HEMS)');
      if (!zahl(c.verbrauchKwh)) f.push('Jahresstromverbrauch');
      if (!c.fahrzeugBidi) f.push('Fahrzeug');
      break;
    }
    case 'installateur':
      if (!p.installateur) f.push('Installateur');
      break;
    case 'kontakt': {
      const k = p.kontakt;
      if (leer(k.vorname)) f.push('Vorname');
      if (leer(k.nachname)) f.push('Nachname');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(k.email.trim())) f.push('E-Mail');
      if (leer(k.telefon)) f.push('Telefon');
      if (leer(k.adresse)) f.push('Adresse der Installation');
      if (!p.einwilligungen.weitergabe) f.push('Einwilligung Weitergabe an den Installateur');
      if (!p.einwilligungen.vertrag) f.push('Einwilligung Vertrag und Angebot');
      break;
    }
    default:
      break;
  }
  return f;
}

export interface Angebot {
  id: 'paket' | 'hems';
  titel: string;
  positionen: { label: string; preis: number }[];
  summe: number;
  /** Laufende Gebühr des Energiemanagers in € pro Monat (mit eyond Stromtarif bis zum Lieferbeginn kostenfrei). */
  gebuehrMonat: number;
  /** Smart Meter fehlt oder ist unbekannt: Einbau über den Partner anbieten. */
  smartMeter: boolean;
}

/** Paket nach Bestand: Mit bidirektionaler Wallbox reicht das HEMS, sonst Wallbox und HEMS. */
export function angebot(p: Passport): Angebot {
  const nurHems = p.check.wallbox === 'ja' && p.check.wallboxBidi === 'ja';
  const positionen = nurHems
    ? [{ label: PREISE.hems.label, preis: PREISE.hems.preis }]
    : [{ label: PREISE.bidi.label, preis: PREISE.bidi.preis }, { label: PREISE.hems.label, preis: PREISE.hems.preis }];
  return {
    id: nurHems ? 'hems' : 'paket',
    titel: nurHems ? 'Nur eyond HEMS' : 'ChargeLine BiDi und eyond HEMS',
    positionen,
    summe: positionen.reduce((a, x) => a + x.preis, 0),
    gebuehrMonat: KONDITIONEN.hemsMonat,
    smartMeter: p.check.smartMeter !== 'ja',
  };
}

/** Die fünf nächsten aktiven Partner, Premium zuerst, dann nach Entfernung. Mock ohne echte PLZ-Suche. */
export function installateure(): Partner[] {
  return [...PARTNER_MOCK].sort((a, b) => Number(b.premium) - Number(a.premium) || a.km - b.km).slice(0, 5);
}

export function naechster(s: Schritt): Schritt {
  if (s === 'danke') return 'danke';
  const i = SCHRITTE.indexOf(s);
  return i === SCHRITTE.length - 1 ? 'danke' : SCHRITTE[i + 1];
}

export function vorheriger(s: Schritt): Schritt {
  if (s === 'danke') return 'kontakt';
  return SCHRITTE[Math.max(0, SCHRITTE.indexOf(s) - 1)];
}

/** Die vier Punkte, die der Energy Manager vor dem Angebot prüft. ok=false: Hinweis statt Haken. */
export function pruefpunkte(p: Passport): { text: string; ok: boolean }[] {
  const c = p.check;
  const bidiWallbox = c.wallbox === 'ja' && c.wallboxBidi === 'ja';
  return [
    { text: c.pv === 'ja' ? `PV-Anlage erkannt (${c.pvKwp} kWp)` : 'Keine PV-Anlage – das System funktioniert auch so', ok: true },
    { text: bidiWallbox ? 'Bidirektionale Wallbox vorhanden – du brauchst nur das HEMS' : 'ChargeLine BiDi eingeplant', ok: true },
    c.smartMeter === 'ja' ? { text: 'Smart Meter vorhanden', ok: true } : { text: 'Smart Meter fehlt – Einbau über Metrify eingeplant', ok: false },
    c.fahrzeugBidi === 'ja' ? { text: 'Dein Auto kann bidirektional laden', ok: true }
      : c.fahrzeugBidi === 'geplant' ? { text: 'Neues Auto geplant – die Wallbox ist vorbereitet', ok: true }
        : { text: 'Fahrzeug prüft dein Installateur', ok: false },
  ];
}

/** Passport für die API: ohne Kontaktdaten und Einwilligungen, Fotos nur als Vorhanden-Flag. */
export function passportFuerApi(p: Passport): Record<string, unknown> {
  const { kontakt: _kontakt, einwilligungen: _einwilligungen, ...rest } = p;
  return {
    ...rest,
    fotos: { installationsort: Boolean(p.fotos.installationsort), zaehlerschrank: Boolean(p.fotos.zaehlerschrank) },
  };
}
