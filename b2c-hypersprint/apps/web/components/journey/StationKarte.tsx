import type { Station } from '../../lib/journey';

/** Eine Station der Journey; ausgegraute Stationen nennen ihren Grund statt eines Links. */
export default function StationKarte({ station, nr }: { station: Station; nr: number }) {
  const { rolle, titel, text, hinweis, link, aktiv, grund } = station;
  return (
    <li className={`jr-station${aktiv ? '' : ' jr-station--aus'}`} data-station={station.id} aria-disabled={!aktiv || undefined}>
      <div className="jr-punkt" aria-hidden="true">{nr}</div>
      <article className="jr-karte">
        <p className={`jr-rolle jr-rolle--${rolle === 'Support' ? 'support' : rolle === 'Installateur' ? 'installateur' : 'kunde'}`}>{rolle}</p>
        <h3>{titel}</h3>
        <p className="jr-text">{text}</p>
        {hinweis ? <p className="jr-hinweis">{hinweis}</p> : null}
        {aktiv ? (
          link ? <a className="jr-link" href={link.href}>{link.label} →</a> : null
        ) : (
          <p className="jr-grund">{grund}</p>
        )}
      </article>
    </li>
  );
}
