/**
 * Konditionen von eyond Home – Arbeitsstand Offering Studio (Konfigurator vom 03.12.2026).
 * Einzige Quelle für Preise, Gebühren, Tarif und Bonus in der ganzen App (Konfigurator, Bestellstrecke, Zeitraffer, Installateur-Portal).
 * Alles Annahmen für den Nutzertest, nicht verhandelt.
 */
export const KONDITIONEN = {
  /** eyond Energiemanager (HEMS), UVP ohne Installation, € */
  emPreis: 799,
  /** ChargeLine BiDi, UVP ohne Installation, € */
  clPreis: 2990,
  /** Gebühr Energiemanager, € pro Monat (entfällt bis zum Tarifwechsel) */
  hemsMonat: 6,
  /** eyond Stromtarif: Arbeitspreis ct/kWh und Grundpreis € pro Monat */
  eyondCt: 33,
  grundpreis: 14,
  /** Bonus (Arbeitsstand): steuerbarer Heimspeicher und Wärmepumpe € pro Monat, Auto ct je zu Hause geladener kWh */
  bonusSpeicher: 10,
  bonusWp: 5,
  bonusAutoCt: 10,
  /** Smart Meter über Metrify: Einbau kostenfrei, Messkosten € pro Jahr */
  meterJahr: 99,
  /** Reduziertes Netzentgelt nach §14a EnWG für steuerbare Wallbox, € pro Jahr */
  par14aYear: 150,
  /** Einspeisevergütung PV, ct/kWh */
  einspeiseCt: 8,
  /** Vergleich, wenn Kund:in keinen eigenen Tarif nennt: ct/kWh und € pro Monat */
  vergleichCt: 36,
  vergleichGrundpreis: 14,
} as const;

/** Paketpreis Wallbox + Energiemanager, UVP ohne Installation. */
export const PAKETPREIS = KONDITIONEN.emPreis + KONDITIONEN.clPreis;
