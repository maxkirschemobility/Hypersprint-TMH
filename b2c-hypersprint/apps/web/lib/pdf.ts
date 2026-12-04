/**
 * Kleinstes PDF aus JPEG-Seiten, ohne Bibliothek: je Seite A4 hoch ein JPEG (DCTDecode), oben mit Rand eingepasst.
 * Für den Download „Angebot als PDF speichern“ im Home-Check (components/konfigurator/PdfSpeichern.tsx). Text ist nicht
 * auswählbar, das genügt für den Prototyp.
 */

export interface PdfBild { jpeg: Uint8Array; breitePx: number; hoehePx: number }

/** A4 hoch in Punkt (1/72 Zoll). */
export const A4 = { breite: 595.28, hoehe: 841.89 } as const;
const MM = 72 / 25.4;
/** Ränder wie im Druck (@page in druckblatt.css): 10 mm oben/unten, 14 mm links/rechts. */
export const RAND = { x: 14 * MM, y: 10 * MM } as const;
/** Breite zu Höhe des Inhaltsbereichs einer Seite. */
export const SEITE_VERHAELTNIS = (A4.breite - 2 * RAND.x) / (A4.hoehe - 2 * RAND.y);

const zahl = (n: number) => String(Math.round(n * 100) / 100);

/**
 * Schnitte [von, bis) in Pixeln für ein Bild der Höhe `hoehe`, wenn eine Seite `seite` Pixel hoch ist. Bis 20 % zu lang
 * bleibt es eine Seite (wird beim Einpassen etwas kleiner), sonst seitenweise.
 */
export function seitenSchnitte(hoehe: number, seite: number): [number, number][] {
  if (hoehe <= seite * 1.2) return [[0, hoehe]];
  const schnitte: [number, number][] = [];
  for (let von = 0; von < hoehe; von += seite) schnitte.push([von, Math.min(hoehe, von + seite)]);
  return schnitte;
}

/** Baut das PDF. Jede Seite: Bild in voller Inhaltsbreite, höchstens so hoch wie der Inhaltsbereich. */
export function pdfAusBildern(seiten: PdfBild[]): Uint8Array {
  const enc = new TextEncoder();
  const teile: Uint8Array[] = [];
  const offsets: number[] = [];
  let laenge = 0;
  const schreib = (t: string | Uint8Array) => {
    const b = typeof t === 'string' ? enc.encode(t) : t;
    teile.push(b);
    laenge += b.length;
  };
  const objekt = (nr: number, inhalt: string | (string | Uint8Array)[]) => {
    offsets[nr - 1] = laenge;
    schreib(`${nr} 0 obj\n`);
    for (const t of typeof inhalt === 'string' ? [inhalt] : inhalt) schreib(t);
    schreib('\nendobj\n');
  };

  // Kopf mit Binär-Kommentar (vier Bytes über 127), damit Programme die Datei als binär erkennen.
  schreib('%PDF-1.4\n%');
  schreib(new Uint8Array([0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  // 1 Katalog, 2 Seitenbaum, ab 3 je Seite: Seite, Inhalt, Bild.
  const seitenNr = seiten.map((_, i) => 3 + i * 3);
  objekt(1, '<< /Type /Catalog /Pages 2 0 R >>');
  objekt(2, `<< /Type /Pages /Kids [${seitenNr.map((n) => `${n} 0 R`).join(' ')}] /Count ${seiten.length} >>`);
  seiten.forEach((bild, i) => {
    const [seite, inhalt, img] = [seitenNr[i], seitenNr[i] + 1, seitenNr[i] + 2];
    const maxB = A4.breite - 2 * RAND.x;
    const maxH = A4.hoehe - 2 * RAND.y;
    const faktor = Math.min(maxB / bild.breitePx, maxH / bild.hoehePx);
    const b = bild.breitePx * faktor;
    const h = bild.hoehePx * faktor;
    const strom = `q ${zahl(b)} 0 0 ${zahl(h)} ${zahl(RAND.x)} ${zahl(A4.hoehe - RAND.y - h)} cm /Im0 Do Q`;
    objekt(seite, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.breite} ${A4.hoehe}] /Resources << /XObject << /Im0 ${img} 0 R >> >> /Contents ${inhalt} 0 R >>`);
    objekt(inhalt, `<< /Length ${strom.length} >>\nstream\n${strom}\nendstream`);
    objekt(img, [
      `<< /Type /XObject /Subtype /Image /Width ${bild.breitePx} /Height ${bild.hoehePx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bild.jpeg.length} >>\nstream\n`,
      bild.jpeg,
      '\nendstream',
    ]);
  });

  const xref = laenge;
  schreib(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`);
  for (const o of offsets) schreib(`${String(o).padStart(10, '0')} 00000 n \n`);
  schreib(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const pdf = new Uint8Array(laenge);
  let pos = 0;
  for (const t of teile) { pdf.set(t, pos); pos += t.length; }
  return pdf;
}
