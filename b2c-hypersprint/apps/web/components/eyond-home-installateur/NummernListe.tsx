import type { Schritt } from '../../content/eyond-home-installateur';

/** Nummerierte Liste (01, 02, …) im Stil der i-list des Offering Studio. */
export default function NummernListe({ eintraege }: { eintraege: readonly Schritt[] }) {
  return (
    <ol className="i-list">
      {eintraege.map((e, i) => (
        <li key={e.titel}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <span>
            <strong>{e.titel}</strong>
            <span className="t">{e.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
