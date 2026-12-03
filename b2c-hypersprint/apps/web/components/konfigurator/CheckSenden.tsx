'use client';

import { useState, type FormEvent } from 'react';
import { GRENZEN, LEERES_SENDEN_FORMULAR, pruefeSenden, type SendenFeld, type SendenFormular } from '../../lib/check-senden';
import './check-senden.css';

/**
 * Formular „An meinen Installateur senden“ (nur Endkunden-Variante): Betrieb und E-Mail des Installateurs, dazu Name und
 * E-Mail-Adresse der Kund:in. Prüft erst beim Absenden und zeigt Fehler direkt am Feld. Im Prototyp wird nichts gesendet.
 */
export default function CheckSenden({ onSenden, onAbbrechen, start = LEERES_SENDEN_FORMULAR, versuchtStart = false }: {
  onSenden: (f: SendenFormular) => void; onAbbrechen: () => void;
  /** Für Render-Tests. */
  start?: SendenFormular; versuchtStart?: boolean;
}) {
  const [f, setF] = useState<SendenFormular>(start);
  const [versucht, setVersucht] = useState(versuchtStart);
  const fehler = versucht ? pruefeSenden(f) : {};

  function absenden(ev: FormEvent) {
    ev.preventDefault();
    setVersucht(true);
    const offen = Object.keys(pruefeSenden(f));
    if (offen.length) { document.getElementById(`kf-handoff-${offen[0]}`)?.focus(); return; }
    onSenden({ firma: f.firma.trim(), instEmail: f.instEmail.trim(), name: f.name.trim(), email: f.email.trim() });
  }

  const feld = (key: SendenFeld, label: string, typ: 'text' | 'email', autoComplete?: string) => {
    const id = `kf-handoff-${key}`;
    return (
      <label>{label}
        <input id={id} type={typ} value={f[key]} autoComplete={autoComplete} inputMode={typ === 'email' ? 'email' : undefined}
          maxLength={GRENZEN[key] + 20} aria-invalid={fehler[key] ? true : undefined} aria-describedby={fehler[key] ? `${id}-fehler` : undefined}
          onChange={(ev) => setF((alt) => ({ ...alt, [key]: ev.target.value }))} />
        {fehler[key] ? <span className="if-fehler" id={`${id}-fehler`}>{fehler[key]}</span> : null}
      </label>
    );
  };

  return (
    <form className="form ux-handoff-form cs" noValidate onSubmit={absenden}>
      <div className="ux-form-fields">
        {feld('firma', 'Betrieb', 'text', 'organization')}
        {feld('instEmail', 'E-Mail deines Installateurs', 'email', 'off')}
        {feld('name', 'Dein Name', 'text', 'name')}
        {feld('email', 'Deine E-Mail-Adresse', 'email', 'email')}
      </div>
      <p className="ux-helper">Prototyp: Diese Angaben werden nicht gesendet oder gespeichert.</p>
      <div className="ux-form-actions">
        <button className="btn" type="submit">Check senden</button>
        <button className="cancel" type="button" onClick={onAbbrechen}>Abbrechen</button>
      </div>
    </form>
  );
}
