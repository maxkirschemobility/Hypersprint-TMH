/** Begrüßung nach Uhrzeit (Stunde 0 bis 23): bis 11 Uhr „Guten Morgen“, bis 17 Uhr „Hallo“, danach „Guten Abend“. */
export function begruessung(stunde: number): string {
  if (stunde < 11) return 'Guten Morgen';
  if (stunde < 17) return 'Hallo';
  return 'Guten Abend';
}
