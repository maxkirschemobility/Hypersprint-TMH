import { PARTNER_WERDEN_HREF, SCHRITTE } from '../../content/eyond-home-installateur';
import NummernListe from './NummernListe';

/** „In vier Schritten zum ersten Bidi-Projekt“ als nummerierte Liste neben dem Titel. */
export default function Schritte() {
  return (
    <section className="screen ins-grau" id="schritte" aria-labelledby="ins-schritte-titel">
      <div className="wrap k-grid">
        <div>
          <p className="ins-kick">{SCHRITTE.kicker}</p>
          <h2 className="h2" id="ins-schritte-titel">
            {SCHRITTE.titel}
          </h2>
        </div>
        <div>
          <NummernListe eintraege={SCHRITTE.schritte} />
          <a className="btn" href={PARTNER_WERDEN_HREF}>
            Jetzt Partner werden
          </a>
        </div>
      </div>
    </section>
  );
}
