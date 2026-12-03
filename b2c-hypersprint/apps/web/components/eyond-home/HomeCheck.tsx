import '../offering/offering.css';
import './eyond-home.css';
import Fuss from '../rahmen/Fuss';
import Kopf from '../rahmen/Kopf';
import KonfiguratorMitSimulation from '../konfigurator/KonfiguratorMitSimulation';
import { LANDINGPAGE_PFAD } from '../../lib/homeCheck';
import EnergyManagerChat from '../chat/LazyEnergyManagerChat';

/** Eigene Seite des Home-Checks im Rahmen der Landingpage: Kopf nur mit eyond-Logo, Konfigurator, Fuß. */
export default function HomeCheck() {
  return (
    <div className="of eh eh-homecheck">
      <Kopf start={LANDINGPAGE_PFAD} startLabel="eyond Home – zur Startseite" />
      <main id="top">
        <section className="screen eh-konfigurator" id="konfigurator" aria-labelledby="konfigurator-titel">
          <div className="wrap">
            <h2 className="h2" id="konfigurator-titel">Was bringt eyond Home bei dir?</h2>
            <KonfiguratorMitSimulation />
          </div>
        </section>
      </main>
      <Fuss />
      <EnergyManagerChat />
    </div>
  );
}
