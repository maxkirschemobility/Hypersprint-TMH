import type { Eintrag } from '../content/changelog';

export interface Tag { datum: string; eintraege: Eintrag[] }

/** Einträge nach Tag gruppiert, neuester Tag zuerst, innerhalb des Tages neueste Uhrzeit zuerst. */
export function nachTag(eintraege: readonly Eintrag[]): Tag[] {
  const sortiert = [...eintraege].sort((a, b) => `${b.datum} ${b.uhrzeit}`.localeCompare(`${a.datum} ${a.uhrzeit}`));
  const tage: Tag[] = [];
  for (const e of sortiert) {
    const letzter = tage[tage.length - 1];
    if (letzter?.datum === e.datum) letzter.eintraege.push(e);
    else tage.push({ datum: e.datum, eintraege: [e] });
  }
  return tage;
}

export function datumLang(datum: string): string {
  return new Date(`${datum}T12:00:00`).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
}
