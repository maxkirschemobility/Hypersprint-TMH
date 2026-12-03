import { KOMPATIBILITAET } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/**
 * „Kompatibilität mit deinem Kunden prüfen.“ (Original `#i-kompat`) ohne Beispielkarte.
 * Der Live-Check steht bewusst nicht auf der öffentlichen Seite, sondern im Partnerbereich hinter der Anmeldung.
 */
export default function Kompatibilitaet() {
  const k = KOMPATIBILITAET;
  return (
    <section className="screen" id="i-kompat" aria-labelledby="ins-kompat-titel">
      <div className="wrap ins-kompat ins-kompat--solo">
        <div className="k-txt">
          <h2 className="h2" id="ins-kompat-titel">{k.titel}</h2>
          <p className="lead">{k.text}</p>
          <ul className="i-ticks">
            {k.punkte.map((p) => (
              <li key={p}><Icon name="haken" size={18} />{p}</li>
            ))}
          </ul>
          <p className="ins-kompat__hinweis">{k.partner.hinweis}</p>
          <div className="ins-kompat__aktionen">
            <a className="btn" href={k.partner.href}>{k.partner.text}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
