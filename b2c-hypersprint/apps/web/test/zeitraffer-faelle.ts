import type { Einstellungen } from '../lib/zeitraffer';

/**
 * Einstellungen, deren Ergebnis ohne Anlage in zeitraffer-basis.json festgehalten ist.
 * Neu erzeugt am 03.12.2026, weil sich die Preise bewusst geändert haben (Flex-Tagesmittel 33 ct, Vergleich 36 ct).
 */
export const FAELLE: Partial<Einstellungen>[] = [
  {},
  { saison: 'sommer' },
  { unterwegs: false },
  { saison: 'sommer', unterwegs: false, minAkku: 10, zielAkku: 60, abfahrt: 6, rueckkehr: 20 },
  { saison: 'winter', minAkku: 50, zielAkku: 100, abfahrt: 5, rueckkehr: 23 },
];
