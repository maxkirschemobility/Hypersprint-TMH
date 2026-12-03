'use client';

import { useState } from 'react';
import { INSTALLATIONEN } from '../../content/partner/onboarding';
import { INSTALLATIONEN_MAX, pruefeAnzahl } from '../../lib/partner-registrierung';
import './registrierung.css';

/** Ein freiwilliges Zahlenfeld mit eigener Fehlermeldung (der Browser sperrt ungültige Werte zusätzlich beim Absenden). */
function AnzahlFeld({ id, label }: { id: string; label: string }) {
  const [wert, setWert] = useState('');
  const pruefung = pruefeAnzahl(wert);
  const fehlerId = `${id}-fehler`;
  return (
    <div className="pa-field">
      <label htmlFor={id}><span>{label}</span></label>
      <input id={id} name={id} type="number" inputMode="numeric" min={0} max={INSTALLATIONEN_MAX} step={1} placeholder="z. B. 20"
        value={wert} onChange={(e) => setWert(e.target.value)}
        aria-invalid={!pruefung.ok || undefined} aria-describedby={pruefung.ok ? undefined : fehlerId} />
      {pruefung.ok ? null : <em id={fehlerId} className="pa-feldfehler" role="alert">{pruefung.fehler}</em>}
    </div>
  );
}

/** Zusatzfrage bei „Partner werden“: Installationen im letzten Jahr, je Gewerk eine Zahl. */
export default function InstallationenFelder() {
  return (
    <fieldset className="pa-installationen">
      <legend className="pa-label">{INSTALLATIONEN.frage}</legend>
      <div className="pa-installationen__felder">
        {INSTALLATIONEN.felder.map((f) => <AnzahlFeld key={f.id} id={f.id} label={f.label} />)}
      </div>
      <span className="pa-klein">{INSTALLATIONEN.hinweis}</span>
    </fieldset>
  );
}
