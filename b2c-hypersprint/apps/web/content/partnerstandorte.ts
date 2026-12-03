/** Beispiel-Standorte von Partnerbetrieben für die Deutschlandkarte auf /eyond-home/ (Beispieldaten, keine echten Partner). */
export interface Standort {
  ort: string;
  lat: number;
  lon: number;
}

export const PARTNERSTANDORTE: Standort[] = [
  { ort: 'Kiel', lat: 54.32, lon: 10.14 },
  { ort: 'Rostock', lat: 54.09, lon: 12.1 },
  { ort: 'Hamburg', lat: 53.55, lon: 9.99 },
  { ort: 'Bremen', lat: 53.08, lon: 8.8 },
  { ort: 'Berlin', lat: 52.52, lon: 13.4 },
  { ort: 'Hannover', lat: 52.37, lon: 9.73 },
  { ort: 'Münster', lat: 51.96, lon: 7.63 },
  { ort: 'Dortmund', lat: 51.51, lon: 7.47 },
  { ort: 'Düsseldorf', lat: 51.23, lon: 6.78 },
  { ort: 'Köln', lat: 50.94, lon: 6.96 },
  { ort: 'Leipzig', lat: 51.34, lon: 12.37 },
  { ort: 'Dresden', lat: 51.05, lon: 13.74 },
  { ort: 'Erfurt', lat: 50.98, lon: 11.03 },
  { ort: 'Frankfurt', lat: 50.11, lon: 8.68 },
  { ort: 'Mannheim', lat: 49.49, lon: 8.47 },
  { ort: 'Nürnberg', lat: 49.45, lon: 11.08 },
  { ort: 'Stuttgart', lat: 48.78, lon: 9.18 },
  { ort: 'Augsburg', lat: 48.37, lon: 10.9 },
  { ort: 'München', lat: 48.14, lon: 11.58 },
  { ort: 'Freiburg', lat: 47.99, lon: 7.85 },
];
