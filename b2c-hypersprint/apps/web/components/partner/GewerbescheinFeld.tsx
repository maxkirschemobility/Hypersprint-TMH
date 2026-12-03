'use client';

import { useState } from 'react';
import { GEWERBESCHEIN } from '../../content/partner/onboarding';
import { GEWERBESCHEIN_ACCEPT, pruefeGewerbeschein, type GewerbescheinDatei } from '../../lib/partner-registrierung';
import { groesseText } from '../../lib/supportkontakt';
import './registrierung.css';

export const GEWERBESCHEIN_ID = 'pa-gewerbeschein';

/**
 * Pflichtkarte „Gewerbeschein“ bei „Partner werden“: eine Datei wählen, ersetzen oder entfernen, oder „Reiche ich später nach“.
 * Der Zustand liegt in der Registrierung (`Einladung`), weil das Absenden davon abhängt. `fehler` zeigt sie nach einem Absendeversuch.
 * Im Prototyp wird die Datei nicht hochgeladen, es bleiben nur Name und Größe.
 */
export default function GewerbescheinFeld({ datei, spaeter, fehler, setzeDatei, setzeSpaeter }: {
  datei: GewerbescheinDatei | null;
  spaeter: boolean;
  fehler: string | null;
  setzeDatei: (d: GewerbescheinDatei | null) => void;
  setzeSpaeter: (s: boolean) => void;
}) {
  const [dateiFehler, setDateiFehler] = useState<string | null>(null);
  const meldung = dateiFehler ?? fehler;
  const fehlerId = `${GEWERBESCHEIN_ID}-fehler`;

  return (
    <fieldset className="pa-gewerbeschein">
      <legend className="pa-label">{GEWERBESCHEIN.titel}</legend>
      <p className="pa-gewerbeschein__hinweis">{GEWERBESCHEIN.hinweis}</p>
      <input id={GEWERBESCHEIN_ID} name={GEWERBESCHEIN_ID} className="pa-datei-input" type="file" accept={GEWERBESCHEIN_ACCEPT}
        aria-describedby={meldung ? `${GEWERBESCHEIN_ID}-info ${fehlerId}` : `${GEWERBESCHEIN_ID}-info`} aria-invalid={meldung ? true : undefined}
        onChange={(e) => {
          const gewaehlt = e.target.files?.[0];
          e.target.value = '';
          if (!gewaehlt) return;
          const p = pruefeGewerbeschein(gewaehlt);
          setDateiFehler(p.ok ? null : p.fehler);
          if (p.ok) setzeDatei(p.datei);
        }} />
      {datei ? (
        <div className="pa-datei">
          <span className="pa-datei__name">{datei.name}</span>
          <small>{groesseText(datei.groesse)}</small>
          <span className="pa-datei__aktionen">
            <label htmlFor={GEWERBESCHEIN_ID} className="pa-datei__aktion">{GEWERBESCHEIN.ersetzen}</label>
            <button type="button" className="pa-datei__aktion" aria-label={`${datei.name} ${GEWERBESCHEIN.entfernen}`}
              onClick={() => { setzeDatei(null); setDateiFehler(null); }}>{GEWERBESCHEIN.entfernen}</button>
          </span>
        </div>
      ) : (
        <label htmlFor={GEWERBESCHEIN_ID} className="btn pa-btn pa-datei__waehlen">{GEWERBESCHEIN.waehlen}</label>
      )}
      <span id={`${GEWERBESCHEIN_ID}-info`} className="pa-klein">{GEWERBESCHEIN.formate} {GEWERBESCHEIN.prototyp}</span>
      {datei ? null : (
        <label className="pa-check"><input id="pa-gewerbeschein-spaeter" type="checkbox" checked={spaeter}
          onChange={(e) => setzeSpaeter(e.target.checked)} /> {GEWERBESCHEIN.spaeter}</label>
      )}
      {meldung ? <em id={fehlerId} className="pa-feldfehler" role="alert">{meldung}</em> : null}
    </fieldset>
  );
}
