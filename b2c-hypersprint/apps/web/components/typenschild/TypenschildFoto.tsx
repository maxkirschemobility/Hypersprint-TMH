'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { verkleinern } from '../../lib/bild';
import { FEHLER_ALLGEMEIN, leseTypenschild, type Erkannt } from '../../lib/typenschild';
import { amComputer } from '../../lib/uebergabe';
import HandyUebergabe from './HandyUebergabe';
import './typenschild.css';

export const DEMO_BILD = '/demo/typenschild-demo.png';

type Zustand = { art: 'bereit' } | { art: 'laedt' } | { art: 'fehler'; text: string };

/**
 * Typenschild erfassen mit EINEM Knopf „Typenschild fotografieren“ (daneben nur „Beispielfoto verwenden“); danach KI-Erkennung über die API.
 * Handy/Tablet: Dateiauswahl ohne `capture`, das Gerät bietet selbst Kamera oder Galerie an.
 * Computer: Dialog mit QR-Code fürs Handy, darin auch „Bild von diesem Computer hochladen“.
 * `nurFoto` (Handy-Seite der Übergabe): immer direkt die Dateiauswahl, kein QR-Code, kein Beispielfoto.
 */
export default function TypenschildFoto({ onErkannt, hinweis, nurFoto = false }: { onErkannt: (e: Erkannt) => void; hinweis?: string; nurFoto?: boolean }) {
  const [zustand, setZustand] = useState<Zustand>({ art: 'bereit' });
  const [letztes, setLetztes] = useState<Blob | string | null>(null);
  const [qrOffen, setQrOffen] = useState(false);
  const datei = useRef<HTMLInputElement>(null);

  const senden = async (quelle: Blob | string) => {
    setLetztes(quelle);
    setZustand({ art: 'laedt' });
    try {
      const e = await leseTypenschild(await verkleinern(quelle));
      if (!e.hersteller && !e.modell) {
        setZustand({ art: 'fehler', text: 'Auf dem Foto konnten wir kein Typenschild lesen. Geh etwas näher ran und achte auf gutes Licht.' });
        return;
      }
      setZustand({ art: 'bereit' });
      onErkannt(e);
    } catch (err) {
      setZustand({ art: 'fehler', text: err instanceof Error && err.message ? err.message : FEHLER_ALLGEMEIN });
    }
  };
  const ausDatei = (ev: ChangeEvent<HTMLInputElement>) => {
    const f = ev.target.files?.[0];
    ev.target.value = '';
    setQrOffen(false);
    if (f) void senden(f);
  };
  const fotografieren = () => {
    if (!nurFoto && amComputer()) setQrOffen(true);
    else datei.current?.click();
  };
  const vomHandy = (e: Erkannt) => {
    setZustand({ art: 'bereit' });
    onErkannt(e);
  };

  const laedt = zustand.art === 'laedt';
  return (
    <div className="ts" aria-busy={laedt}>
      <div className="ts__aktionen">
        <button type="button" className="btn ts__knopf" disabled={laedt} onClick={fotografieren}>
          <svg aria-hidden="true" className="ts__icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" />
          </svg>
          Typenschild fotografieren
        </button>
        <input ref={datei} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true" disabled={laedt} onChange={ausDatei} />
        {nurFoto ? null : (
          <>
            <button type="button" className="ts__demo" disabled={laedt} onClick={() => void senden(DEMO_BILD)}>Beispielfoto verwenden</button>
            <HandyUebergabe offen={qrOffen} onSchliessen={() => setQrOffen(false)} onErkannt={vomHandy}
              zusatz={(
                <label className="ts__demo ts-dialog__hochladen">
                  Oder ein Bild von diesem Computer hochladen
                  <input type="file" accept="image/*" className="sr-only" onChange={ausDatei} />
                </label>
              )} />
          </>
        )}
      </div>
      {hinweis ? <p className="ts__hinweis">{hinweis}</p> : null}
      <div role="status" aria-live="polite">
        {laedt ? <p className="notice ts__laedt"><span className="ts__spinner" aria-hidden="true" /> Energy Manager liest das Typenschild …</p> : null}
        {zustand.art === 'fehler' ? (
          <div className="compat-result compat-result--nicht-gelistet ts__fehler">
            <p>{zustand.text}</p>
            {letztes ? <button type="button" className="chip" onClick={() => void senden(letztes)}>Nochmal versuchen</button> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
