/** Konfigurator: Schritte und die Regeln, wann eine Frage beantwortet ist. */
import type { Variante } from '../../content/konfigurator-texte';
import { plzOk } from './format';
import { hatAuto, smartMeterNoetig, type GeraetFeld, type KonfigZustand } from './zustand';

// ---------- Schritte ----------

/** Reihenfolge: Haus, dann die Geräte im Haus (je mit optionalem Kompatibilitätsfeld), Auto, vorhandener Energiemanager, Tarif. */
export const SCHRITTE = ['house', 'pv', 'speicher', 'wp', 'auto', 'hems', 'tarif', 'result'] as const;
export type Schritt = (typeof SCHRITTE)[number];
export const ERGEBNIS = SCHRITTE.length - 1;

/** Installateur-Variante: ohne Tarif-Schritt, gerechnet wird mit Standardwerten (`mitStandardtarif`). */
const SCHRITTE_INSTALLATEUR: readonly Schritt[] = SCHRITTE.filter((s) => s !== 'tarif');

/** Schritte der Variante, das Ergebnis ist immer der letzte. */
export const schritteFuer = (variante: Variante = 'kunde'): readonly Schritt[] => (variante === 'installateur' ? SCHRITTE_INSTALLATEUR : SCHRITTE);
export const ergebnisIndex = (variante: Variante = 'kunde'): number => schritteFuer(variante).length - 1;

export const SCHRITT_LABEL: Record<Exclude<Schritt, 'result'>, string> = {
  house: 'Zuhause', pv: 'PV', speicher: 'Speicher', wp: 'Wärmepumpe', auto: 'E-Auto', hems: 'Energiemanager', tarif: 'Tarif',
};
/** Felder mit Hersteller-Angabe: Kompatibilitäts-Checks der Geräte und der vorhandene Energiemanager. */
export type HerstellerFeld = GeraetFeld | 'hems';

/**
 * Fehlt im Schritt noch der Hersteller eines vorhandenen Geräts (PV/Wechselrichter, Speicher, Wärmepumpe, Energiemanager)?
 * Gilt für Kunde und Installateur gleich. Ein Typenschild-Foto zählt, sobald es einen Namen liefert (`geraetAusFoto`).
 * `null`, wenn nichts fehlt oder die Grundantwort selbst noch offen ist.
 */
export function fehlenderHersteller(z: KonfigZustand, schritt: Schritt): HerstellerFeld | null {
  const leer = (feld: GeraetFeld) => !z.geraete[feld].name.trim();
  switch (schritt) {
    case 'pv': return z.pv === 'ja' && leer('pv') ? 'pv' : null;
    case 'speicher': return z.speicher === 'ja' && leer('speicher') ? 'speicher' : null;
    case 'wp': return z.wp === 'ja' && leer('wp') ? 'wp' : null;
    case 'hems': return z.hems === 'ja' && !z.hemsHersteller.trim() ? 'hems' : null;
    default: return null;
  }
}

/** Ist die Grundfrage des Schritts beantwortet (ohne Hersteller-Pflicht)? */
function antwortOk(z: KonfigZustand, schritt: Schritt): boolean {
  switch (schritt) {
    case 'house': return plzOk(z.plz) && Boolean(z.stellplatz);
    case 'pv': return Boolean(z.pv);
    case 'speicher': return Boolean(z.speicher);
    case 'wp': return Boolean(z.wp);
    case 'auto': return z.auto === 'nein' || (hatAuto(z) && Boolean(z.marke) && (z.marke !== 'mercedes' || Boolean(z.modell)) && Boolean(z.wallbox));
    case 'hems': return Boolean(z.hems);
    // Tarif: Wechsel ist vorausgewählt; ohne Antwort (alter Link) rechnen wir mit dem bisherigen Tarif.
    // Mit Wechsel ist die Smart-Meter-Frage Pflicht, ohne Wechsel braucht es keinen Smart Meter.
    case 'tarif': return !smartMeterNoetig(z) || Boolean(z.smartMeter);
    default: return true;
  }
}

/** Darf „Weiter“ geklickt werden? Fehlt nur der Hersteller, zeigt der Klick die Meldung am Feld statt weiterzugehen. */
export const weiterKlickbar = (z: KonfigZustand, schritt: Schritt): boolean => antwortOk(z, schritt);

/**
 * Ist der Schritt vollständig beantwortet (Weiter möglich)? Ein vorhandenes Gerät braucht in beiden Varianten einen Hersteller;
 * `variante` bleibt für die Aufrufer, die Regel ist dieselbe.
 */
export function frageOk(z: KonfigZustand, schritt: Schritt, _variante: Variante = 'kunde'): boolean {
  return antwortOk(z, schritt) && !fehlenderHersteller(z, schritt);
}
