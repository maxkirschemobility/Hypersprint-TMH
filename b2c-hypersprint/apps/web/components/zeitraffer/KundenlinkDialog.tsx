'use client';

import { useState } from 'react';
import Dialog from '../ui/Dialog';
import { kundenLink } from '../../lib/kundenlink';
import { qrPfad } from '../../lib/qr';
import type { Einstellungen } from '../../lib/zeitraffer';
import './kundenlink.css';

/** Installateur-Ansicht: gibt die eingestellten Werte als Link und QR-Code für das Handy des Kunden mit. */
export default function KundenlinkDialog({ e }: { e: Einstellungen }) {
  const [offen, setOffen] = useState(false);
  const [link, setLink] = useState('');
  const [kopiert, setKopiert] = useState(false);
  const qr = link ? qrPfad(link) : null;

  const oeffnen = () => {
    setLink(kundenLink(window.location.origin, e));
    setKopiert(false);
    setOffen(true);
  };
  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setKopiert(true);
    } catch {
      setKopiert(false);
    }
  };

  return (
    <>
      <button type="button" className="btn kl-oeffnen" onClick={oeffnen}>Für den Kunden mitgeben</button>
      <Dialog offen={offen} onSchliessen={() => setOffen(false)} titel="Für den Kunden mitgeben" className="kl-dialog"
        aktionen={<>
          <button type="button" className="btn" onClick={kopieren}>{kopiert ? 'Kopiert' : 'Link kopieren'}</button>
          <button type="button" className="chip kl-chip" onClick={() => setOffen(false)}>Schließen</button>
        </>}>
          <p>Der Kunde scannt den Code mit dem Handy und sieht seinen Tag mit genau diesen Werten, dazu den Weg zum Angebot.</p>
          {qr ? (
            <svg className="kl-qr" viewBox={`0 0 ${qr.groesse} ${qr.groesse}`} role="img" aria-label="QR-Code zum Kunden-Link" shapeRendering="crispEdges">
              <rect width={qr.groesse} height={qr.groesse} fill="#fff" />
              <path d={qr.d} fill="#000022" />
            </svg>
          ) : null}
          <label className="kl-link">
            <span className="sr-only">Link für den Kunden</span>
            <input type="text" readOnly value={link} onFocus={(ev) => ev.target.select()} />
          </label>
          <p className="kl-kopiert" role="status">{kopiert ? 'Link ist in der Zwischenablage.' : ''}</p>
      </Dialog>
    </>
  );
}
