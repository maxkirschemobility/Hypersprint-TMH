'use client';

import { useEffect, useState } from 'react';
import '../offering/offering.css';
import './handy-foto.css';
import { erkanntName, type Erkannt } from '../../lib/typenschild';
import { ablegen, codeGueltig } from '../../lib/uebergabe';
import TypenschildFoto from './TypenschildFoto';

type Zustand =
  | { art: 'bereit' }
  | { art: 'sendet'; erkannt: Erkannt }
  | { art: 'fertig'; erkannt: Erkannt }
  | { art: 'fehler'; erkannt: Erkannt; text: string };

/** Inhalt der Handy-Seite: Foto machen, Ergebnis an den Computer übergeben. `code` kommt aus dem QR-Code. */
export function HandyFotoInhalt({ code }: { code: string | null }) {
  const [zustand, setZustand] = useState<Zustand>({ art: 'bereit' });

  if (!codeGueltig(code)) {
    return (
      <>
        <h1>Dieser Link passt leider nicht.</h1>
        <p className="lead">Klick an deinem Computer auf „Typenschild fotografieren“ und scann den QR-Code dort noch einmal mit der Kamera deines Handys.</p>
        <a className="btn" href="/eyond-home/">Zu eyond Home</a>
      </>
    );
  }

  const uebergeben = async (erkannt: Erkannt) => {
    setZustand({ art: 'sendet', erkannt });
    try {
      await ablegen(code, erkannt);
      setZustand({ art: 'fertig', erkannt });
    } catch (err) {
      setZustand({ art: 'fehler', erkannt, text: err instanceof Error ? err.message : 'Das hat gerade nicht geklappt.' });
    }
  };

  if (zustand.art === 'bereit') {
    return (
      <>
        <h1>Typenschild fotografieren</h1>
        <p className="lead">Mach ein Foto vom Typenschild deines Geräts. Das Ergebnis erscheint danach automatisch an deinem Computer.</p>
        <TypenschildFoto nurFoto onErkannt={(e) => void uebergeben(e)} />
        <p className="tf-klein">Geh nah ran und achte auf gutes Licht. Dein Foto wird nur zum Ablesen verwendet und nicht gespeichert.</p>
      </>
    );
  }
  if (zustand.art === 'sendet') {
    return <p className="lead" role="status">Erkannt: {erkanntName(zustand.erkannt)}. Wird an deinen Computer geschickt …</p>;
  }
  if (zustand.art === 'fehler') {
    return (
      <div role="status" className="tf-status">
        <h1>Das hat nicht geklappt.</h1>
        <p className="lead">Erkannt: {erkanntName(zustand.erkannt)}. {zustand.text}</p>
        <button type="button" className="btn" onClick={() => void uebergeben(zustand.erkannt)}>Nochmal senden</button>
      </div>
    );
  }
  return (
    <div role="status" className="tf-status">
      <span className="tf-haken" aria-hidden="true">✓</span>
      <h1>Geschafft.</h1>
      <p className="lead">Erkannt: {erkanntName(zustand.erkannt)}. Du kannst zurück an deinen Computer – dort geht es automatisch weiter.</p>
    </div>
  );
}

/** /typenschild-foto/?code=…: Ziel des QR-Codes aus „Mit dem Handy fotografieren“. */
export default function HandyFoto() {
  // undefined = URL noch nicht gelesen (statischer Export: erst im Browser bekannt)
  const [code, setCode] = useState<string | null | undefined>(undefined);
  useEffect(() => setCode(new URLSearchParams(window.location.search).get('code')), []);

  return (
    <div className="of tf">
      <main className="tf-karte">
        <span className="eyebrow">eyond Home</span>
        {code === undefined ? null : <HandyFotoInhalt code={code} />}
      </main>
    </div>
  );
}
