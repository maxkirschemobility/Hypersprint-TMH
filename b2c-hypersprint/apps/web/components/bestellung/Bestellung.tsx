'use client';

import { useEffect, useRef, useState } from 'react';
import {
  SCHRITTE, SCHRITT_TITEL, ausUrl, fehlend, naechster, quelleAusUrl, startPassport, vorheriger,
  type Passport, type Schritt,
} from '../../lib/bestellung';
import StatusPill from '../StatusPill';
import { STATUS } from '../../content/bestellung';
import { Angebot, Danke, Installateur, Kontakt, Simulation } from './Abschluss';
import { Check, Fotos, Objekt, Plz } from './Erfassung';
import FragEnergyManager from './FragEnergyManager';
import Faq from '../wissen/Faq';
import './empfehlung.css';

export type Aendern = (f: (d: Passport) => void) => void;

/** Funnel mit Kundenpassport als einzigem Zustand. Schritte und Regeln: lib/bestellung.ts. */
export default function Bestellung() {
  const [p, setP] = useState<Passport>(() => startPassport(null, null));
  const [schritt, setSchritt] = useState<Schritt>('plz');
  const [versucht, setVersucht] = useState(false);
  const [vomInstallateur, setVomInstallateur] = useState(false);
  const inhalt = useRef<HTMLDivElement>(null);
  const erster = useRef(true);

  // Nach dem Schrittwechsel springt der Fokus auf die Überschrift des neuen Schritts.
  useEffect(() => {
    if (erster.current) { erster.current = false; return; }
    const h = inhalt.current?.querySelector('h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }, [schritt]);

  useEffect(() => {
    const { segment, sm } = ausUrl(window.location.search);
    if (segment || sm) setP(startPassport(segment, sm));
    setVomInstallateur(quelleAusUrl(window.location.search) === 'installateur');
  }, []);

  const aendern: Aendern = (f) => setP((alt) => { const d = structuredClone(alt); f(d); return d; });
  const offen = fehlend(p, schritt);
  const geh = (s: Schritt) => { setSchritt(s); setVersucht(false); window.scrollTo?.({ top: 0 }); };
  const weiter = () => (offen.length ? setVersucht(true) : geh(naechster(schritt)));

  if (schritt === 'danke') return <Danke p={p} />;

  const nr = SCHRITTE.indexOf(schritt) + 1;
  return (
    <div className="bs-rahmen">
      <div className="bs-fortschritt" aria-label={`Schritt ${nr} von ${SCHRITTE.length}`}>
        <span>Schritt {nr} von {SCHRITTE.length} · {SCHRITT_TITEL[schritt]}</span>
        <div className="bs-fortschritt__bar" aria-hidden="true"><i style={{ width: `${(nr / SCHRITTE.length) * 100}%` }} /></div>
      </div>
      {vomInstallateur ? <p className="bs-empfehlung">Empfohlen von deinem Installateur</p> : null}
      <StatusPill text={STATUS[schritt]} />

      <section className="bs-karte">
        <div key={schritt} ref={inhalt} className="bs-schritt">
        {schritt === 'plz' && <Plz p={p} aendern={aendern} />}
        {schritt === 'objekt' && <Objekt p={p} aendern={aendern} />}
        {schritt === 'fotos' && <Fotos p={p} aendern={aendern} />}
        {schritt === 'check' && <Check p={p} aendern={aendern} />}
        {schritt === 'angebot' && <Angebot p={p} />}
        {schritt === 'simulation' && <Simulation p={p} />}
        {schritt === 'installateur' && <Installateur p={p} aendern={aendern} />}
        {schritt === 'kontakt' && <Kontakt p={p} aendern={aendern} />}
        </div>

        {schritt === 'check' || schritt === 'angebot' ? <FragEnergyManager p={p} /> : null}
        {schritt === 'angebot' ? <Faq /> : null}

        {versucht && offen.length ? (
          <p className="bs-fehlt" role="alert">Bitte noch ausfüllen: {offen.join(', ')}.</p>
        ) : null}

        <div className="bs-aktionen">
          {schritt !== 'plz' ? <button type="button" className="chip" onClick={() => geh(vorheriger(schritt))}>Zurück</button> : <span />}
          <button type="button" className="btn" onClick={weiter}>
            {schritt === 'kontakt' ? 'Anfrage senden' : schritt === 'plz' ? 'Los geht’s' : 'Weiter'}
          </button>
        </div>
      </section>
    </div>
  );
}
