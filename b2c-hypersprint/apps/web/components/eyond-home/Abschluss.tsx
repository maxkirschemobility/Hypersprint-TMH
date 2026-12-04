import Faq from '../wissen/Faq';
import { BILD } from './bilder';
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

/** Homepage von The Mobility House (Feedback 20261203T200811-da512a). */
export const TMH_HOMEPAGE = 'https://www.mobilityhouse.com/de_de/';

/** „eyond Home von The Mobility House Energy“; „Mehr erfahren“ öffnet die Mobility-House-Homepage im neuen Tab. */
export function Unternehmen() {
  return (
    <section className="tmh" id="tmh" aria-labelledby="tmh-title">
      <div className="wrap tmh-grid eh-schmal">
        <div className="tmh-photo"><img src={BILD.tmh} alt="Frau steht vor Windrädern" /></div>
        <div className="tmh-text">
          <h2 id="tmh-title">eyond Home von The Mobility House Energy</h2>
          <p>The Mobility House ist der Experte im Bereich Elektromobilität mit über 15 Jahren Erfahrung und mehr als 80.000 Kunden weltweit. Heute bringen sie die Technologie, die für Renault, Mercedes, Volkswagen und Amazon entwickelt wurde, direkt an den Endkunden.</p>
          <ul className="oem" aria-label="Fahrzeughersteller"><li><LogoMercedes /></li><li><LogoRenault /></li><li><LogoVolkswagen /></li></ul>
          <a className="btn" href={TMH_HOMEPAGE} target="_blank" rel="noreferrer">Mehr erfahren</a>
        </div>
      </div>
    </section>
  );
}
