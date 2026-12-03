'use client';

import { useState } from 'react';
import { BILD } from './bilder';
import { GERAETE, type DetailArt } from './Details';
import { PfeilRechts } from './Icons';

const CHIPS: [keyof typeof GERAETE, string][] = [['pv', 'PV-Anlage'], ['sp', 'Heimspeicher'], ['wp', 'Wärmepumpe']];

/** „Nachrüsten statt neu kaufen.“ mit Geräte-Chips und Weg zum Kompatibilitäts-Check. */
export default function Nachruesten({ oeffne }: { oeffne: (a: DetailArt) => void }) {
  const [geraet, setGeraet] = useState<keyof typeof GERAETE>('pv');
  return (
    <section className="screen" id="kompatibel">
      <div className="wrap k-grid">
        <div className="k-vis"><img src={BILD.hausAnlage} alt="Haus mit PV-Anlage, Heimspeicher, Wallbox und E-Auto" /></div>
        <div className="k-txt">
          <h2 className="h2">Nachrüsten statt neu kaufen.</h2>
          <p className="lead">Kompatibel mit 90 % aller Assets. Die genaue Modellfreigabe prüft dein Installateur.</p>
          <div className="chips" role="group" aria-label="Geräte">
            {CHIPS.map(([k, text]) => (
              <button key={k} className="chip" type="button" aria-pressed={geraet === k} onClick={() => setGeraet(k)}>{text}</button>
            ))}
          </div>
          <p className="chip-out" aria-live="polite">{GERAETE[geraet]}</p>
          <div className="eh-knoepfe">
            <a className="btn" href="/kompatibilitaet/">Kompatibilität prüfen</a>
            <button className="link-more" type="button" onClick={() => oeffne('kompat')}>Kompatibilität im Detail <PfeilRechts /></button>
          </div>
          <p className="eh-klein">Tipp: Im Check kannst du auch ein Foto vom Typenschild deines Wechselrichters machen.</p>
        </div>
      </div>
    </section>
  );
}
