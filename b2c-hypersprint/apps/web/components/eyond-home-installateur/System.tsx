import { SYSTEM } from '../../content/eyond-home-installateur';

/** „Stromspeicher fürs Haus“: die drei Komponenten mit den Bildern aus dem Offering Studio. */
export default function System() {
  return (
    <section className="screen" id="system" aria-labelledby="ins-system-titel">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="ins-kick">{SYSTEM.kicker}</p>
            <h2 className="h2" id="ins-system-titel">{SYSTEM.titel}</h2>
            <p className="lead ins-lead">{SYSTEM.text}</p>
          </div>
        </div>
        <div className="ins-karten ins-system">
          {SYSTEM.karten.map((k) => (
            <article className="slide asset ins-system__karte" key={k.titel}>
              <img className="ins-system__bild" src={k.bild} alt={`Produktbild ${k.titel}`} />
              <h3>{k.titel}</h3>
              <p>{k.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
