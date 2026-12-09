/**
 * Inbetriebnahme im Installateur-Portal: Seriennummern prüfen, Protokoll-Checkliste auswerten, Zusammenfassung für den Support.
 * Das Seriennummern-Format ist eine Annahme für den Prototyp (das echte Format der Geräte steht noch nicht fest).
 */

export const GERAET_IDS = ['wallbox', 'hems'] as const;
export type GeraetId = (typeof GERAET_IDS)[number];
export type Seriennummern = Record<GeraetId, string>;

export type Montageorte = Record<GeraetId, string>;
export const ORT_MAX = 60;

export const SN_MIN = 8;
export const SN_MAX = 20;

/** Vereinheitlicht die Eingabe: Großbuchstaben, ohne Leerzeichen, verschiedene Striche als Bindestrich. */
export function normSeriennummer(roh: string): string {
  return roh.toUpperCase().replace(/\s+/g, '').replace(/[–—_]/g, '-');
}

/** Prüft eine einzelne Seriennummer. null = in Ordnung, sonst eine freundliche Meldung. */
export function seriennummerFehler(roh: string): string | null {
  const sn = normSeriennummer(roh);
  if (!sn) return 'Bitte trag die Seriennummer ein.';
  if (!/^[A-Z0-9-]+$/.test(sn)) return 'Nur Buchstaben, Ziffern und Bindestriche, so wie auf dem Typenschild.';
  if (sn.length < SN_MIN) return `Zu kurz: Eine Seriennummer hat mindestens ${SN_MIN} Zeichen.`;
  if (sn.length > SN_MAX) return `Zu lang: Eine Seriennummer hat höchstens ${SN_MAX} Zeichen.`;
  if (!/\d/.test(sn)) return 'Das sieht nicht nach einer Seriennummer aus: Es fehlt eine Ziffer.';
  return null;
}

/** Prüft beide Seriennummern, auch gegeneinander: Ladestation und Energiemanager haben nie dieselbe Nummer. */
export function pruefeSeriennummern(sn: Seriennummern): { fehler: Record<GeraetId, string | null>; gueltig: boolean } {
  const fehler: Record<GeraetId, string | null> = { wallbox: seriennummerFehler(sn.wallbox), hems: seriennummerFehler(sn.hems) };
  if (!fehler.wallbox && !fehler.hems && normSeriennummer(sn.wallbox) === normSeriennummer(sn.hems)) {
    fehler.hems = 'Das ist dieselbe Nummer wie bei der Ladestation. Bitte prüf das Typenschild am Energiemanager.';
  }
  return { fehler, gueltig: !fehler.wallbox && !fehler.hems };
}

export interface ProtokollPunkt { id: string; titel: string; pflicht: boolean }

/** Stand der Checkliste: vollständig, sobald alle Pflichtpunkte abgehakt sind. */
export function protokollStand(punkte: readonly ProtokollPunkt[], erledigt: readonly string[]) {
  const pflicht = punkte.filter((p) => p.pflicht);
  const pflichtOffen = pflicht.filter((p) => !erledigt.includes(p.id)).map((p) => p.id);
  return {
    erledigt: punkte.filter((p) => erledigt.includes(p.id)).length,
    gesamt: punkte.length,
    pflichtGesamt: pflicht.length,
    pflichtOffen,
    vollstaendig: pflichtOffen.length === 0,
  };
}

export interface Entwurf {
  seriennummern: Seriennummern;
  /** Wo das Gerät beim Kunden hängt, z. B. „Garage“. Der Support braucht das später. */
  montageorte: Montageorte;
  /** Geräte, zu denen ein Typenschild-Foto als Beleg vorgemerkt ist. */
  fotos: GeraetId[];
  erledigt: string[];
  /** ISO-Datum (JJJJ-MM-TT), wie es ein Datumsfeld liefert. */
  datum: string;
  notiz: string;
  fehlercode: string;
  /** Setup mit eyond Stromtarif? Nur dann gehört der Smart Meter ins Protokoll. */
  mitTarif: boolean;
}

