'use client';

import { useEffect, useState } from 'react';
import {
  ABSENDER_LABEL, datumKurz, label, lueckenLaden, THEMA_LABEL, VORSCHLAG_EVENT, type Luecke,
} from '../../lib/supportagent';
import Badge from '../ui/Badge';
import './offene-themen.css';

export type ThemenZustand = { art: 'laedt' } | { art: 'ok'; luecken: Luecke[] } | { art: 'fehler' };
const INTERVALL_MS = 30_000;

/** Offene Themen aus Anfragen: lädt die gesammelten Wissenslücken, alle 30 s und nach jedem neuen Vorschlag im Tab. */
export default function OffeneThemen() {
  const [zustand, setZustand] = useState<ThemenZustand>({ art: 'laedt' });

  useEffect(() => {
    let aktiv = true;
    const laden = async () => {
      const r = await lueckenLaden();
      if (aktiv) setZustand(r);
    };
    void laden();
    const timer = window.setInterval(() => void laden(), INTERVALL_MS);
    const beiVorschlag = () => void laden();
    window.addEventListener(VORSCHLAG_EVENT, beiVorschlag);
    return () => {
      aktiv = false;
      window.clearInterval(timer);
      window.removeEventListener(VORSCHLAG_EVENT, beiVorschlag);
    };
  }, []);

  return <OffeneThemenAnzeige zustand={zustand} />;
}

/** Reine Darstellung (testbar ohne Netz). */
export function OffeneThemenAnzeige({ zustand }: { zustand: ThemenZustand }) {
  return (
    <div className="ot">
      <p className="ot-intro">Daraus entstehen neue Einträge in der Wissensbasis – und das wöchentliche Briefing an Product und Operations.</p>
      {zustand.art === 'laedt' ? <p className="ot-hinweis" role="status">Offene Themen werden geladen …</p> : null}
      {zustand.art === 'fehler' ? (
        <p className="ot-hinweis" role="status">Die offenen Themen sind gerade nicht erreichbar. Wir versuchen es gleich noch einmal.</p>
      ) : null}
      {zustand.art === 'ok' && !zustand.luecken.length ? (
        <p className="ot-leer">Noch keine offenen Themen – jede Anfrage ohne passendes Wissen landet hier.</p>
      ) : null}
      {zustand.art === 'ok' && zustand.luecken.length ? (
        <ul className="ot-liste" aria-label="Offene Themen aus Anfragen">
          {zustand.luecken.map((l) => <ThemaZeile key={l.id} luecke={l} />)}
        </ul>
      ) : null}
    </div>
  );
}

function ThemaZeile({ luecke }: { luecke: Luecke }) {
  const thema = label(THEMA_LABEL, luecke.thema);
  const absender = label(ABSENDER_LABEL, luecke.absender);
  const datum = datumKurz(luecke.zuletzt);
  return (
    <li className="ot-zeile">
      <span className="ot-anzahl" aria-label={`${luecke.anzahl}-mal gefragt`}>{`${luecke.anzahl} ×`}</span>
      <div className="ot-inhalt">
        <p className="ot-frage">{luecke.frage}</p>
        <div className="ot-meta">
          {thema ? <Badge ton="info">{thema}</Badge> : null}
          {absender ? <Badge ton="neutral">{absender}</Badge> : null}
          {datum ? <small className="ot-datum">{`zuletzt am ${datum}`}</small> : null}
        </div>
      </div>
    </li>
  );
}
