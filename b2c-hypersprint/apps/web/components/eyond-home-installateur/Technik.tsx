import { TECHNIK } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** „Zwei Apps. Ein System.“: eyond Installer App und eyond home App, beide auf Basis von Solar Manager. */
export default function Technik() {
  const { installer, kunde } = TECHNIK;
  return (
    <section className="screen" id="i-technik">
      <div className="wrap">
        <div className="ins-apps__kopf">
          <h2 className="h2">{TECHNIK.titel}</h2>
          <p className="lead">{TECHNIK.text}</p>
        </div>
        <div className="ins-apps">
          <article className="ins-app">
            <div className="ins-app__text">
              <p className="ins-app__label"><span>{installer.label}</span>{installer.app}</p>
              <h3>{installer.titel}</h3>
              <ul className="ins-app__punkte">
                {installer.punkte.map((p) => <li key={p.stichwort}><b>{p.stichwort}:</b> {p.text}</li>)}
              </ul>
            </div>
            {/* Platzhalter, bis ein Screenshot der Installer App vorliegt */}
            <div className="ins-handy" role="img" aria-label="Beispielansicht der eyond Installer App: Kundenliste mit Status">
              <div className="ins-handy__kopf" aria-hidden="true"><b>Meine Kunden</b><small>4 Anlagen</small></div>
              <ul aria-hidden="true">
                {installer.mockup.map((m) => (
                  <li key={m.kunde}><span><b>{m.kunde}</b><small>{m.ort}</small></span><i className={`ins-status ins-status--${m.status}`}>{m.text}</i></li>
                ))}
              </ul>
            </div>
          </article>
          <article className="ins-app">
            <div className="ins-app__text">
              <p className="ins-app__label"><span>{kunde.label}</span>{kunde.app}</p>
              <h3>{kunde.titel}</h3>
              <p>{kunde.text}</p>
            </div>
            <div className="ins-app__bild"><img src={kunde.bild} alt={kunde.bildAlt} /></div>
          </article>
        </div>
        <a className="link-more" href={TECHNIK.link.href}>
          {TECHNIK.link.text} <Icon name="pfeil" size={18} />
        </a>
      </div>
    </section>
  );
}
