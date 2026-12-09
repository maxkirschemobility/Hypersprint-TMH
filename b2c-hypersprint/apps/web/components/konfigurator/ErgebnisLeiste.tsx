'use client';

import { ganz, type Ergebnis } from '../../lib/konfigurator';
import './ergebnis-leiste.css';

/** Knopf und Dialog zur Übergabe an den Installateur (Feedback 20261204T102327-b01937, vorher „Mit Installateur umsetzen“). */
export const UMSETZEN = 'Angebot bei Installateur einholen';

/**
 * Feste Leiste unten im Kunden-Ergebnis (Feedback 20261203T202900-f571db, 20261203T203022-c9ebac): links die
 * Stromkosten pro Jahr mit eyond Home, dahinter die heutigen durchgestrichen; rechts „Angebot als PDF speichern“
 * (Dialog mit Name und E-Mail, dann Download) und „Angebot bei Installateur einholen“. Ohne passendes Setup nur die Knöpfe.
 */
export default function ErgebnisLeiste({ e, onPdf, onUmsetzen }: { e: Ergebnis; onPdf: () => void; onUmsetzen: () => void }) {
  return (
    <div className="kf-leiste" role="region" aria-label="Dein Ergebnis und nächster Schritt">
      <div className="kf-leiste-innen">
        {e.passtNicht ? null : (
          <p className="kf-leiste-kosten">
            <span>Stromkosten pro Jahr</span>
            <b>{`${ganz(e.nachher.netto)} €`}</b>
            <s aria-label={`heute ${ganz(e.vorher.netto)} €`}>{`${ganz(e.vorher.netto)} €`}</s>
          </p>
        )}
        <div className="kf-leiste-knoepfe">
          <button type="button" className="btn btn-ghost" onClick={onPdf}>Angebot als PDF speichern</button>
          <button type="button" className="btn" onClick={onUmsetzen}>{UMSETZEN}</button>
        </div>
      </div>
    </div>
  );
}
