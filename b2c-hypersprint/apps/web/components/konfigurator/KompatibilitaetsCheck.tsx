'use client';

import { useState } from 'react';
import { START_ZUSTAND, type Geraet, type GeraetFeld } from '../../lib/konfigurator';
import {
  LEERE_FAHRZEUGWAHL, TEXTE, zusammenfassung, type Fahrzeugwahl, type Zielgruppe,
} from '../../lib/kompatibilitaet/check';
import FahrzeugWahl from './FahrzeugWahl';
import GeraetCheck from './GeraetCheck';
import { VarianteKontext } from './variante';
import '../offering/offering.css';
import './konfigurator.css';
import './kompatibilitaets-check.css';

const FELDER: readonly GeraetFeld[] = ['pv', 'speicher', 'wp'];

/**
 * Kompatibilitäts-Check des Konfigurators ohne den übrigen Konfigurator-Zustand: drei Geräte-Checks, Fahrzeug
 * und darunter die Zusammenfassung im Stil des Original-Mocks `i-kmock`. Muss innerhalb von `.of` liegen.
 * `#cfg.kf` übernimmt die Formularstile des Konfigurators; nicht auf einer Seite zusammen mit dem Konfigurator verwenden.
 */
export default function KompatibilitaetsCheck({ zielgruppe = 'kunde' }: { zielgruppe?: Zielgruppe }) {
  const [geraete, setGeraete] = useState<Record<GeraetFeld, Geraet>>(START_ZUSTAND.geraete);
  const [fahrzeug, setFahrzeug] = useState<Fahrzeugwahl>(LEERE_FAHRZEUGWAHL);
  const zeilen = zusammenfassung({ geraete, fahrzeug }, zielgruppe);
  return (
    <VarianteKontext.Provider value={zielgruppe}>
    <div id="cfg" className="kf kc">
      <div className="kc-checks">
        {FELDER.map((feld) => (
          <GeraetCheck key={feld} feld={feld} geraet={geraete[feld]} onGeraet={(g) => setGeraete((alt) => ({ ...alt, [feld]: g }))} />
        ))}
        <FahrzeugWahl wahl={fahrzeug} onWahl={(teil) => setFahrzeug((alt) => ({ ...alt, ...teil }))} />
      </div>
      <div className="i-kmock" aria-live="polite" aria-label="Ergebnis des Kompatibilitäts-Checks">
        <div className="km-h"><b>Kompatibilitäts-Check</b><small>{TEXTE[zielgruppe].untertitel}</small></div>
        {zeilen.map((z) => (
          <div key={z.geraet} className="km-row"><span>{z.geraet}</span><em>{z.wahl}</em><i className={z.art}>{z.status}</i></div>
        ))}
      </div>
    </div>
    </VarianteKontext.Provider>
  );
}
