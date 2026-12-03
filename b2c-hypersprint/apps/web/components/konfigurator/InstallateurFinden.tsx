'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import {
  EINWILLIGUNG_TEXT, GRENZEN, LEERES_LEAD_FORMULAR, alsLead, ergebnisBlock, leadSenden, pruefeLead,
  type LeadFeld, type LeadFormular, type LeadZeile,
} from '../../lib/leads';
import { ergebnisIndex, konfigLink, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import Dialog from '../ui/Dialog';
import type { Inhalt } from './Schritte';
import { zusammenfassung } from './Setup';
import './installateur-finden.css';

/** Zeilen aus „Dein Setup“, die der Partnerbetrieb sieht (ohne Tarifdaten). */
const ANLAGE: { inhalt: Inhalt; label: string }[] = [
  { inhalt: 'house', label: 'Zuhause' }, { inhalt: 'pv', label: 'PV-Anlage' }, { inhalt: 'speicher', label: 'Heimspeicher' },
  { inhalt: 'wp', label: 'Wärmepumpe' }, { inhalt: 'auto', label: 'E-Auto' }, { inhalt: 'hems', label: 'Energiemanager' }, { inhalt: 'sm', label: 'Smart Meter' },
];

export const anlageZeilen = (z: KonfigZustand, e: Ergebnis): LeadZeile[] => ANLAGE.map((a) => ({ label: a.label, wert: zusammenfassung(a.inhalt, z, e) }));

type Stand = { art: 'offen' } | { art: 'sendet' } | { art: 'fehler'; meldung: string };

/**
 * Dialog „Installateur finden“ (nur Endkunden-Variante): Kontaktdaten und Einwilligung, dann geht der Lead mit dem ganzen
 * Konfigurator-Zustand und dem Ergebnis an POST /api/leads. Bei Fehlern bleiben die Eingaben stehen.
 */
export default function InstallateurFinden({ z, e, offen, onSchliessen, onGesendet, start = LEERES_LEAD_FORMULAR, versuchtStart = false }: {
  z: KonfigZustand; e: Ergebnis; offen: boolean; onSchliessen: () => void;
  /** Nach erfolgreichem Absenden, mit dem Vornamen für den Abschlussbildschirm. */
  onGesendet: (vorname: string) => void;
  /** Für Render-Tests. */
  start?: LeadFormular; versuchtStart?: boolean;
}) {
  const [f, setF] = useState<LeadFormular>(start);
  const [versucht, setVersucht] = useState(versuchtStart);
  const [stand, setStand] = useState<Stand>({ art: 'offen' });
  const fehler = versucht ? pruefeLead(f) : {};
  const setze = (teil: Partial<LeadFormular>) => setF((alt) => ({ ...alt, ...teil }));

  async function absenden(ev: FormEvent) {
    ev.preventDefault();
    setVersucht(true);
    const link = konfigLink({ ...z, schritt: ergebnisIndex('kunde') }, window.location.origin);
    const daten = alsLead(f, z, ergebnisBlock(e, anlageZeilen(z, e)), link);
    if (!daten) {
      document.getElementById(`if-${Object.keys(pruefeLead(f))[0]}`)?.focus();
      return;
    }
    setStand({ art: 'sendet' });
    const r = await leadSenden(daten);
    if (r.art === 'ok') { setF(LEERES_LEAD_FORMULAR); setVersucht(false); setStand({ art: 'offen' }); onGesendet(daten.vorname); } else setStand(r);
  }

  const feld = (name: Exclude<LeadFeld, 'einwilligung' | 'nachricht'>, label: string, extra: Record<string, unknown> = {}) => (
    <Zeile id={`if-${name}`} label={label} fehler={fehler[name]}>
      <input id={`if-${name}`} className="input if-input" value={f[name]} aria-invalid={fehler[name] ? true : undefined}
        aria-describedby={fehler[name] ? `if-${name}-fehler` : undefined} maxLength={GRENZEN[name] + 20}
        onChange={(ev) => setze({ [name]: ev.target.value })} {...extra} />
    </Zeile>
  );

  return (
    <Dialog offen={offen} onSchliessen={onSchliessen} titel="Installateur finden" className="if-dialog">
      <form className="if" noValidate onSubmit={absenden}>
        <p>Wir geben deinen Home-Check an einen eyond Partnerbetrieb in deiner Region{z.plz ? ` (${z.plz})` : ''}. Er meldet sich bei dir für den Installationscheck.</p>
        <div className="if-zwei">
          {feld('vorname', 'Vorname', { autoComplete: 'given-name' })}
          {feld('nachname', 'Nachname', { autoComplete: 'family-name' })}
        </div>
        {feld('email', 'E-Mail', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
        {feld('telefon', 'Telefon (optional)', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
        <Zeile id="if-nachricht" label="Kurze Nachricht (optional)" fehler={fehler.nachricht}>
          <textarea id="if-nachricht" className="input if-input if-text" rows={3} value={f.nachricht} maxLength={GRENZEN.nachricht + 50}
            aria-invalid={fehler.nachricht ? true : undefined} onChange={(ev) => setze({ nachricht: ev.target.value })} />
        </Zeile>
        <label className="if-haken">
          <input id="if-einwilligung" type="checkbox" required checked={f.einwilligung} aria-invalid={fehler.einwilligung ? true : undefined}
            onChange={(ev) => setze({ einwilligung: ev.target.checked })} />
          <span>{EINWILLIGUNG_TEXT}</span>
        </label>
        {fehler.einwilligung ? <p className="if-fehler" id="if-einwilligung-fehler">{fehler.einwilligung}</p> : null}
        {stand.art === 'fehler' ? <p className="if-meldung" role="alert">{stand.meldung}</p> : null}
        <div className="if-aktionen">
          <button type="submit" className="btn" disabled={stand.art === 'sendet'}>{stand.art === 'sendet' ? 'Wird gesendet …' : 'Anfrage senden'}</button>
          <button type="button" className="cancel" onClick={onSchliessen}>Abbrechen</button>
        </div>
      </form>
    </Dialog>
  );
}

function Zeile({ id, label, fehler, children }: { id: string; label: string; fehler?: string; children: ReactNode }) {
  return (
    <div className="if-zeile">
      <label htmlFor={id}>{label}</label>
      {children}
      {fehler ? <p className="if-fehler" id={`${id}-fehler`}>{fehler}</p> : null}
    </div>
  );
}
