import '../offering/offering.css';
import './installateur.css';
import Abschluss from './Abschluss';
import Hero from './Hero';
import Kompatibilitaet from './Kompatibilitaet';
import Portal from './Portal';
import Schritte from './Schritte';
import Shop from './Shop';
import System from './System';
import Technik from './Technik';
import Vorteile from './Vorteile';

/** Installateur-Landingpage im Offering-Design (Wurzel .of, Klassen des Offering Studio, Ergänzungen unter .of .ins). */
export default function InstallateurLandingpage() {
  return (
    <div className="of ins">
      <Hero />
      <Vorteile />
      <System />
      <Technik />
      <Kompatibilitaet />
      <Portal />
      <Schritte />
      <Shop />
      <Abschluss />
    </div>
  );
}
