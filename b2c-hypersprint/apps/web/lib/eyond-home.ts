/**
 * Logik der Endkunden-Landingpage /eyond-home/ (Offering-Design).
 * Hero einheitlich (HERO_STANDARD); Segment-Texte der bisherigen Landingpages liegen als Vorrat in HERO_SEGMENT,
 * Produktnamen an das Offering angeglichen (ChargeLine BiDi, eyond Energiemanager).
 */

export type Segment = 'hot' | 'medium' | 'cold';

export interface HeroText {
  titel: string;
  unterzeile: string;
  /** Zusatz unter der Unterzeile, z. B. Smart-Meter-Hinweis bei sm=ohne. */
  hinweis?: string;
}

/** Hero des Originals (Offering Studio), wenn kein Segment übergeben wird. */
export const HERO_STANDARD: HeroText = {
  titel: 'Autarkie steigern und Stromkosten senken',
  unterzeile: 'eyond Home verbindet dein Haus und Fahrzeug zu einem intelligenten Energiesystem. Mit bidirektionalem Laden wird dein E-Auto zum Stromspeicher für dein Zuhause.',
};

/**
 * Segmentspezifische Hero-Texte der bisherigen Landingpages. Derzeit NICHT angezeigt (Feedback Tabea, 03.12.:
 * Hero in allen Segmenten = HERO_STANDARD). Bleibt als Vorrat, um sie schnell wieder einzusetzen.
 */
export const HERO_SEGMENT: Record<Segment, HeroText> = {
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

/** Hero-Text: in allen Segmenten der Original-Hero; mit gültigem Segment und sm=ohne zusätzlich der Smart-Meter-Hinweis. */
export function heroFuer(segment?: string | null, sm?: string | null): HeroText {
  if (!istSegment(segment)) return HERO_STANDARD;
  return sm === 'ohne' ? { ...HERO_STANDARD, hinweis: HINWEIS_OHNE_SM } : HERO_STANDARD;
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
