'use client';

import { useState } from 'react';
import Dialog from '../ui/Dialog';
import { HINWEIS_NEU_LADEN, browserZuruecksetzen, ergebnisText, testdatenZuruecksetzen } from '../../lib/testdaten';
import './testdaten.css';

type Stand = { art: 'leer' } | { art: 'laeuft' } | { art: 'ok'; text: string } | { art: 'fehler'; meldung: string };

/** Knopf für die Moderation: vor jedem Interview Testdaten in API und Browser zurücksetzen (mit Rückfrage). */
export default function TestdatenZuruecksetzen() {
  const [offen, setOffen] = useState(false);
  const [stand, setStand] = useState<Stand>({ art: 'leer' });

  const zuruecksetzen = async () => {
    setOffen(false);
    setStand({ art: 'laeuft' });
    browserZuruecksetzen();
    const r = await testdatenZuruecksetzen();
    setStand(r.art === 'ok' ? { art: 'ok', text: ergebnisText(r.geloescht) } : r);
  };

  return (
    <div className="td">
      <button type="button" className="btn td__knopf" disabled={stand.art === 'laeuft'} onClick={() => setOffen(true)}>
        Daten für neues Interview zurücksetzen
      </button>
      {stand.art === 'laeuft' ? <p className="notice" role="status">Setze zurück …</p> : null}
      {stand.art === 'ok' ? (
        <div className="td__ergebnis" role="status">
          <p><strong>{stand.text}</strong></p>
          <p>{HINWEIS_NEU_LADEN}</p>
        </div>
      ) : null}
      {stand.art === 'fehler' ? (
        <div className="td__fehler" role="alert">
          <p>{stand.meldung}</p>
          <p>{HINWEIS_NEU_LADEN}</p>
        </div>
      ) : null}
      <Dialog offen={offen} onSchliessen={() => setOffen(false)} titel="Daten für neues Interview zurücksetzen?"
        aktionen={<>
          <button type="button" className="btn" onClick={zuruecksetzen}>Ja, zurücksetzen</button>
          <button type="button" className="chip" onClick={() => setOffen(false)}>Abbrechen</button>
        </>}>
        <p>
          Gelöscht werden alle Leads, vorgemerkten Angebote, Support-Anfragen und offenen Typenschild-Übergaben aus den
          Interviews sowie der Browser-Speicher dieses Geräts. Feedback, Notizen, Wissensbasis und Wissenslücken bleiben.
        </p>
        <p>Das lässt sich nicht rückgängig machen.</p>
      </Dialog>
    </div>
  );
}
