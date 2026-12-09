import ZeitrafferModi from '../zeitraffer/ZeitrafferModi';
import './kundentermin.css';
import { Seitenkopf } from './Seitenkopf';

/**
 * Bidi-Zeitraffer für den Kundentermin, nur nach der Anmeldung (Feedback 03.12.: nicht mehr öffentlich auf der Landingpage).
 * Derselbe Baustein wie /zeitraffer/, mit Reglern und Kunden-Link/QR; die Seite /zeitraffer/ bleibt für den Kunden-Link bestehen.
 */
export function Kundentermin() {
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="kundentermin" titel="Ein Tag mit Bidi">
        Zeig deinem Kunden in einer Minute, wie Auto, Haus und Tarif einen Tag lang zusammenarbeiten. Stell Abfahrt, Rückkehr und Akku auf seinen Alltag ein und schick ihm den Tag als Link oder QR-Code.
      </Seitenkopf>
      {/* `zr` liefert die Farben des Zeitraffers, kundentermin.css nimmt die Seitenmaße der Vorführung /zeitraffer/ zurück. */}
      <div className="zr pa-zr">
        <ZeitrafferModi />
      </div>
    </section>
  );
}
