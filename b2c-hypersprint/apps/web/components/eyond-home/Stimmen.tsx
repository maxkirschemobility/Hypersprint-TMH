'use client';

import { useRef } from 'react';
import { BILD } from './bilder';
import { Chevron } from './Icons';

const BEISPIELE = [
  { tag: 'Beispielstimme: Kund:in', zitat: '[Zitat zum Thema: Mein Auto versorgt abends das Haus]', name: '[Vorname N.]', info: '[Ort] · eyond Home seit [Monat]' },
  { tag: 'Beispielstimme: Kund:in', zitat: '[Zitat zum Thema: Kostenlose kWh und die Stromrechnung]', name: '[Vorname N.]', info: '[Ort] · eyond Home seit [Monat]' },
  { tag: 'Beispielstimme: Installateur', zitat: '[Zitat eines Installateurs zur Zusammenarbeit mit eyond]', name: '[Name, Betrieb]', info: '[Ort] · eyond Partnerbetrieb' },
];

const PRESSE = [
  { logo: BILD.presseAms, alt: 'auto motor und sport', zitat: '„Flexibel laden und bis zu 1.000 Euro sparen“',
    href: 'https://www.auto-motor-und-sport.de/tech-zukunft/mobilitaetsservices/eyond-the-mobility-house-ladetarif-elektroauto/' },
  { logo: BILD.pressePv, alt: 'pv magazine', zitat: '„Mit der neuen App von The Mobility House können Elektroautofahrer am Energiemarkt Geld verdienen“',
    href: 'https://www.pv-magazine.de/2023/10/18/mit-neuer-app-von-the-mobility-house-koennen-elektroautofahrer-am-energiemarkt-geld-verdienen/' },
  { logo: BILD.presseElectrive, alt: 'electrive', zitat: '„The Mobility House macht Ladeflexibilität für E-Auto-Fahrer zu Geld“',
    href: 'https://www.electrive.net/2023/10/18/the-mobility-house-macht-ladeflexibilitaet-fuer-e-auto-fahrer-zu-geld/' },
];

/** „Das sagen andere.“: Beispielstimmen (gekennzeichnet) und Presse als Karussell. */
export default function Stimmen() {
  const spur = useRef<HTMLDivElement>(null);
  const blaettern = (richtung: number) => {
    const s = spur.current;
    const karte = s?.querySelector<HTMLElement>('.slide');
    if (s && karte) s.scrollBy({ left: richtung * (karte.offsetWidth + 20), behavior: 'smooth' });
  };

  return (
    <section className="screen" id="stimmen">
      <div className="wrap">
        <div className="sec-head">
          <div><h2 className="h2">Das sagen andere.</h2></div>
          <div className="car-nav">
            <button className="car-btn" type="button" aria-label="Zurück" onClick={() => blaettern(-1)}><Chevron richtung="links" /></button>
            <button className="car-btn" type="button" aria-label="Weiter" onClick={() => blaettern(1)}><Chevron richtung="rechts" /></button>
          </div>
        </div>
        <div className="track" ref={spur}>
          {BEISPIELE.map((b) => (
            <figure key={b.zitat} className="slide ph">
              <span className="ph-tag">{b.tag}</span>
              <blockquote>{b.zitat}</blockquote>
              <figcaption className="who"><span className="av" /><span><strong>{b.name}</strong>{b.info}</span></figcaption>
            </figure>
          ))}
          {PRESSE.map((p) => (
            <figure key={p.href} className="slide press">
              <span className="plogo"><img src={p.logo} alt={p.alt} /></span>
              <blockquote>{p.zitat}</blockquote>
              <a className="link-more" href={p.href} target="_blank" rel="noreferrer">Artikel lesen</a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
