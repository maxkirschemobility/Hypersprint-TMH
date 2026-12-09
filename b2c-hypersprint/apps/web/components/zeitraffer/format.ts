/** Stunde mit Nachkommastellen als Uhrzeit, z. B. 7.5 → "07:30". */
export function uhrzeit(t: number): string {
  const minuten = Math.min(24 * 60 - 1, Math.max(0, Math.floor(t * 60)));
  return `${String(Math.floor(minuten / 60)).padStart(2, '0')}:${String(minuten % 60).padStart(2, '0')}`;
}

export const eur2 = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
