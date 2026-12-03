import { ABSCHLUSS, PARTNER_WERDEN_HREF } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** Abschluss-CTA im Stil von „Werde eyond Partner.“ – ohne Formular, weil die alte Seite auf die Anmeldung im Installateur-Portal verlinkt. */
export default function Abschluss() {
  return (
    <section className="screen inst" id="partner-werden" aria-labelledby="ins-abschluss-titel">
      <div className="wrap inst-grid">
        <div>
          <h2 className="h2" id="ins-abschluss-titel">
            {ABSCHLUSS.titel}
          </h2>
          <p className="lead">{ABSCHLUSS.text}</p>
          <ul className="i-ticks">
            {ABSCHLUSS.punkte.map((p) => (
              <li key={p}>
                <Icon name="haken" size={20} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="ins-abschluss-cta">
          <a className="btn btn-light" href={PARTNER_WERDEN_HREF}>
            {ABSCHLUSS.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
