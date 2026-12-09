import type { KonfigZustand } from './konfigurator';

/** Stammdaten eines eingebrachten Kunden („Kunden einbringen“ im Installateur-Portal). */
export interface EigenerKunde {
  name: string;
  strasse: string;
  plz: string;
  ort: string;
  telefon?: string;
  email?: string;
  tags: readonly string[];
}

/** Rohwerte des Formulars „Kunden einbringen“. */
export type EigenerKundeEingabe = Record<'name' | 'strasse' | 'plz' | 'ort' | 'telefon' | 'email', string>;
export type EigenerKundeFeld = keyof EigenerKundeEingabe;

const PFLICHT: [EigenerKundeFeld, string][] = [
  ['name', 'Bitte trag den Namen deines Kunden ein.'],
  ['strasse', 'Bitte trag Straße und Hausnummer ein.'],
  ['plz', 'Bitte trag die Postleitzahl ein.'],
  ['ort', 'Bitte trag den Ort ein.'],
];

/** Prüft das Formular: Name, Straße, PLZ (fünf Ziffern) und Ort sind Pflicht, Telefon und E-Mail optional. */
export function pruefeEigenenKunde(eingabe: EigenerKundeEingabe, tags: readonly string[]): { fehler: Partial<Record<EigenerKundeFeld, string>>; kunde?: EigenerKunde } {
  const w = Object.fromEntries(Object.entries(eingabe).map(([k, v]) => [k, v.trim()])) as EigenerKundeEingabe;
  const fehler: Partial<Record<EigenerKundeFeld, string>> = {};
  for (const [feld, text] of PFLICHT) if (!w[feld]) fehler[feld] = text;
  if (w.plz && !/^\d{5}$/.test(w.plz)) fehler.plz = 'Die Postleitzahl hat fünf Ziffern.';
  if (w.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w.email)) fehler.email = 'Das sieht nicht nach einer E-Mail-Adresse aus.';
  if (Object.keys(fehler).length) return { fehler };
  return {
    fehler,
    kunde: {
      name: w.name, strasse: w.strasse, plz: w.plz, ort: w.ort,
      ...(w.telefon ? { telefon: w.telefon } : {}), ...(w.email ? { email: w.email } : {}), tags: [...tags],
    },
  };
}

/** „64331 Weiterstadt“ */
export const ortZeile = (k: Pick<EigenerKunde, 'plz' | 'ort'>) => `${k.plz} ${k.ort}`.trim();
/** „Rheinstraße 12, 64331 Weiterstadt“ */
export const adresseText = (k: Pick<EigenerKunde, 'strasse' | 'plz' | 'ort'>) => [k.strasse, ortZeile(k)].filter(Boolean).join(', ');

/** Kontaktzeilen der Lead-Details (Telefon, E-Mail), soweit angegeben. */
export function kontaktAusKunde(k: Pick<EigenerKunde, 'telefon' | 'email'>): { label: string; wert: string; href: string }[] {
  return [
    ...(k.telefon ? [{ label: 'Telefon', wert: k.telefon, href: `tel:${k.telefon.replace(/[^\d+]/g, '')}` }] : []),
    ...(k.email ? [{ label: 'E-Mail', wert: k.email, href: `mailto:${k.email}` }] : []),
  ];
}

/**
 * Vorbelegung des Installateur-Kompatibilitäts-Checks aus den Stammdaten „Kunden einbringen“:
 * PLZ (fünf Ziffern) für den Schritt Zuhause, Vorhandenes aus den Chips als „ja“. Was nicht angekreuzt ist, bleibt offen (nicht „nein“).
 */
export function vorbelegungAusStammdaten({ plz, tags }: Pick<EigenerKunde, 'plz' | 'tags'>): Partial<KonfigZustand> {
  const v: Partial<KonfigZustand> = {};
  if (/^\d{5}$/.test(plz)) v.plz = plz;
  if (tags.includes('PV')) v.pv = 'ja';
  if (tags.includes('Heimspeicher')) v.speicher = 'ja';
  if (tags.includes('E-Auto')) v.auto = 'ja';
  if (tags.includes('Wärmepumpe')) v.wp = 'ja';
  return v;
}
