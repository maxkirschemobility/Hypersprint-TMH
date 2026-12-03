import { HERO, PARTNER_WERDEN_HREF, PORTAL_HREF } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** Einstieg wie die Installateur-Ansicht des Offering Studio: Vollbild-Foto, Titel links, weiße Karte mit CTA rechts. */
export default function Hero() {
  return (
    <section className="hero" aria-label="Einstieg für Installateure">
      <img src={HERO.bild} alt={HERO.bildAlt} />
      <div className="wrap">
        <div className="hero-text">
          <h1>{HERO.titel}</h1>
          <p className="lead">{HERO.text}</p>
        </div>
        <div className="teaser i-card">
          <h2>{HERO.karteTitel}</h2>
          <p>{HERO.karteText}</p>
          <a className="btn" href={PARTNER_WERDEN_HREF}>
            {HERO.cta}
          </a>
          <a className="link-more" href={PORTAL_HREF}>
            {HERO.portal} <Icon name="pfeil" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
