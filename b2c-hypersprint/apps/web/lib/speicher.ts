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

/**
 * Löscht alle Einträge in localStorage und sessionStorage außer `behalten` (Zurücksetzen vor einem Interview).
 * Liefert die Anzahl gelöschter Einträge; gesperrter Speicher zählt als leer.
 */
export function leereAusser(behalten: readonly string[]): number {
  let anzahl = 0;
  for (const art of ['localStorage', 'sessionStorage'] as const) {
    try {
      if (typeof window === 'undefined') return anzahl;
      const s = window[art];
      const weg = Array.from({ length: s.length }, (_, i) => s.key(i)).filter((k): k is string => k !== null && !behalten.includes(k));
      for (const k of weg) s.removeItem(k);
      anzahl += weg.length;
    } catch { /* Speicher gesperrt: nichts zu löschen */ }
  }
  return anzahl;
}
