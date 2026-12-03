'use client';

import { useState } from 'react';
import { passportFuerApi, type Passport } from '../../lib/bestellung';
import Chat from '../Chat';
import { useWissen } from '../wissen/useWissen';

const MAX_VORSCHLAEGE = 3;

/** Eingeklappter Knopf, aufgeklappt der Chat mit dem Energy Manager (Passport ohne Kontaktdaten). */
export default function FragEnergyManager({ p }: { p: Passport }) {
  const [offen, setOffen] = useState(false);
  const vorschlaege = useWissen('assistent').slice(0, MAX_VORSCHLAEGE).map((e) => e.frage);
  if (!offen) {
    return (
      <div className="bs-frag">
        <button type="button" className="chip" onClick={() => setOffen(true)}>Frag den Energy Manager</button>
      </div>
    );
  }
  return (
    <div className="bs-frag">
      <Chat
        passport={passportFuerApi(p)}
        intro="Frag mich zu deinem Haus, zur Wallbox oder zum Smart Meter."
        hinweis="Antworten aus der eyond Wissensbasis, automatisch erstellt · Prototyp"
        vorschlaege={vorschlaege}
      />
    </div>
  );
}
