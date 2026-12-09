import { PARTNERSTANDORTE, type Standort } from '../content/partnerstandorte';
import { partnerOrt } from './eyond-home';

/** Koordinatensystem der Punktkarte public/eyond-home/partnerkarte.svg (viewBox 0 0 600 816). */
export const KARTE = { breite: 600, hoehe: 816 } as const;

/**
 * Ausdehnung Deutschlands und ihre Lage in der SVG. Die Punktkarte ist flächentreu genug,
 * dass eine lineare (äquirektangulare) Abbildung bei ~51° Breite passt.
 */
const GEO = { west: 5.87, ost: 15.04, nord: 55.06, sued: 47.27 } as const;
const BILD = { links: 10, breite: 570, oben: 30, hoehe: 760 } as const;

export interface Kartenpunkt {
  x: number;
  y: number;
}

/** lat/lon → Koordinaten in der viewBox der Karte. */
export function projektion({ lat, lon }: Pick<Standort, 'lat' | 'lon'>): Kartenpunkt {
  return {
    x: BILD.links + ((lon - GEO.west) / (GEO.ost - GEO.west)) * BILD.breite,
    y: BILD.oben + ((GEO.nord - lat) / (GEO.nord - GEO.sued)) * BILD.hoehe,
  };
}

/** Position in Prozent der Kartenfläche (für absolut positionierte Punkte). */
export function positionProzent(s: Standort): { links: string; oben: string } {
  const p = projektion(s);
  return { links: `${((p.x / KARTE.breite) * 100).toFixed(2)}%`, oben: `${((p.y / KARTE.hoehe) * 100).toFixed(2)}%` };
}

/** Kartenpunkt zum Beispiel-Partner einer PLZ; null bei ungültiger Eingabe. */
export function standortZurPlz(plz: string): Standort | null {
  const ort = partnerOrt(plz);
  return PARTNERSTANDORTE.find((s) => s.ort === ort) ?? null;
}
