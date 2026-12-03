/**
 * Beispieltage für den Bidi-Zeitraffer (/zeitraffer/). NUR MOCK-KURVEN, stündlich von 0 bis 23 Uhr.
 *
 * - preisCt: nur der VERLAUF eines dynamischen Tarifs über den Tag (Form angelehnt an typische Day-Ahead-Verläufe), keine
 *   Preisaussage. Die Höhe legt lib/zeitraffer.ts fest: Der Verlauf wird so verschoben, dass sein Tagesmittel der Arbeitspreis
 *   des eyond Stromtarifs ist (KONDITIONEN.eyondCt). Später echte Tage von energy-charts.info (Fraunhofer ISE) einsetzen.
 * - pvKw: Erzeugung einer 5-kWp-Anlage im Dezember bzw. 10 kWp im Juni. Später per PVGIS je Standort.
 * - hausKw: Haushaltsverbrauch ohne Auto, etwa 4.000 kWh im Jahr.
 */
export type Saison = 'winter' | 'sommer';

export interface Beispieltag {
  name: string;
  preisCt: number[];
  pvKw: number[];
  hausKw: number[];
  /** Sonnenauf- und -untergang als Stunde mit Nachkommastellen. */
  aufgang: number;
  untergang: number;
}

export const BEISPIELTAGE: Record<Saison, Beispieltag> = {
  winter: {
    name: 'Wintertag',
    preisCt: [27, 26, 25, 25, 25, 27, 32, 38, 40, 36, 33, 31, 30, 30, 31, 34, 39, 44, 46, 43, 38, 34, 31, 29],
    pvKw: [0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.5, 1.0, 1.3, 1.3, 1.0, 0.5, 0.1, 0, 0, 0, 0, 0, 0, 0, 0],
    hausKw: [0.3, 0.3, 0.25, 0.25, 0.25, 0.3, 0.5, 0.9, 0.7, 0.5, 0.5, 0.6, 0.7, 0.5, 0.45, 0.5, 0.7, 1.1, 1.3, 1.2, 1.0, 0.8, 0.5, 0.4],
    aufgang: 8.2,
    untergang: 16.3,
  },
  sommer: {
    name: 'Sommertag',
    preisCt: [26, 25, 24, 24, 24, 25, 28, 31, 28, 22, 18, 15, 13, 13, 15, 19, 25, 32, 38, 41, 37, 32, 29, 27],
    pvKw: [0, 0, 0, 0, 0, 0.2, 0.8, 1.8, 3.2, 4.6, 5.8, 6.6, 6.9, 6.6, 5.8, 4.6, 3.2, 1.8, 0.8, 0.2, 0, 0, 0, 0],
    hausKw: [0.3, 0.3, 0.25, 0.25, 0.25, 0.3, 0.45, 0.7, 0.6, 0.45, 0.45, 0.55, 0.65, 0.45, 0.4, 0.45, 0.6, 0.9, 1.0, 0.95, 0.8, 0.65, 0.45, 0.35],
    aufgang: 5.0,
    untergang: 21.4,
  },
};
