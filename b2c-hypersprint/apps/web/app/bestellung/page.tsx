import type { Metadata } from 'next';
import OfferingSeite from '../../components/offering/OfferingSeite';
import Bestellung from '../../components/bestellung/Bestellung';

export const metadata: Metadata = { title: 'Angebot für dein Haus (Prototyp) – eyond Home hyperSPRINT', robots: { index: false } };

/** Bestellstrecke, Einstieg aus den Landingpages der Wärme-Segmente (?segment=hot&sm=mit). Ohne Nav, wie ein eigener Funnel. */
export default function BestellungPage() {
  return (
    <OfferingSeite ohneRahmen klasse="bs">
      <div className="bs__kopf">
        <img src="/logos/eyond-logo-on-bright.svg" alt="eyond Home" className="bs__logo" />
        <span className="bs__tag">Prototyp · nichts wird gespeichert oder versendet</span>
      </div>
      <h1>Angebot für dein Haus</h1>
      <Bestellung />
    </OfferingSeite>
  );
}