/** ISO-Datum für das Datumsfeld, in Ortszeit. */
export function isoDatum(d: Date): string {
  const zwei = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${zwei(d.getMonth() + 1)}-${zwei(d.getDate())}`;
}

/** 2026-12-04 → 04.12.2026. Ungültiges ergibt einen leeren Text. */
export function datumDe(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
}

/** Gültig ist ein echtes Kalenderdatum, das nicht in der Zukunft liegt. */
export function datumFehler(iso: string, heute: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  if (!d || isoDatum(d) !== iso) return 'Bitte wähl das Datum der Inbetriebnahme.';
  if (iso > heute) return 'Das Datum liegt in der Zukunft.';
  return null;
}

/** Protokollpunkte für dieses Setup: ohne Tarif entfallen die tarifabhängigen Punkte (Smart Meter). */
export function punkteFuer<P extends ProtokollPunkt>(punkte: readonly P[], mitTarif: boolean, nurMitTarif: readonly string[]): P[] {
  return mitTarif ? [...punkte] : punkte.filter((p) => !nurMitTarif.includes(p.id));
}

export function leererEntwurf(heute: string): Entwurf {
  return { seriennummern: { wallbox: '', hems: '' }, montageorte: { wallbox: '', hems: '' }, fotos: [], erledigt: [], datum: heute, notiz: '', fehlercode: '', mitTarif: true };
}

/** Was vor dem Speichern noch fehlt, in der Reihenfolge des Formulars. Leer = Protokoll kann gespeichert werden. */
export function offenePunkte(e: Entwurf, punkte: readonly ProtokollPunkt[], heute: string): string[] {
  const offen: string[] = [];
  const sn = pruefeSeriennummern(e.seriennummern);
  if (sn.fehler.wallbox) offen.push('Seriennummer der Ladestation');
  if (!e.montageorte.wallbox.trim()) offen.push('Montageort der Ladestation');
  if (sn.fehler.hems) offen.push('Seriennummer des Energiemanagers');
  if (!e.montageorte.hems.trim()) offen.push('Montageort des Energiemanagers');
  const stand = protokollStand(punkte, e.erledigt);
  if (!stand.vollstaendig) offen.push(stand.pflichtOffen.length === 1 ? '1 Pflichtpunkt im Protokoll' : `${stand.pflichtOffen.length} Pflichtpunkte im Protokoll`);
  if (datumFehler(e.datum, heute)) offen.push('Datum der Inbetriebnahme');
  return offen;
}

export interface Protokoll {
  kunde: string;
  standort: string;
  datum: string;
  seriennummern: Seriennummern;
  montageorte: Montageorte;
  fotos: GeraetId[];
  punkte: { id: string; titel: string; pflicht: boolean; erledigt: boolean }[];
  notiz: string;
  fehlercode: string;
}

/** Projekt, für das eine Inbetriebnahme dokumentiert werden kann. */
export interface IbnProjekt { id: string; name: string; ort: string }
/** Zustand des Bereichs „Inbetriebnahme“: gewähltes Projekt, Entwürfe und gespeicherte Protokolle je Projekt. */
export interface IbnZustand { projektId: string | null; entwuerfe: Record<string, Entwurf>; protokolle: Record<string, Protokoll> }
export const IBN_START: IbnZustand = { projektId: null, entwuerfe: {}, protokolle: {} };

/** Baut das gespeicherte Protokoll. null, solange noch etwas fehlt. */
export function zusammenfassung(
  projekt: { name: string; ort: string }, e: Entwurf, punkte: readonly ProtokollPunkt[], heute: string,
): Protokoll | null {
  if (offenePunkte(e, punkte, heute).length) return null;
  return {
    kunde: projekt.name,
    standort: projekt.ort,
    datum: datumDe(e.datum),
    seriennummern: { wallbox: normSeriennummer(e.seriennummern.wallbox), hems: normSeriennummer(e.seriennummern.hems) },
    montageorte: { wallbox: e.montageorte.wallbox.trim(), hems: e.montageorte.hems.trim() },
    fotos: GERAET_IDS.filter((g) => e.fotos.includes(g)),
    punkte: punkte.map((p) => ({ ...p, erledigt: e.erledigt.includes(p.id) })),
    notiz: e.notiz.trim(),
    fehlercode: e.fehlercode.trim().toUpperCase(),
  };
}
