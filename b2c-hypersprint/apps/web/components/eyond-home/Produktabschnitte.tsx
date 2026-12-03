import { BILD } from './bilder';

/** „Überblick behalten“ (App) und „Offizieller Mercedes-Benz Partner“. */
export default function Produktabschnitte() {
  return (
    <>
      <section className="screen app-overview" id="app-overview">
        <div className="wrap k-grid">
          <div className="k-txt">
            <h2 className="h2">Überblick behalten</h2>
            <p className="lead">Der eyond Energiemanager basiert auf dem etablierten Solar Manager und ist mit 90 % aller Anlagen kompatibel. Mit der App behältst du an einer zentralen Stelle den Überblick über alle Stromflüsse und Daten.</p>
          </div>
          <div className="k-vis"><img src={BILD.app} alt="eyond Home App mit Energiefluss und Tagesverlauf" /></div>
        </div>
      </section>

      <section className="screen" id="mb-partner">
        <div className="wrap k-grid">
          <div className="k-txt">
            <h2 className="h2">Offizieller Mercedes-Benz Partner für bidirektionales Laden</h2>
            <p className="lead">In enger Abstimmung mit den Mercedes-Benz Qualitätsstandards entwickelt, damit die ChargeLine BiDi optimal zu deinem Fahrzeug passt. Die Batterie deines Mercedes-Benz wird auf bidirektionales Laden abgestimmt.</p>
            <a className="btn" href="#konfigurator">Jetzt berechnen</a>
          </div>
          <div className="k-vis"><img src={BILD.mercedes} alt="Mercedes-Benz GLC an einer ChargeLine BiDi in der Einfahrt" /></div>
        </div>
      </section>
    </>
  );
}
