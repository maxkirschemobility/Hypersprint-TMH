'use client';

import { useEffect, useState } from 'react';
import {
  alsAgentText, anfragenLaden, GERAET_LABEL, ROLLE_LABEL, UEBERNEHMEN_EVENT, zeitText, type Kontaktanfrage,
} from '../../lib/supportkontakt';
import { label } from '../../lib/supportagent';
import Badge from '../ui/Badge';
import './eingegangene-support-anfragen.css';

export type SupportAnfragenZustand = { art: 'laedt' } | { art: 'ok'; anfragen: Kontaktanfrage[] } | { art: 'fehler' };
const INTERVALL_MS = 30_000;

/** Übergibt den Text der Anfrage (ohne Kontaktdaten) an das Feld des Support-Agenten und scrollt dorthin. */
function anAgenten(anfrage: Kontaktanfrage) {
  window.dispatchEvent(new CustomEvent<string>(UEBERNEHMEN_EVENT, { detail: alsAgentText(anfrage) }));
  document.getElementById('anfrage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Eingegangene Support-Anfragen aus dem Support-Formular (/support/): lädt beim Öffnen und alle 30 s. */
export default function EingegangeneSupportAnfragen() {
  const [zustand, setZustand] = useState<SupportAnfragenZustand>({ art: 'laedt' });

  useEffect(() => {
    let aktiv = true;
    const laden = async () => {
      const r = await anfragenLaden();
      if (aktiv) setZustand(r);
    };
    void laden();
    const timer = window.setInterval(() => void laden(), INTERVALL_MS);
    return () => { aktiv = false; window.clearInterval(timer); };
  }, []);

  return <EingegangeneSupportAnfragenAnzeige zustand={zustand} bearbeiten={anAgenten} />;
}

/** Reine Darstellung (testbar ohne Netz). */
export function EingegangeneSupportAnfragenAnzeige({ zustand, bearbeiten }: { zustand: SupportAnfragenZustand; bearbeiten: (a: Kontaktanfrage) => void }) {
  return (
    <div className="ea">
      <p className="ea-intro">
        Hier landet, was Kund:innen und Installateure über <a href="/support/">Support kontaktieren</a> schicken. Im Prototyp geht keine E-Mail raus, und Dateien werden nicht hochgeladen: Du siehst nur ihre Namen.
      </p>
      {zustand.art === 'laedt' ? <p className="ea-hinweis" role="status">Anfragen werden geladen …</p> : null}
      {zustand.art === 'fehler' ? (
        <p className="ea-hinweis" role="status">Die Anfragen sind gerade nicht erreichbar. Wir versuchen es gleich noch einmal.</p>
      ) : null}
      {zustand.art === 'ok' && !zustand.anfragen.length ? (
        <p className="ea-hinweis">Noch keine Anfragen. Sobald jemand das Support-Formular abschickt, erscheint die Anfrage hier.</p>
      ) : null}
      {zustand.art === 'ok' && zustand.anfragen.length ? (
        <ul className="ea-liste" aria-label="Eingegangene Support-Anfragen">
          {zustand.anfragen.map((a) => <SupportAnfrageKarte key={a.ticket} anfrage={a} bearbeiten={bearbeiten} />)}
        </ul>
      ) : null}
    </div>
  );
}

function SupportAnfrageKarte({ anfrage, bearbeiten }: { anfrage: Kontaktanfrage; bearbeiten: (a: Kontaktanfrage) => void }) {
  const zeit = zeitText(anfrage.zeit);
  return (
    <li className="ea-karte">
      <div className="ea-kopf">
        <strong className="ea-ticket">{anfrage.ticket}</strong>
        <Badge ton="info">{label(ROLLE_LABEL, anfrage.rolle)}</Badge>
        <Badge ton="neutral">{label(GERAET_LABEL, anfrage.geraet)}</Badge>
        {zeit ? <small className="ea-zeit">{zeit}</small> : null}
      </div>
      <p className="ea-meta">
        <span>{anfrage.name}</span>
        <span>Seriennummer: {anfrage.seriennummer ?? 'nicht angegeben'}</span>
      </p>
      <p className="ea-text">{anfrage.beschreibung}</p>
      {anfrage.dateien?.length ? <p className="ea-dateien">Dateien: {anfrage.dateien.map((d) => d.name).join(', ')}</p> : null}
      <button type="button" className="btn ea-knopf" onClick={() => bearbeiten(anfrage)}>Mit dem Support-Agenten bearbeiten</button>
    </li>
  );
}
