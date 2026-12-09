'use client';

import { useState } from 'react';
import { mailOk } from '../../lib/konfigurator';

/** „Sag mir Bescheid“: E-Mail hinterlassen, wenn das eigene Auto oder Gerät (noch) nicht unterstützt wird. Prototyp: nichts wird gesendet. */
export default function AutoBenachrichtigung({ fahrzeug, art = 'unterstuetzt' }: { fahrzeug: string; art?: 'unterstuetzt' | 'kompatibel' }) {
  const [email, setEmail] = useState('');
  const [vorgemerkt, setVorgemerkt] = useState(false);
  const name = fahrzeug || 'dein Auto';
  // Auto: „unterstützt wird“; Wechselrichter, Speicher, Wärmepumpe: „kompatibel ist“.
  const wann = art === 'kompatibel' ? 'kompatibel ist' : 'unterstützt wird';
  return (
    <div className="notify kf-auto-notify">
      {vorgemerkt ? (
        <div className="done" role="status"><strong>Du bist vorgemerkt</strong><span>Wir schreiben dir, sobald {name} {wann}. In diesem Prototyp wird nichts gesendet.</span></div>
      ) : (
        <>
          <label>Sag mir Bescheid, sobald {name} {wann}
            <input type="email" autoComplete="email" placeholder="Deine E-Mail" value={email} onChange={(ev) => setEmail(ev.target.value)} />
          </label>
          <button className="btn" type="button" disabled={!mailOk(email)} onClick={() => setVorgemerkt(true)}>Benachrichtigen</button>
        </>
      )}
    </div>
  );
}
