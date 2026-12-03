import Faq from '../wissen/Faq';
import { BILD } from './bilder';
import { FUSS_LOGO_SVG } from './grafiken';
import { LogoMercedes, LogoRenault, LogoVolkswagen } from './Icons';

/** „Gut zu wissen.“: Fragen aus der eyond Wissensbasis (Kanal faq). */
export function Wissen() {
  return (
    <section className="screen faq eh-faq" id="fragen">
      <div className="wrap faq-grid">
        <div><h2 className="h2">Gut zu wissen.</h2></div>
        <div><Faq /></div>
      </div>
    </section>
  );
}

/** „eyond Home von The Mobility House Energy“. */
export function Unternehmen() {
  return (
    <section className="tmh" id="tmh" aria-labelledby="tmh-title">
      <div className="wrap tmh-grid eh-schmal">
        <div className="tmh-photo"><img src={BILD.tmh} alt="Frau steht vor Windrädern" /></div>
        <div className="tmh-text">
          <h2 id="tmh-title">eyond Home von The Mobility House Energy</h2>
          <p>The Mobility House ist der Experte im Bereich Elektromobilität mit über 15 Jahren Erfahrung und mehr als 80.000 Kunden weltweit. Heute bringen sie die Technologie, die für Renault, Mercedes, Volkswagen und Amazon entwickelt wurde, direkt an den Endkunden.</p>
          <ul className="oem" aria-label="Fahrzeughersteller"><li><LogoMercedes /></li><li><LogoRenault /></li><li><LogoVolkswagen /></li></ul>
          <a className="btn" href="#konfigurator">Jetzt berechnen</a>
        </div>
      </div>
    </section>
  );
}

const RECHTLICHES: [string, string][] = [
  ['Impressum', 'https://eyond.mobilityhouse.com/de_de/impressum'],
  ['Datenschutz', 'https://eyond.mobilityhouse.com/de_de/datenschutz'],
  ['Kontakt', 'https://eyond.mobilityhouse.com/de_de/hilfe-und-kontakt'],
  ['Hilfe', 'https://eyond.mobilityhouse.com/de_de/hilfe-und-kontakt'],
];

/** Fußbereich des Originals. */
export function Fuss() {
  return (
    <footer className="footer" id="fussnote">
      <div className="wrap eh-schmal">
        <div className="footer-row">
          <a className="flogo" href="#top" aria-label="eyond, zum Seitenanfang" dangerouslySetInnerHTML={{ __html: FUSS_LOGO_SVG }} />
          <nav aria-label="Rechtliches und Service">
            <ul>{RECHTLICHES.map(([t, href]) => <li key={t}><a href={href} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
          </nav>
        </div>
        <p className="footnote">Prototyp für den Nutzertest. Kompatibilität ist vorläufig; Kosten, Bonus und Ersparnis enthalten ausdrücklich markierte Annahmen. Das verbindliche Angebot erstellt der Installateur nach ausführlichem Installationscheck. Karten und Zitate sind Beispiele.</p>
        <p className="copy">© 2026 The Mobility House Energy GmbH</p>
      </div>
    </footer>
  );
}
