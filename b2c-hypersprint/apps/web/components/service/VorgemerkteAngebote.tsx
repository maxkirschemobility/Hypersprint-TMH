'use client';

import { useEffect, useState } from 'react';
import { angeboteLaden, kurzergebnis, type Angebot } from '../../lib/angebote';
import { zeitText } from '../../lib/supportkontakt';
import './vorgemerkte-angebote.css';

export type AngeboteZustand = { art: 'laedt' } | { art: 'ok'; angebote: Angebot[] } | { art: 'fehler' };
const INTERVALL_MS = 30_000;

/** Vorgemerkte Angebote aus dem Endkunden-Konfigurator („Angebot vormerken“): lädt beim Öffnen und alle 30 s. */
export default function VorgemerkteAngebote() {
  const [zustand, setZustand] = useState<AngeboteZustand>({ art: 'laedt' });
  useEffect(() => {
    let aktiv = true;
    const laden = async () => {
      const r = await angeboteLaden();
      if (aktiv) setZustand(r);
    };
    void laden();
    const timer = window.setInterval(() => void laden(), INTERVALL_MS);
    return () => { aktiv = false; window.clearInterval(timer); };
  }, []);
  return <VorgemerkteAngeboteAnzeige zustand={zustand} />;
}

/** Reine Darstellung (testbar ohne Netz). */
export function VorgemerkteAngeboteAnzeige({ zustand }: { zustand: AngeboteZustand }) {
  return (
    <div className="va">
      <p className="va-intro">Hier landet, was Kund:innen im Home-Check mit „Angebot vormerken“ abschicken. Im Prototyp wird keine E-Mail verschickt und kein PDF erzeugt; „Konfiguration öffnen“ zeigt den Home-Check so, wie die Person ihn abgeschickt hat.</p>
      {zustand.art === 'laedt' ? <p className="va-hinweis" role="status">Vormerkungen werden geladen …</p> : null}
      {zustand.art === 'fehler' ? <p className="va-hinweis" role="status">Die Vormerkungen sind gerade nicht erreichbar. Wir versuchen es gleich noch einmal.</p> : null}
      {zustand.art === 'ok' && !zustand.angebote.length ? <p className="va-hinweis">Noch keine vorgemerkten Angebote.</p> : null}
      {zustand.art === 'ok' && zustand.angebote.length ? (
        <ul className="va-liste" aria-label="Vorgemerkte Angebote">
          {zustand.angebote.map((a) => (
            <li key={a.id} className="va-zeile">
              <div className="va-kopf">
                <strong>{a.vorname ? `${a.vorname} · ${a.email}` : a.email}</strong>
                <small>{zeitText(a.zeit)}</small>
              </div>
              <p>{kurzergebnis(a)}</p>
              <a href={a.link} target="_blank" rel="noopener noreferrer">Konfiguration öffnen</a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
