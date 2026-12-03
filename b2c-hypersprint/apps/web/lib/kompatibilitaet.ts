/**
 * Kompatibilitätsliste: Sammel-Export, damit bestehende Importe `lib/kompatibilitaet` weiter funktionieren.
 * Die Logik liegt in lib/kompatibilitaet/: geraete (Liste, Klassen, Suche), liste (Darstellung der Geräteliste)
 * und check (Zusammenfassung des Kompatibilitäts-Checks, importiert lib/konfigurator und wird deshalb direkt importiert).
 */
export * from './kompatibilitaet/geraete';
export * from './kompatibilitaet/liste';
