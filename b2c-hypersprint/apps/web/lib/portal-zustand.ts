/**
 * Fachzustand des Installateur-Portals (/partner/) als reiner Reducer: Leads, eigene Kunden, Checks, Videos, Termin,
 * Inbetriebnahme. Alles nur im Seitenzustand, wie die Anmeldung. Anmeldung, Tour, Navigation und Meldungen bleiben in
 * components/partner/PartnerPortal.tsx.
 */
import { EYOND_LEAD } from '../content/partner/onboarding';
import { IBN_ERSTPROJEKT, IBN_EYOND_LEAD, ibnKundeId } from '../content/partner/inbetriebnahme';
import { IBN_START, type IbnProjekt, type IbnZustand } from './inbetriebnahme';
import type { KonfigZustand } from './konfigurator';
import { adresseText, type EigenerKunde } from './eigener-kunde';
import { leadIbnProjekt, leadName, type Lead } from './leads';
import { offeneAnfragen, type OffeneAnfrage } from './neue-anfragen';
import { videoStand } from './partner';

/** Stand des Beispiel-Leads (Herr Yilmaz). */
export type BeispielLeadStand = 'offen' | 'angenommen' | 'abgegeben';

export interface PortalZustand {
  /** Gesehene Erklärvideos (IDs). */
  gesehen: string[];
  /** Gewählter Termin für das Erstprojekt. */
  termin: string | null;
  lead: BeispielLeadStand;
  /** Selbst eingebrachte Kunden. */
  kunden: EigenerKunde[];
  /** Angenommene Leads aus „Installateur finden“. */
  hausLeads: Lead[];
  /** Abgegebene Leads aus „Installateur finden“ („Passt nicht“), als IDs. */
  hausAbgegeben: string[];
  /** Hinweis auf neue Anfragen geschlossen: kommt in diesem Seitenaufruf nicht wieder. */
  hinweisZu: boolean;
  ibn: IbnZustand;
  /** Bearbeitete Kompatibilitäts-Checks je Lead bzw. Kunde. */
  checks: Record<string, Partial<KonfigZustand>>;
  /** Registrierung ohne Gewerbeschein abgeschickt („Reiche ich später nach“): die Bestätigung erinnert daran. */
  gewerbescheinNachreichen: boolean;
}

export const PORTAL_START: PortalZustand = {
  gesehen: [], termin: null, lead: 'offen', kunden: [], hausLeads: [], hausAbgegeben: [], hinweisZu: false,
  ibn: IBN_START, checks: {}, gewerbescheinNachreichen: false,
};

export type PortalAktion =
  | { typ: 'videoGesehen'; id: string }
  | { typ: 'terminWaehlen'; termin: string | null }
  | { typ: 'leadAnnehmen' }
  | { typ: 'leadAbgeben' }
  | { typ: 'anfrageAnnehmen'; lead: Lead }
  | { typ: 'anfrageAbgeben'; id: string }
  | { typ: 'kundeAnlegen'; kunde: EigenerKunde }
  | { typ: 'checkSpeichern'; id: string; check: Partial<KonfigZustand> }
  | { typ: 'inbetriebnahmeOeffnen'; projektId: string }
  | { typ: 'inbetriebnahmeAendern'; zustand: IbnZustand }
  | { typ: 'hinweisSchliessen' }
  | { typ: 'registriert'; gewerbescheinNachreichen: boolean }
  | { typ: 'zuruecksetzen' };

const mit = <T>(liste: readonly T[], wert: T): T[] => (liste.includes(wert) ? [...liste] : [...liste, wert]);

