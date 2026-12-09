/**
 * Ansichten des Installateur-Portals (/partner/), zugleich die Hashes der Direktlinks.
 * `anmeldung`, `einladung` („Partner werden“) und `registriert` (Bestätigung nach der Registrierung) sind offen,
 * alles andere liegt hinter der Anmeldung.
 */
export const SCREEN_IDS = [
  'anmeldung', 'einladung', 'registriert', 'uebersicht', 'kompatibilitaet', 'leads', 'kunde', 'inbetriebnahme',
  'prozesse', 'prozess-lead', 'prozess-kunde', 'prozess-auftrag', 'prozess-support', 'prozess-lernen', 'videos', 'projekt', 'einwaende', 'kundentermin', 'profil', 'hilfe'] as const;
export type ScreenId = (typeof SCREEN_IDS)[number];

/** Einzelne Prozesse unter „So läuft’s“, in der Reihenfolge der Übersicht (Inhalte: `content/partner/prozesse.ts`, Logik: `lib/prozesse.ts`). */
export const PROZESS_SCREENS = ['prozess-lead', 'prozess-kunde', 'prozess-auftrag', 'prozess-support', 'prozess-lernen'] as const satisfies readonly ScreenId[];
export type ProzessId = (typeof PROZESS_SCREENS)[number];

/** Ohne Anmeldung sichtbar. */
export const OFFEN: readonly ScreenId[] = ['anmeldung', 'einladung', 'registriert'];
/** Ansichten hinter der Anmeldeschranke: der ganze Partnerbereich. */
export const NUR_ANGEMELDET: readonly ScreenId[] = SCREEN_IDS.filter((id) => !OFFEN.includes(id));

/** Gruppen der Portal-Navigation. `service` steht unten in der Leiste, `konto` (Profil) nur im Nutzer-Menü. */
export type GruppeId = 'start' | 'kunden' | 'wissen' | 'service' | 'konto';
export const GRUPPEN: Readonly<Record<GruppeId, string>> = {
  start: 'Start', kunden: 'Kunden & Projekte', wissen: 'Wissen', service: 'Service', konto: 'Dein Konto',
};
/** Gruppen mit Überschrift in der Navigation, in dieser Reihenfolge (Feedback 03.12.: „So läuft’s“ direkt nach der Übersicht). */
export const NAV_GRUPPEN: readonly GruppeId[] = ['start', 'wissen', 'kunden'];

export type NavIconName = 'uebersicht' | 'leads' | 'check' | 'termin' | 'inbetriebnahme' | 'ablauf' | 'einwaende' | 'hilfe' | 'profil';

export interface Ansicht {
  id: ScreenId; titel: string;
  /** Steht als Unterpunkt in der Navigation (nur sichtbar, solange der Bereich aktiv ist). */
  unterpunkt?: boolean;
  /** Ansicht ohne eigenen Navigationseintrag, die unter diesem Unterpunkt hervorgehoben wird (z. B. ein einzelner Prozess unter „Prozesse“). */
  unter?: ScreenId;
}
export interface PortalBereich { id: ScreenId; titel: string; gruppe: GruppeId; icon: NavIconName; screens: readonly Ansicht[] }

/**
 * Bereiche des Portals. Der Navigationspunkt eines Bereichs öffnet seine erste Ansicht.
 * „Profil“ (Gruppe `konto`) steht nicht in der Navigation, sondern im Nutzer-Menü oben rechts.
 */
export const BEREICHE: readonly PortalBereich[] = [
  { id: 'uebersicht', titel: 'Übersicht', gruppe: 'start', icon: 'uebersicht', screens: [{ id: 'uebersicht', titel: 'Übersicht' }] },
  { id: 'prozesse', titel: 'So läuft’s', gruppe: 'wissen', icon: 'ablauf', screens: [
    { id: 'prozesse', titel: 'Prozesse', unterpunkt: true },
    ...PROZESS_SCREENS.map((id) => ({ id, titel: 'Prozess', unter: 'prozesse' as const })),
    { id: 'videos', titel: 'Erklärvideos', unterpunkt: true }, { id: 'projekt', titel: 'Erstprojekt', unterpunkt: true },
  ] },
  { id: 'leads', titel: 'Leads', gruppe: 'kunden', icon: 'leads', screens: [{ id: 'leads', titel: 'Deine Leads' }, { id: 'kunde', titel: 'Kunden einbringen', unterpunkt: true }] },
  { id: 'kompatibilitaet', titel: 'Kompatibilitäts-Check', gruppe: 'kunden', icon: 'check', screens: [{ id: 'kompatibilitaet', titel: 'Kompatibilitäts-Check' }] },
  { id: 'kundentermin', titel: 'Kundentermin', gruppe: 'kunden', icon: 'termin', screens: [{ id: 'kundentermin', titel: 'Zeitraffer' , unterpunkt: true }, { id: 'einwaende', titel: 'Kommunikationshilfe', unterpunkt: true }] },
  { id: 'inbetriebnahme', titel: 'Inbetriebnahme', gruppe: 'kunden', icon: 'inbetriebnahme', screens: [{ id: 'inbetriebnahme', titel: 'Inbetriebnahme' }] },
  { id: 'hilfe', titel: 'Hilfe', gruppe: 'service', icon: 'hilfe', screens: [{ id: 'hilfe', titel: 'Hilfe' }] },
  { id: 'profil', titel: 'Mein Profil', gruppe: 'konto', icon: 'profil', screens: [{ id: 'profil', titel: 'Mein Profil' }] },
];

