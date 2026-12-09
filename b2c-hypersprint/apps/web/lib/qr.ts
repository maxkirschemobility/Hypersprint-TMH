import qrcode from 'qrcode-generator';

/** QR-Code als SVG-Pfad: ein Quadrat je dunklem Modul, Koordinaten in Modulen (Ruhezone außen herum). */
export function qrPfad(text: string, ruhezone = 2): { groesse: number; d: string } {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) d += `M${c + ruhezone} ${r + ruhezone}h1v1h-1z`;
    }
  }
  return { groesse: n + 2 * ruhezone, d };
}
