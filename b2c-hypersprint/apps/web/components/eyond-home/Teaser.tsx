'use client';

import { useEffect, useState } from 'react';
import { BESTAND_EVENT, teaserErsparnis, vorbelegungAusTeaser, zahl } from '../../lib/eyond-home';
import { vorbelegungAusUrl } from '../../lib/konfigurator';

const MIN = 2000;
const MAX = 8000;

function JaNein({ wert, onWert, name }: { wert: boolean; onWert: (w: boolean) => void; name: string }) {
  return (
    <div className="seg" role="group" aria-label={name}>
      <button type="button" aria-pressed={wert} onClick={() => onWert(true)}>Ja</button>
      <button type="button" aria-pressed={!wert} onClick={() => onWert(false)}>Nein</button>
    </div>
  );
}

/** Ersparnis-Teaser „Was ist für dich drin?“ im Hero. */
export default function Teaser() {
  const [hh, setHh] = useState(4000);
  const [auto, setAuto] = useState(true);
  const [pv, setPv] = useState(true);
  // Newsletter-Segment (z. B. cold = noch keine PV) belegt die PV-Frage wie im Hero-Text vor.
  useEffect(() => { if (vorbelegungAusUrl(window.location.search).pv === 'nein') setPv(false); }, []);
  /** Angaben in den Konfigurator übernehmen, damit niemand sie zweimal eingibt. */
  const uebergeben = () => window.dispatchEvent(new CustomEvent(BESTAND_EVENT, { detail: vorbelegungAusTeaser(hh, pv, auto) }));
  const ersparnis = teaserErsparnis({ hh, auto, pv });
  const fuellung = `${((hh - MIN) / (MAX - MIN)) * 100}%`;

  return (
    <form className="teaser" id="teaser" aria-labelledby="t-title" onSubmit={(e) => e.preventDefault()}>
      <h2 id="t-title">Was ist für dich drin?</h2>
      <div className="t-row"><label htmlFor="t-hh">Stromverbrauch Haus</label><b>{zahl(hh)} kWh</b></div>
      <input id="t-hh" type="range" min={MIN} max={MAX} step={250} value={hh}
        style={{ ['--p' as string]: fuellung }} onChange={(e) => setHh(Number(e.target.value))} />
      <div className="t-grid">
        <div><label>PV-Anlage</label><JaNein name="PV-Anlage" wert={pv} onWert={setPv} /></div>
        <div><label>E-Auto</label><JaNein name="E-Auto" wert={auto} onWert={setAuto} /></div>
      </div>
      <div className="t-out" aria-live="polite">
        <span>Mögliche Ersparnis pro Jahr</span>
        <b className="big">{ersparnis ? `rund ${zahl(ersparnis)} €` : '–'}</b>
        <small>{auto ? 'Grobe Schätzung mit Beispielpreisen' : 'Ohne E-Auto zeigen wir dir im Check passende Alternativen.'}</small>
      </div>
      <a className="btn" href="#konfigurator" onClick={uebergeben}>Jetzt berechnen</a>
      <p className="t-note">Beispiel {pv ? 'mit 9 kWp PV-Anlage' : 'ohne PV-Anlage'}, kompatiblem Mercedes-Benz, eyond Stromtarif und Smart Meter, inklusive Energiemanager-Gebühr. Keine Prognose.</p>
    </form>
  );
}
