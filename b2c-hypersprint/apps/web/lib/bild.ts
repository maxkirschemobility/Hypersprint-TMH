/** Fotos vor dem Senden verkleinern: spart Upload-Zeit im Mobilnetz und Bedrock-Tokens. */

export const MAX_KANTE = 1280;
export const JPEG_QUALITAET = 0.8;

/** Zielgröße mit längster Kante höchstens max; kleinere Bilder bleiben, wie sie sind. */
export function zielGroesse(breite: number, hoehe: number, max = MAX_KANTE): { breite: number; hoehe: number } {
  const lang = Math.max(breite, hoehe);
  if (!lang || lang <= max) return { breite, hoehe };
  const f = max / lang;
  return { breite: Math.max(1, Math.round(breite * f)), hoehe: Math.max(1, Math.round(hoehe * f)) };
}

function ladeBild(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Das Foto konnte nicht geöffnet werden.'));
    img.src = url;
  });
}

/** Datei oder URL (z. B. Demo-Bild) → verkleinerte JPEG-Data-URL. Nur im Browser. */
export async function verkleinern(quelle: Blob | string): Promise<string> {
  const url = typeof quelle === 'string' ? quelle : URL.createObjectURL(quelle);
  try {
    const img = await ladeBild(url);
    const { breite, hoehe } = zielGroesse(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const canvas = document.createElement('canvas');
    canvas.width = breite;
    canvas.height = hoehe;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Das Foto konnte nicht verarbeitet werden.');
    ctx.fillStyle = '#fff'; // transparente PNG/SVG nicht schwarz werden lassen
    ctx.fillRect(0, 0, breite, hoehe);
    ctx.drawImage(img, 0, 0, breite, hoehe);
    return canvas.toDataURL('image/jpeg', JPEG_QUALITAET);
  } finally {
    if (typeof quelle !== 'string') URL.revokeObjectURL(url);
  }
}
