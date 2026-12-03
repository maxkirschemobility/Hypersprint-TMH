'use client';

import { useState, type FormEvent } from 'react';
import {
  EINWILLIGUNG_TEXT, GRENZEN, LEERES_ANGEBOT_FORMULAR, alsAngebot, angebotSenden, pruefeAngebot, type AngebotFormular,
} from '../../lib/angebote';
import { ergebnisIndex, konfigLink, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { ergebnisBlock } from '../../lib/leads';
import Dialog from '../ui/Dialog';
import { anlageZeilen } from './InstallateurFinden';
import './installateur-finden.css';

type Stand = { art: 'offen' } | { art: 'sendet' } | { art: 'fehler'; meldung: string };

/**
 * Dialog „Angebot vormerken“ (nur Endkunden-Variante): E-Mail, optional Vorname, Einwilligung. Die Vormerkung geht mit
 * ganzem Konfigurator-Zustand, Ergebnisblock und Link zur Konfiguration an POST /api/angebote. Bei Fehlern bleiben die Eingaben stehen.
 */
export default function AngebotVormerken({ z, e, offen, onSchliessen, onGesendet, start = LEERES_ANGEBOT_FORMULAR, versuchtStart = false }: {
  z: KonfigZustand; e: Ergebnis; offen: boolean; onSchliessen: () => void; onGesendet: (email: string) => void;
  /** Für Render-Tests. */
  start?: AngebotFormular; versuchtStart?: boolean;
}) {
  const [f, setF] = useState<AngebotFormular>(start);
  const [versucht, setVersucht] = useState(versuchtStart);
  const [stand, setStand] = useState<Stand>({ art: 'offen' });
  const fehler = versucht ? pruefeAngebot(f) : {};
  const setze = (teil: Partial<AngebotFormular>) => setF((alt) => ({ ...alt, ...teil }));

  async function absenden(ev: FormEvent) {
    ev.preventDefault();
    setVersucht(true);
    const link = konfigLink({ ...z, schritt: ergebnisIndex('kunde') }, window.location.origin);
    const daten = alsAngebot(f, z, { ...ergebnisBlock(e, anlageZeilen(z, e)), pruefungen: [] }, link);
    if (!daten) {
      document.getElementById(`av-${Object.keys(pruefeAngebot(f))[0]}`)?.focus();
      return;
    }
    setStand({ art: 'sendet' });
    const r = await angebotSenden(daten);
    if (r.art === 'ok') { setF(LEERES_ANGEBOT_FORMULAR); setVersucht(false); setStand({ art: 'offen' }); onGesendet(daten.email); } else setStand(r);
  }

  const feld = (name: 'email' | 'vorname', label: string, extra: Record<string, unknown>) => (
    <div className="if-zeile">
      <label htmlFor={`av-${name}`}>{label}</label>
      <input id={`av-${name}`} className="input if-input" value={f[name]} aria-invalid={fehler[name] ? true : undefined}
        aria-describedby={fehler[name] ? `av-${name}-fehler` : undefined} maxLength={GRENZEN[name] + 20}
        onChange={(ev) => setze({ [name]: ev.target.value })} {...extra} />
      {fehler[name] ? <p className="if-fehler" id={`av-${name}-fehler`}>{fehler[name]}</p> : null}
    </div>
  );

  return (
    <Dialog offen={offen} onSchliessen={onSchliessen} titel="Angebot vormerken" className="if-dialog">
      <form className="if" noValidate onSubmit={absenden}>
        <p>Wir merken dein Angebot mit allen Angaben aus deinem Home-Check vor und schicken es dir per E-Mail, mit Link zu deiner Konfiguration.</p>
        {feld('email', 'E-Mail', { type: 'email', inputMode: 'email', autoComplete: 'email', required: true })}
        {feld('vorname', 'Vorname (optional)', { autoComplete: 'given-name' })}
        <label className="if-haken">
          <input id="av-einwilligung" type="checkbox" required checked={f.einwilligung} aria-invalid={fehler.einwilligung ? true : undefined}
            onChange={(ev) => setze({ einwilligung: ev.target.checked })} />
          <span>{EINWILLIGUNG_TEXT}</span>
        </label>
        {fehler.einwilligung ? <p className="if-fehler" id="av-einwilligung-fehler">{fehler.einwilligung}</p> : null}
        {stand.art === 'fehler' ? <p className="if-meldung" role="alert">{stand.meldung}</p> : null}
        <div className="if-aktionen">
          <button type="submit" className="btn" disabled={stand.art === 'sendet'}>{stand.art === 'sendet' ? 'Wird vorgemerkt …' : 'Angebot vormerken'}</button>
          <button type="button" className="cancel" onClick={onSchliessen}>Abbrechen</button>
        </div>
      </form>
    </Dialog>
  );
}