export function portalReducer(z: PortalZustand, a: PortalAktion): PortalZustand {
  switch (a.typ) {
    case 'videoGesehen': return z.gesehen.includes(a.id) ? z : { ...z, gesehen: [...z.gesehen, a.id] };
    case 'terminWaehlen': return { ...z, termin: a.termin };
    case 'leadAnnehmen': return { ...z, lead: 'angenommen' };
    case 'leadAbgeben': return { ...z, lead: 'abgegeben' };
    case 'anfrageAnnehmen': return z.hausLeads.some((l) => l.id === a.lead.id) ? z : { ...z, hausLeads: [...z.hausLeads, a.lead] };
    case 'anfrageAbgeben': return { ...z, hausAbgegeben: mit(z.hausAbgegeben, a.id) };
    case 'kundeAnlegen': return { ...z, kunden: [...z.kunden, a.kunde] };
    case 'checkSpeichern': return { ...z, checks: { ...z.checks, [a.id]: a.check } };
    case 'inbetriebnahmeOeffnen': return { ...z, ibn: { ...z.ibn, projektId: a.projektId } };
    case 'inbetriebnahmeAendern': return { ...z, ibn: a.zustand };
    case 'hinweisSchliessen': return { ...z, hinweisZu: true };
    case 'registriert': return { ...z, gewerbescheinNachreichen: a.gewerbescheinNachreichen };
    // „Prototyp zurücksetzen“ lässt den Gewerbeschein-Hinweis der letzten Registrierung stehen.
    case 'zuruecksetzen': return { ...PORTAL_START, gewerbescheinNachreichen: z.gewerbescheinNachreichen };
  }
}

/** Meldung (Toast) zur Aktion, null ohne Meldung. */
export function meldung(a: PortalAktion): string | null {
  switch (a.typ) {
    case 'leadAnnehmen': return 'Lead angenommen. Seine Kontaktdaten findest du in den Details.';
    case 'anfrageAnnehmen': return `Lead angenommen. Die Kontaktdaten von ${leadName(a.lead, true)} sind freigeschaltet.`;
    case 'leadAbgeben':
    case 'anfrageAbgeben': return 'Lead abgegeben. Er geht an einen anderen Partner in der Nähe.';
    case 'kundeAnlegen': return 'Kunde angelegt.';
    default: return null;
  }
}

export const VIDEOS_FERTIG = 'Alle Videos gesehen. Du bist Bidi-ready.';

// ---------- Selektoren ----------

/** Schaltet das Video `id` die Freigabe (alle gesehen) gerade frei? */
export function schaltetVideosFrei(z: PortalZustand, id: string, alle: readonly string[]): boolean {
  return !videoStand(z.gesehen, alle).freigeschaltet && videoStand(mit(z.gesehen, id), alle).freigeschaltet;
}

/** ID, die der nächste eingebrachte Kunde bekommt (Inbetriebnahme, Checks). */
export const naechsteKundenId = (z: PortalZustand) => ibnKundeId(z.kunden.length);

/** Projekte mit gespeichertem Inbetriebnahme-Protokoll. */
export const dokumentiert = (z: PortalZustand): string[] => Object.keys(z.ibn.protokolle);

/** Projekte, für die eine Inbetriebnahme dokumentiert werden kann. */
export function ibnProjekte(z: PortalZustand): IbnProjekt[] {
  return [
    IBN_ERSTPROJEKT,
    ...(z.lead === 'angenommen' ? [IBN_EYOND_LEAD] : []),
    ...z.hausLeads.map(leadIbnProjekt),
    ...z.kunden.map((k, i) => ({ id: ibnKundeId(i), name: k.name, ort: adresseText(k) })),
  ];
}

/** IDs der angenommenen und abgegebenen Leads aus „Installateur finden“. */
const beantwortet = (z: PortalZustand) => [...z.hausLeads.map((l) => l.id), ...z.hausAbgegeben];

/** Neue, noch nicht beantwortete Anfragen: Beispiel-Lead und Leads aus „Installateur finden“. */
export function offen(z: PortalZustand, apiLeads: readonly Lead[]): OffeneAnfrage[] {
  const beispiel = z.lead === 'offen' ? { name: EYOND_LEAD.name, ort: EYOND_LEAD.ort.split(' · ')[0] } : null;
  return offeneAnfragen(beispiel, apiLeads, beantwortet(z));
}

/** Leads aus „Installateur finden“, die noch auf Annahme oder Abgabe warten. */
export function offeneHausLeads(z: PortalZustand, apiLeads: readonly Lead[]): Lead[] {
  const ids = beantwortet(z);
  return apiLeads.filter((l) => !ids.includes(l.id));
}
