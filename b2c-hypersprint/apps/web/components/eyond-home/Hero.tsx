'use client';

import { useEffect, useState } from 'react';
import { HERO_STANDARD, heroAusUrl, type HeroText } from '../../lib/eyond-home';
import { BILD } from './bilder';
import HomeCheckLink from './HomeCheckLink';

/** Einstieg: Hero (Smart-Meter-Hinweis aus ?segment=…&sm=ohne, clientseitig, statischer Export) mit CTA zum Home-Check. */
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
          {hero.hinweis ? <p className="lead eh-hinweis">{hero.hinweis}</p> : null}
          <div className="eh-hero-cta">
            <HomeCheckLink />
            <span>Home-Check in wenigen Schritten: deine Ersparnis und die passenden Komponenten.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
