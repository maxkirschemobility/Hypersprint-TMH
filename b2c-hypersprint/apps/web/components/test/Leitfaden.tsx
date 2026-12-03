import { STRECKEN, type Gruppe } from '../../content/test';
import { gesamtdauer } from '../../lib/test';

export default function Leitfaden({ gruppe }: { gruppe: Gruppe }) {
  const strecke = STRECKEN[gruppe];
  return (
    <>
      <h1>Leitfaden {strecke.titel}</h1>
      <p className="th-lead">{strecke.einstieg}</p>
      <p className="notice">
        Geplant: {gesamtdauer(gruppe)} Minuten. Notizen schreibst du über den Feedback-Modus, mit dem Kürzel der
        Testperson am Anfang ({gruppe === 'endkunde' ? 'E1 bis E5' : 'I1 bis I5'}).
      </p>
      <ol className="th-stationen">
        {strecke.stationen.map((s) => (
          <li className="card th-station" key={s.id}>
            <div className="th-station__kopf">
              <h2>{s.titel}</h2>
              <span className="tag">{s.dauerMin} Min.</span>
            </div>
            <p>{s.aufgabe}</p>
            <ul className="th-fragen">
              {s.fragen.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a className="btn" href={s.link} target="_blank" rel="noreferrer">
              Seite öffnen
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
