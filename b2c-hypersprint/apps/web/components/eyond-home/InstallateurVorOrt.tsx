'use client';

import { useState } from 'react';
import { partnerOrt } from '../../lib/eyond-home';
import { BILD } from './bilder';
import { IconOrt } from './Icons';

type Ergebnis = { titel: string; text: string; tags: boolean };

const START: Ergebnis = { titel: 'Gib deine Postleitzahl ein.', text: 'Wir zeigen dir einen Partnerbetrieb in deiner Nähe.', tags: false };

/** „Dein Installateur vor Ort.“: PLZ-Eingabe mit Beispiel-Partner, statische Karte. */
export default function InstallateurVorOrt() {
  const [plz, setPlz] = useState('');
  const [ergebnis, setErgebnis] = useState<Ergebnis>(START);

  const suche = () => {
    const ort = partnerOrt(plz);
    setErgebnis(ort
      ? { titel: `Partner in deiner Nähe: eyond Partnerbetrieb in ${ort}`, text: 'Beispiel-Eintrag. Echte Partnerdaten folgen.', tags: true }
      : { titel: 'Bitte gib eine Postleitzahl ein.', text: 'Mindestens zwei Ziffern, zum Beispiel 10115.', tags: false });
  };

  return (
    <section className="screen inst" id="installateure">
      <div className="wrap inst-grid">
        <div>
          <h2 className="h2">Dein Installateur vor Ort.</h2>
          <p className="lead">Ein Partnerbetrieb in deiner Nähe. Von der Beratung bis zum Service.</p>
          <form className="plz" onSubmit={(e) => { e.preventDefault(); suche(); }}>
            <label htmlFor="plz-in">Partner in deiner Nähe finden
              <input id="plz-in" type="text" inputMode="numeric" maxLength={5} placeholder="Postleitzahl" autoComplete="postal-code"
                value={plz} onChange={(e) => setPlz(e.target.value.replace(/\D/g, ''))} />
            </label>
            <button className="btn btn-light" type="submit">Suchen</button>
          </form>
          <div className="inst-card" aria-live="polite">
            <span className="av" aria-hidden="true"><IconOrt farbe="#000022" groesse={22} /></span>
            <div>
              <h4>{ergebnis.titel}</h4><small>{ergebnis.text}</small>
              {ergebnis.tags ? <div className="tags"><span>Beratung vor Ort</span><span>Installation</span><span>Service</span></div> : null}
            </div>
          </div>
        </div>
        <div>
          <div className="map">
            <img className="map-dots" src={BILD.partnerkarte} alt="Deutschlandkarte mit Partnerbetrieben" />
            <span className="map-note">Kartenpunkte: Beispieldaten</span>
          </div>
        </div>
      </div>
    </section>
  );
}
