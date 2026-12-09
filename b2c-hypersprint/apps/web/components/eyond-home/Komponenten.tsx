'use client';

import { BILD } from './bilder';
import { TARIF_DETAIL, type DetailArt } from './Details';

const TEILE: { art: DetailArt; nr: string; titel: string; text: string; icon: string }[] = [
  { art: 'em', nr: '01', titel: 'eyond Energiemanager', icon: BILD.iconEm,
    text: 'Er sorgt dafür, dass dein Sonnenstrom dort ankommt, wo du ihn brauchst: im Haus, in der Wärmepumpe oder im Auto.' },
  { art: 'cl', nr: '02', titel: 'ChargeLine BiDi', icon: BILD.iconWallbox,
    text: 'Dein Auto lädt nicht nur, es gibt abends auch Strom zurück. So läuft dein Zuhause mit eigener Sonne weiter.' },
  { art: 'tarif', nr: '03', titel: 'eyond Stromtarif', icon: BILD.iconTarif, text: TARIF_DETAIL },
];

/** „eyond Home – drei Komponenten“: Karten öffnen die Detail-Overlays. */
export default function Komponenten({ oeffne }: { oeffne: (a: DetailArt) => void }) {
  return (
    <section className="screen sys" id="system">
      <div className="wrap">
        <h2 className="sys-kick">eyond Home – drei Komponenten</h2>
        <div className="parts" id="parts">
          {TEILE.map((t, i) => (
            <article key={t.art} className={`part${i === 0 ? ' active' : ''}`}>
              <img className="part-icon" src={t.icon} alt="" />
              <button className="part-hit" type="button" aria-label={`${t.titel} öffnen`} onClick={() => oeffne(t.art)} />
              <div className="pc"><span className="num">{t.nr}</span><h3>{t.titel}</h3>
                <div className="more"><p>{t.text}</p></div>
                <button className="part-cue" type="button" onClick={() => oeffne(t.art)}>Mehr erfahren </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
