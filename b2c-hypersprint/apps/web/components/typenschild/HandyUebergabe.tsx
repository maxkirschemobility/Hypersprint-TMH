'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Dialog from '../ui/Dialog';
import { qrPfad } from '../../lib/qr';
import type { Erkannt } from '../../lib/typenschild';
import { beobachte, neuerCode, uebergabeLink } from '../../lib/uebergabe';

const TITEL = 'Mit dem Handy fotografieren';

/**
 * Desktop: Dialog mit QR-Code fürs Handy; wartet, bis dort ein Typenschild erkannt wurde.
 * Geöffnet wird er vom Knopf „Typenschild fotografieren“ (`offen`); `zusatz` steht unter dem QR-Code (z. B. Bild hochladen).
 */
export default function HandyUebergabe({ offen, onSchliessen, onErkannt, zusatz }: {
  offen: boolean; onSchliessen: () => void; onErkannt: (e: Erkannt) => void; zusatz?: ReactNode;
}) {
  const [sitzung, setSitzung] = useState<{ code: string; link: string } | null>(null);
  const [abgelaufen, setAbgelaufen] = useState(false);
  const rueckruf = useRef({ onErkannt, onSchliessen });
  rueckruf.current = { onErkannt, onSchliessen };

  const neu = () => {
    const code = neuerCode();
    setAbgelaufen(false);
    setSitzung({ code, link: uebergabeLink(code, window.location.origin) });
  };
  useEffect(() => {
    if (offen) neu();
    else setSitzung(null);
  }, [offen]);

  const code = sitzung?.code;
  useEffect(() => {
    if (!code) return;
    return beobachte(code, {
      onErgebnis: (e) => { rueckruf.current.onSchliessen(); rueckruf.current.onErkannt(e); },
      onAbgelaufen: () => setAbgelaufen(true),
    });
  }, [code]);

  const qr = sitzung && !abgelaufen ? qrPfad(sitzung.link) : null;
  return (
    <Dialog offen={offen} onSchliessen={onSchliessen} titel={TITEL} className="ts-dialog"
      aktionen={<>
        {abgelaufen ? <button type="button" className="btn" onClick={neu}>Neuen QR-Code erzeugen</button> : null}
        <button type="button" className="chip ts-dialog__zu" onClick={onSchliessen}>Schließen</button>
      </>}>
      {sitzung && qr ? (
        <>
          <ol className="ts-dialog__schritte">
            <li>Scann den QR-Code mit der Kamera deines Handys.</li>
            <li>Mach dort ein Foto vom Typenschild deines Geräts.</li>
            <li>Das Ergebnis erscheint hier automatisch.</li>
          </ol>
          <svg className="ts-dialog__qr" viewBox={`0 0 ${qr.groesse} ${qr.groesse}`} role="img" aria-label="QR-Code zur Foto-Seite für dein Handy" shapeRendering="crispEdges">
            <rect width={qr.groesse} height={qr.groesse} fill="#fff" />
            <path d={qr.d} fill="#000022" />
          </svg>
          <p className="ts-dialog__link">Oder öffne am Handy: <span>{sitzung.link}</span></p>
          <p className="ts-dialog__wartet" role="status"><span className="ts__spinner" aria-hidden="true" /> Wartet auf dein Foto …</p>
        </>
      ) : null}
      {abgelaufen ? <p role="status">QR-Code abgelaufen – neu erzeugen.</p> : null}
      {offen ? zusatz : null}
    </Dialog>
  );
}
