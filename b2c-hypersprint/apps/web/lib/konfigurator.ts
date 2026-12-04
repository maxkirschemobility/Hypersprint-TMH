/**
 * Konfigurator „Dein Home-Check“ (Offering Studio, 03.12.2026), Kund:innen-Sicht.
 * Sammel-Export, damit bestehende Importe `lib/konfigurator` weiter funktionieren. Die Logik liegt in lib/konfigurator/:
 * zustand (Typen, Stammdaten, Startwerte) → format (Formatierung, Monate) → geraete (Kompatibilität), fahrzeug (Freitext-Auswahl) → fragen (Schritte,
 * Pflichtangaben) → rechnung (Jahresmodell, Ergebnis, Installateur-Optionen) und link (Vorbelegung aus URL, Konfig-Link).
 */
export * from './konfigurator/zustand';
export * from './konfigurator/format';
export * from './konfigurator/geraete';
export * from './konfigurator/fahrzeug';
export * from './konfigurator/fragen';
export * from './konfigurator/rechnung';
export * from './konfigurator/link';
