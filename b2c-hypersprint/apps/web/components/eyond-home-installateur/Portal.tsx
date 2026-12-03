import { PORTAL } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** „Alles für deine Projekte an einem Ort“ als Kartenraster im Stil von „Alles für deinen Start.“ */
export default function Portal() {
  return (
    <section className="screen" id="portal" aria-labelledby="ins-portal-titel">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="ins-kick">{PORTAL.kicker}</p>
            <h2 className="h2" id="ins-portal-titel">
              {PORTAL.titel}
            </h2>
            <p className="lead ins-lead">{PORTAL.text}</p>
          </div>
        </div>
        <div className="ins-karten">
          {PORTAL.karten.map((k) => (
            <article className={`slide asset${'breit' in k && k.breit ? ' ins-karte--breit' : ''}`} key={k.titel}>
              <span className="a-ic">
                <Icon name={k.icon} />
              </span>
              <h3>{k.titel}</h3>
              <p>{k.text}</p>
              {'ablauf' in k && k.ablauf && (
                <details className="ins-ablauf">
                  <summary>{k.ablauf.titel}</summary>
                  <ol>{k.ablauf.schritte.map((s) => <li key={s}>{s}</li>)}</ol>
                </details>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
