import '../offering/offering.css';
import './kompatibilitaet-offering.css';
import Fuss from '../rahmen/Fuss';
import Kopf from '../rahmen/Kopf';
import { KOMPATIBILITAET_LINKS, MARKETING_CTA } from '../rahmen/links';
import Kompatibilitaet from './Kompatibilitaet';
import KompatibilitaetsCheck from '../konfigurator/KompatibilitaetsCheck';
import Icon from '../eyond-home-installateur/Icon';

const PUNKTE = [
  'Wechselrichter, Speicher und Wärmepumpe nach Hersteller und Modell',
  'Dein Auto mit Hersteller, Modell und Baujahr',
  'Sofort ein Ergebnis, ohne Anmeldung',
];

/** /kompatibilitaet/ im Offering-Design: oben der Kompatibilitäts-Check, darunter die vollständige Geräteliste. */
export default function KompatibilitaetSeite() {
  return (
    <div className="of kp">
      <Kopf links={KOMPATIBILITAET_LINKS} cta={MARKETING_CTA} />
      <main id="top">
        <section className="kp-check" aria-labelledby="kp-titel">
          <div className="wrap k-grid">
            <div className="k-txt">
              <span className="eyebrow">Kompatibilitäts-Check</span>
              <h1 id="kp-titel">Passt eyond Home zu deiner Anlage?</h1>
              <p className="lead">Wähl deine Geräte und dein Auto aus. Du siehst sofort, was schon mit eyond Home zusammenarbeitet und wo dein Installateur genauer hinschaut.</p>
              <ul className="i-ticks">
                {PUNKTE.map((p) => <li key={p}><Icon name="haken" size={18} />{p}</li>)}
              </ul>
              <div className="kp-knoepfe">
                <a className="btn" href="/eyond-home/home-check/">Jetzt Potenzial berechnen</a>
                <a className="link-more" href="#alle-geraete">Alle Geräte durchsuchen <Icon name="pfeil" size={18} /></a>
              </div>
            </div>
            <KompatibilitaetsCheck zielgruppe="kunde" />
          </div>
        </section>
        <section className="kp-liste" id="alle-geraete" aria-labelledby="kp-liste-titel">
          <div className="wrap">
            <h2 className="h2" id="kp-liste-titel">Alle Geräte durchsuchen</h2>
            <Kompatibilitaet />
          </div>
        </section>
      </main>
      <Fuss />
    </div>
  );
}
