'use client';

import { useState, useSyncExternalStore } from 'react';
import { abonniereChatFokus, leseChatFokus } from '../../lib/chatKontext';
import KonfigChat from '../konfigurator/KonfigChat';
import Dialog from '../ui/Dialog';
import './energy-manager-chat.css';

const Sprechblase = (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
    <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
  </svg>
);

/** Schwebender Knopf unten rechts auf /eyond-home/, öffnet „Frag den Energy Manager“ im Fenster. */
export default function EnergyManagerChat({ anfangsOffen = false }: { anfangsOffen?: boolean }) {
  const [offen, setOffen] = useState(anfangsOffen);
  // Erst nach dem ersten Öffnen einhängen, danach bleibt das Gespräch beim Schließen erhalten.
  const [geoeffnet, setGeoeffnet] = useState(anfangsOffen);
  const fokus = useSyncExternalStore(abonniereChatFokus, leseChatFokus, () => null);
  const oeffnen = () => { setOffen(true); setGeoeffnet(true); };

  return (
    <>
      <button type="button" className="emc-knopf" aria-label="Frag den Energy Manager" aria-haspopup="dialog" aria-expanded={offen}
        onClick={offen ? () => setOffen(false) : oeffnen}>
        {Sprechblase}
        <span className="emc-knopf__lang">Frag den Energy Manager</span>
        <span className="emc-knopf__kurz">Fragen?</span>
      </button>
      <Dialog offen={offen} onSchliessen={() => setOffen(false)} titel="Frag den Energy Manager" className="emc-fenster">
        <button type="button" className="emc-schliessen" aria-label="Chat schließen" onClick={() => setOffen(false)}>×</button>
        {geoeffnet ? <KonfigChat fokus={fokus} /> : null}
      </Dialog>
    </>
  );
}
