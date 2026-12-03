'use client';

import { useState } from 'react';
import { dateienHinzufuegen, GRENZEN, groesseText, type DateiInfo } from '../../lib/supportkontakt';

/** Bilder/Dateien zur Anfrage. Im Prototyp merkt sich die Seite nur Name und Größe, der Inhalt wird nicht übertragen. */
export default function SupportDateien({ dateien, aendere }: { dateien: readonly DateiInfo[]; aendere: (d: DateiInfo[]) => void }) {
  const [meldung, setMeldung] = useState<string | null>(null);
  const voll = dateien.length >= GRENZEN.dateien;

  return (
    <div className="sk-zeile">
      <label className="sk-label" htmlFor="sk-dateien">Bilder oder Dateien (optional)</label>
      <input id="sk-dateien" className="sk-datei-wahl" type="file" multiple accept="image/*,.pdf" disabled={voll} aria-describedby="sk-dateien-info"
        onChange={(e) => {
          const r = dateienHinzufuegen(dateien, Array.from(e.target.files ?? []));
          aendere(r.dateien);
          setMeldung(r.meldung);
          e.target.value = '';
        }} />
      <p id="sk-dateien-info" className="sk-hinweis">
        {`Höchstens ${GRENZEN.dateien} Dateien, je bis 5 MB (Bilder oder PDF). Im Prototyp werden Dateien noch nicht hochgeladen. Es gehen nur Name und Größe mit.`}
      </p>
      {meldung ? <p className="sk-fehler" role="alert">{meldung}</p> : null}
      {dateien.length ? (
        <ul className="sk-dateien" aria-label="Ausgewählte Dateien">
          {dateien.map((d, i) => (
            <li key={`${d.name}-${i}`}>
              <span className="sk-dateiname">{d.name}</span>
              <small>{groesseText(d.groesse)}</small>
              <button type="button" className="sk-entfernen" aria-label={`${d.name} entfernen`}
                onClick={() => { aendere(dateien.filter((_, j) => j !== i)); setMeldung(null); }}>Entfernen</button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
