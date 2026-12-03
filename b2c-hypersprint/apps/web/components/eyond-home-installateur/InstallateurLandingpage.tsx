import '../offering/offering.css';
import './installateur.css';
import Fuss from '../rahmen/Fuss';
import Kopf from '../rahmen/Kopf';
import { INSTALLATEUR_CTA, INSTALLATEUR_LINKS, INSTALLATEUR_LOGO } from '../rahmen/links';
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
    <div className="of ins" id="top">
      <Kopf scroll logoMitTmh start={INSTALLATEUR_LOGO.href} startLabel={INSTALLATEUR_LOGO.label} links={INSTALLATEUR_LINKS} cta={INSTALLATEUR_CTA} />
      <Hero />
      <Vorteile />
      <System />
      <Technik />
      <Kompatibilitaet />
      <Portal />
      <Schritte />
      <Shop />
      <Abschluss />
      <Fuss logoMitTmh />
    </div>
  );
}
