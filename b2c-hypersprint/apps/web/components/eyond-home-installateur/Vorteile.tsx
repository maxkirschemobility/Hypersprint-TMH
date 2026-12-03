import { VORTEILE } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** „Was du von der Partnerschaft hast“ als dunkle USP-Karten direkt unter dem Hero. */
export default function Vorteile() {
  return (
    <section className="usps ins-vorteile" id="vorteile" aria-labelledby="ins-vorteile-titel">
      <div className="wrap">
        <p className="ins-kick">{VORTEILE.kicker}</p>
        <h2 className="h2" id="ins-vorteile-titel">
          {VORTEILE.titel}
        </h2>
        <div className="usp-grid ins-usp-grid">
          {VORTEILE.karten.map((k) => (
            <article className="usp" key={k.titel}>
              <Icon name={k.icon} />
              <h3>{k.titel}</h3>
              <p>{k.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
