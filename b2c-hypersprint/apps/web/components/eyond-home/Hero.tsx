'use client';

import { useEffect, useState } from 'react';
import { HERO_STANDARD, heroAusUrl, type HeroText } from '../../lib/eyond-home';
import { BILD } from './bilder';
import Teaser from './Teaser';

/** Einstieg: Segment-Hero aus ?segment=…&sm=… (clientseitig, statischer Export), daneben der Ersparnis-Teaser. */
export default function Hero() {
  const [hero, setHero] = useState<HeroText>(HERO_STANDARD);
  useEffect(() => { setHero(heroAusUrl(window.location.search)); }, []);

  return (
    <section className="hero" aria-label="Einstieg">
      <img src={BILD.hero} alt="Haus mit PV-Anlage und E-Auto in der Einfahrt, von oben" />
      <div className="wrap">
        <div className="hero-text">
          <h1>{hero.titel}</h1>
          <p className="lead">{hero.unterzeile}</p>
          {hero.hinweis ? <p className="lead eh-hinweis">{hero.hinweis}</p> : null}        </div>
        <Teaser />
      </div>
    </section>
  );
}
