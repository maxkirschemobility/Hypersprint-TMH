/**
 * Browser-Speicher (localStorage) abgesichert: In Edge/Safari mit gesperrtem Website-Speicher, im privaten Modus
 * oder bei vollem Speicher wirft schon der Zugriff. Dann gilt: nichts gemerkt, die Seite läuft trotzdem weiter.
 */
export function lies(schluessel: string): string | null {
  try { return typeof window === 'undefined' ? null : window.localStorage.getItem(schluessel); } catch { return null; }
}

export function schreib(schluessel: string, wert: string): void {
  try { if (typeof window !== 'undefined') window.localStorage.setItem(schluessel, wert); } catch { /* Speicher gesperrt: nicht merken */ }
}
