'use client';

import { useEffect, useState } from 'react';
import { START_EINTRAEGE, fuerKanal, ladeWissen, type Wissenseintrag } from '../../lib/wissensbasis';
import { Seitenkopf } from './Seitenkopf';

/** Datum des zuletzt geänderten Eintrags, fest in deutscher Zeit (gleich auf Server und Client). */
function stand(eintraege: readonly Wissenseintrag[]): string | null {
  if (eintraege.length === 0) return null;
  const neuestes = eintraege.reduce((a, e) => (Date.parse(e.geaendert_am) > Date.parse(a) ? e.geaendert_am : a), eintraege[0].geaendert_am);
  return new Date(neuestes).toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'numeric', year: 'numeric' });
}

/**
 * Einwand-Karte: Antworten für den Kundentermin, je Einwand aufklappbar.
 * Inhalte kommen aus der gemeinsamen Wissensbasis (Kanal „einwand“, nur freigegeben). Sofort der Startbestand, danach die API.
 */
export function Einwaende() {
  const [eintraege, setEintraege] = useState<readonly Wissenseintrag[]>(() => fuerKanal(START_EINTRAEGE, 'einwand'));

  useEffect(() => {
    const abbruch = new AbortController();
    ladeWissen(abbruch.signal).then(({ eintraege: alle }) => {
      if (!abbruch.signal.aborted) setEintraege(fuerKanal(alle, 'einwand'));
    });
    return () => abbruch.abort();
  }, []);

  const datum = stand(eintraege);
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="einwaende" titel="Kommunikationshilfe">
        Das sagst du, wenn der Kunde fragt. Kurz genug für den Küchentisch.
        <br />{`Aus der eyond Wissensbasis, gepflegt vom Support${datum ? `. Stand: ${datum}` : ''}.`}
      </Seitenkopf>
      <ul className="pa-einwaende pa-mittel">
        {eintraege.map((e) => (
          <li key={e.id}>
            <details>
              <summary>{e.frage}</summary>
              <p>{e.hinweis_installateur}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
