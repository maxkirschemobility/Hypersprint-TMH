import { simuliere, uhrBei, type Einstellungen } from '../../lib/zeitraffer';
import { BuehneBei } from '../zeitraffer/Abspieler';
import { uhrzeit } from '../zeitraffer/format';
import './so-funktionierts-simulation.css';

/**
 * Beispieltag ohne Konfigurator: Sommer (mittags kräftig Sonne, ab 22 Uhr dunkel), Auto morgens um 7 weg und mittags
 * zurück. Die Anlage entspricht dem Beispieltag (10 kWp, 4.000 kWh Haus, kein Heimspeicher), nur die Fahrt ist länger
 * (30 kWh), damit das Auto nachts noch günstig aus dem Netz nachlädt.
 */
export const SIM_EINSTELLUNGEN: Einstellungen = {
  saison: 'sommer', unterwegs: true, abfahrt: 7, rueckkehr: 12, minAkku: 30, zielAkku: 80,
  anlage: { pvKwp: 10, speicherKwh: 0, hausKwhJahr: 4000, autoKwhJahr: 30 * 365, bidi: true },
};

/**
 * Position im Tag (Stunden ab Mittag) je Schritt, chronologisch, damit die Sonne nur in eine Richtung wandert:
 * Verbinden 12:00 (Auto gerade heim, Sonne versorgt Haus und Auto), Sonne nutzen 14:00 (Auto lädt mit Sonne),
 * Zurückgeben 22:30 (dunkel, Auto versorgt das Haus, nichts ins Netz), Bonus 02:30 (Auto lädt nachts günstig zu Hause).
 */
export const SIM_ZEITEN = [0, 2, 10.5, 14.5] as const;

const TAG = simuliere(SIM_EINSTELLUNGEN);

/**
 * Standbild der Bühne in der rechten Spalte von „So funktioniert's“: feste Uhrzeit je Schritt, ohne Uhrzeit-,
 * Preis- und Werteanzeige und ohne Zeit-Wiedergabe. Einzige Bewegung sind die Stromflüsse (bei
 * prefers-reduced-motion ebenfalls statisch); Übergänge von Licht und Auto sind hier aus (CSS).
 */
export default function SoFunktioniertsSimulation({ schritt }: { schritt: number }) {
  const t = SIM_ZEITEN[schritt] ?? SIM_ZEITEN[0];
  return (
    <div className="how-sim" data-uhr={uhrzeit(uhrBei(t))}>
      <BuehneBei tag={TAG} e={SIM_EINSTELLUNGEN} t={t} nurBuehne />
    </div>
  );
}