/** Aufbau der Navigation: Gruppen mit Überschrift, darunter („Fuß“) die Service-Bereiche. Ohne Konto/Profil. */
export function navigation() {
  return {
    gruppen: NAV_GRUPPEN.map((g) => ({ id: g, titel: GRUPPEN[g], bereiche: BEREICHE.filter((b) => b.gruppe === g) })),
    fuss: BEREICHE.filter((b) => b.gruppe === 'service'),
  };
}

/** Unterpunkte eines Bereichs, nur solange die gezeigte Ansicht zu ihm gehört. */
export function unterpunkte(bereich: PortalBereich, sicht: ScreenId): readonly Ansicht[] {
  return bereich.screens.some((s) => s.id === sicht) ? bereich.screens.filter((s) => s.unterpunkt) : [];
}

/** Welcher Navigationseintrag `aria-current="page"` bekommt: der Unterpunkt der Ansicht, sonst der Bereich selbst. */
export function aktuellerEintrag(sicht: ScreenId): { bereich: ScreenId; unterpunkt: ScreenId | null } | null {
  const b = bereichVon(sicht);
  if (!b) return null;
  const ansicht = b.screens.find((s) => s.id === sicht);
  return { bereich: b.id, unterpunkt: ansicht?.unterpunkt ? ansicht.id : ansicht?.unter ?? null };
}

/** Brotkrumen über dem Seitenkopf: Gruppe › Bereich (offene Ansichten: keine). */
export function brotkrumen(sicht: ScreenId): string[] {
  const b = bereichVon(sicht);
  return b ? [GRUPPEN[b.gruppe], b.titel] : [];
}

/** Ab dieser Breite steht die Navigation als Seitenleiste links, darunter öffnet sie der Menü-Knopf als Schublade. */
export const LEISTE_AB = 1024;
export function hatLeiste(breite: number): boolean {
  return breite >= LEISTE_AB;
}

/** Schlüssel im Browser-Speicher: Seitenleiste eingeklappt (nur Icons) oder ausgeklappt. */
export const LEISTE_SCHLUESSEL = 'pa-leiste-eingeklappt';
const LEISTE_ZU = '1';

/** Wert für den Browser-Speicher. */
export function leisteWert(eingeklappt: boolean): string {
  return eingeklappt ? LEISTE_ZU : '0';
}

/**
 * Ist die Seitenleiste eingeklappt? Aus dem gespeicherten Wert (fehlt er, ist sie ausgeklappt).
 * Während der Tour ist sie immer ausgeklappt, damit die hervorgehobenen Bereiche mit Namen zu sehen sind.
 */
export function leisteEingeklappt(gespeichert: string | null, tourLaeuft: boolean): boolean {
  return !tourLaeuft && gespeichert === LEISTE_ZU;
}

/** Initialen für den Avatar im Nutzer-Menü, z. B. „Markus Kranz“ → „MK“. */
export function initialen(name: string): string {
  const teile = name.trim().split(/\s+/).filter(Boolean);
  if (!teile.length) return '?';
  const erste = teile[0][0];
  const letzte = teile.length > 1 ? teile[teile.length - 1][0] : '';
  return (erste + letzte).toUpperCase();
}

/** Bereich der Navigation, zu dem eine Ansicht gehört (für offene Ansichten: keiner). */
export function bereichVon(id: ScreenId) {
  return BEREICHE.find((b) => b.screens.some((s) => s.id === id)) ?? null;
}

/** Ansicht aus `location.hash` (mit oder ohne `#`). Unbekanntes führt zur Anmeldung. */
export function ausHash(hash: string): ScreenId {
  const id = hash.replace(/^#/, '');
  return (SCREEN_IDS as readonly string[]).includes(id) ? (id as ScreenId) : 'anmeldung';
}

/**
 * Was wirklich gezeigt wird. Ohne Anmeldung steht statt eines geschützten Bereichs die Anmeldung (das Ziel bleibt im Hash gemerkt),
 * mit Anmeldung statt Anmeldung/Registrierung die Übersicht.
 */
export function sichtbarerScreen(ziel: ScreenId, angemeldet: boolean): ScreenId {
  if (!angemeldet) return OFFEN.includes(ziel) ? ziel : 'anmeldung';
  return OFFEN.includes(ziel) ? 'uebersicht' : ziel;
}

/** Wohin es nach der Anmeldung geht: zum gemerkten Zielbereich, sonst zur Übersicht. */
export function nachAnmeldung(ziel: ScreenId): ScreenId {
  return OFFEN.includes(ziel) ? 'uebersicht' : ziel;
}

/** Nach der Registrierung geht es von der Bestätigung weiter zu den Trainingsvideos (im Prototyp gilt man dann als angemeldet). */
export const NACH_REGISTRIERUNG: ScreenId = 'videos';

/** Stand der Erklärvideos; „freigeschaltet“ = alle gesehen, dann geht es weiter zum Erstprojekt. Leads sind unabhängig davon sofort annehmbar. */
export function videoStand(gesehen: readonly string[], alle: readonly string[]) {
  const n = alle.filter((id) => gesehen.includes(id)).length;
  return { gesehen: n, gesamt: alle.length, prozent: alle.length ? Math.round((n / alle.length) * 100) : 0, freigeschaltet: n === alle.length };
}

/** Externer Partnershop von The Mobility House: dort kauft der Partner die Komponenten (öffnet im neuen Tab). */
export const PARTNERSHOP = { titel: 'Partnershop', href: 'https://partner.mobilityhouse.com/de_de/customer/account/login/' } as const;
