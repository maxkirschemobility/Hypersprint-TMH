import type { Einstellungen } from '../../lib/zeitraffer';
import ZeitrafferModi from './ZeitrafferModi';
import './kundenlink.css';

/** Kopf, Überschrift und Zeitraffer, je nach Ansicht für den Installateur am Küchentisch oder den Kunden am Handy. */
export default function ZeitrafferAnsicht({ kunde, start }: { kunde: boolean; start: Einstellungen }) {
  return (
    <>
      <div className="zr__kopf">
        <img src="/logos/eyond-logo-on-bright.svg" alt="eyond Home" className="zr__logo" />
        {kunde ? (
          <span className="zr__tag">Von deinem Installateur · Beispielrechnung</span>
        ) : (
          <>
            <span className="zr__tag">Kundentermin · Prototyp mit Beispieldaten</span>
            <a href="/partner/#leads" className="zr__zurueck">Zum Installateur-Portal</a>
          </>
        )}
      </div>
      <h1>{kunde ? 'Dein Tag mit Bidi' : 'Ein Tag mit Bidi'}</h1>
      <p className="zr__lead">
        {kunde
          ? 'So sieht ein Tag bei dir aus, mit den Werten aus deinem Termin: Dein Auto versorgt abends dein Haus und ist trotzdem morgens bereit. Spiel den Tag ab und probier eigene Zeiten aus.'
          : 'Erst dein Zuhause: Dein Auto versorgt zuerst dein Haus (Vehicle-to-Home). Du legst fest, wann du losfährst und wie viel Akku mindestens bleibt. Einspeisen ins Netz kommt später.'}
      </p>
      <ZeitrafferModi kunde={kunde} einstellungen={start} />
    </>
  );
}
