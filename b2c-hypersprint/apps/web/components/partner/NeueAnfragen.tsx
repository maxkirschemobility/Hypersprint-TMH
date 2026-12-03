import type { HTMLAttributes, ReactNode } from 'react';
import { ANTWORT_FRIST, karteOeffnet, tasteOeffnet } from '../../lib/neue-anfragen';
import Badge from '../ui/Badge';
import NavIcon from './NavIcon';
import './neue-anfragen.css';

/** Große Knöpfe „Annehmen“ / „Passt nicht“ für eine neue Anfrage, optional davor „Details ansehen“. */
export function AntwortKnoepfe({ annehmen, abgeben, details }: { annehmen: () => void; abgeben: () => void; details?: () => void }) {
  return (
    <div className="pa-aktionen na-knoepfe">
      {details ? <button type="button" className="btn pa-btn pa-btn--hell na-knopf" onClick={details}>Details ansehen</button> : null}
      <button type="button" className="btn pa-btn na-knopf" onClick={annehmen}>Annehmen</button>
      <button type="button" className="btn pa-btn pa-btn--hell na-knopf" onClick={abgeben}>Passt nicht</button>
    </div>
  );
}

/**
 * Macht die Karte einer offenen Anfrage anklickbar und per Tastatur (Enter/Leertaste) bedienbar. Klicks auf Knöpfe,
 * Links oder die Prüfliste in der Karte lösen nur ihre eigene Aktion aus.
 */
export function klickbareKarte(oeffnen: () => void): HTMLAttributes<HTMLLIElement> {
  return {
    tabIndex: 0,
    onClick: (e) => { if (karteOeffnet(e.target)) oeffnen(); },
    onKeyDown: (e) => { if (tasteOeffnet(e.key, e.target === e.currentTarget)) { e.preventDefault(); oeffnen(); } },
  };
}

/** Hervorgehobener Bereich ganz oben in „Deine Leads“: alle Anfragen, die noch auf Annehmen oder Abgeben warten. */
export function NeueAnfragen({ anzahl, children }: { anzahl: number; children: ReactNode }) {
  return (
    <section id="neue-anfragen" className="na" aria-labelledby="na-titel">
      <div className="na-kopf">
        <span className="na-glocke" aria-hidden="true"><NavIcon name="glocke" size={22} /></span>
        <h2 id="na-titel">Neue Anfragen – bitte reagieren</h2>
        <Badge ton="info" className="na-zahl">{anzahl}<span className="pa-sr"> offen</span></Badge>
      </div>
      <p className="na-frist">{ANTWORT_FRIST}</p>
      <ul className="pa-leads na-liste">{children}</ul>
    </section>
  );
}
