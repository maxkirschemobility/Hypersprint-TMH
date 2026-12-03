'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { ganz, geld } from '../../lib/konfigurator';
import { PROTOTYP_HINWEIS, autarkieText, leadName, leadsLaden, type Lead } from '../../lib/leads';
import './eyond-home-leads.css';

const STAND_TEXT = { ok: 'Laut Liste kompatibel', pruefen: 'Vor Ort prüfen', neu: 'Kommt neu dazu', fehlt: 'Fehlt' } as const;

/**
 * Karte eines Leads aus „Installateur finden“. Vor der Annahme nur Vorname, PLZ und Anlage (Datenschutz-Standard),
 * danach zusätzlich Nachname und Kontaktdaten, dazu Home-Check und Inbetriebnahme.
 */
export function LeadKarte({ lead, angenommen, annehmen, homeCheck, ibn }: {
  lead: Lead; angenommen: boolean; annehmen: () => void; homeCheck: () => void;
  /** Einstieg in die Inbetriebnahme (nur nach der Annahme gezeigt). */
  ibn?: ReactNode;
}) {
  const e = lead.ergebnis;
  return (
    <li className="pa-lead-item ehl-karte">
      <div className="pa-zeile">
        <div><b>{leadName(lead, angenommen)}</b><span className="pa-klein">{`PLZ ${lead.plz}`}</span></div>
        <span className={`pa-pill${angenommen ? ' pa-pill--gruen' : ''}`}>{angenommen ? 'Angenommen' : 'Neu über eyond Home'}</span>
      </div>
      <dl className="ehl-anlage">
        {e.anlage.map((z) => <div key={z.label}><dt>{z.label}</dt><dd>{z.wert}</dd></div>)}
        <div><dt>Empfehlung</dt><dd>{e.empfehlung}</dd></div>
        {e.passt ? <div><dt>Ersparnis-Richtwert</dt><dd>{`${geld(e.ersparnis_jahr)} pro Jahr · Autarkie ${autarkieText(lead)}`}</dd></div> : null}
        {e.passt ? <div><dt>Hardware</dt><dd>{`${ganz(e.hardware)} € UVP${e.amortisation_jahre != null ? ` · Amortisation rund ${String(e.amortisation_jahre).replace('.', ',')} Jahre` : ''}`}</dd></div> : null}
      </dl>
      {e.pruefungen.length ? (
        <details className="ehl-pruefliste">
          <summary>{`Prüfliste (${e.pruefungen.length})`}</summary>
          <ul>{e.pruefungen.map((p) => <li key={p.label}><b>{p.label}</b> <span className={`ehl-stand ehl-stand--${p.stand}`}>{STAND_TEXT[p.stand] ?? p.stand}</span><br /><span className="pa-klein">{p.text}</span></li>)}</ul>
        </details>
      ) : null}
      {angenommen ? (
        <>
          <dl className="ehl-kontakt" aria-label="Kontaktdaten">
            <div><dt>Name</dt><dd>{leadName(lead, true)}</dd></div>
            <div><dt>E-Mail</dt><dd><a href={`mailto:${lead.email}`}>{lead.email}</a></dd></div>
            <div><dt>Telefon</dt><dd>{lead.telefon ? <a href={`tel:${lead.telefon.replace(/[^\d+]/g, '')}`}>{lead.telefon}</a> : 'nicht angegeben'}</dd></div>
            {lead.nachricht ? <div><dt>Nachricht</dt><dd className="ehl-nachricht">{lead.nachricht}</dd></div> : null}
          </dl>
          <div className="pa-aktionen">
            <button type="button" className="btn pa-btn" onClick={homeCheck}>Home-Check öffnen</button>
            {ibn}
          </div>
        </>
      ) : (
        <>
          <p className="pa-klein">Nachname, E-Mail, Telefon und Nachricht siehst du, sobald du den Lead annimmst.</p>
          <div className="pa-aktionen"><button type="button" className="btn pa-btn" onClick={annehmen}>Lead annehmen</button></div>
        </>
      )}
    </li>
  );
}

type Laden = { art: 'laedt' } | { art: 'fehler' } | { art: 'ok'; leads: Lead[] };

/** Abschnitt „Neu über eyond Home“ in „Deine Leads“: lädt die Leads aus GET /api/leads. */
export function EyondHomeLeads({ angenommen, annehmen, homeCheck, ibn }: {
  /** IDs der angenommenen Leads (Seitenzustand im Portal). */
  angenommen: readonly string[];
  annehmen: (lead: Lead) => void; homeCheck: (lead: Lead) => void; ibn: (lead: Lead) => ReactNode;
}) {
  const [laden, setLaden] = useState<Laden>({ art: 'laedt' });
  const aktualisieren = useCallback(async () => {
    setLaden({ art: 'laedt' });
    const r = await leadsLaden();
    setLaden(r.art === 'ok' ? { art: 'ok', leads: r.leads } : { art: 'fehler' });
  }, []);
  useEffect(() => { void aktualisieren(); }, [aktualisieren]);

  return (
    <div className="ehl">
      <div className="pa-zeile">
        <h3>Neu über eyond Home</h3>
        <button type="button" className="pa-ghost" onClick={() => void aktualisieren()} disabled={laden.art === 'laedt'}>Aktualisieren</button>
      </div>
      <p className="pa-klein ehl-hinweis">{PROTOTYP_HINWEIS}</p>
      {laden.art === 'laedt' ? <p className="pa-klein" role="status">Anfragen werden geladen …</p> : null}
      {laden.art === 'fehler' ? <p className="ehl-fehler" role="alert">Die Anfragen konnten gerade nicht geladen werden. Versuch es mit „Aktualisieren“ gleich noch einmal.</p> : null}
      {laden.art === 'ok' && !laden.leads.length ? <p className="pa-klein">Noch keine Anfragen über eyond Home. Sobald jemand im Home-Check auf „Installateur finden“ klickt, erscheint die Anfrage hier.</p> : null}
      {laden.art === 'ok' && laden.leads.length ? (
        <ul className="pa-leads">
          {laden.leads.map((l) => (
            <LeadKarte key={l.id} lead={l} angenommen={angenommen.includes(l.id)} annehmen={() => annehmen(l)} homeCheck={() => homeCheck(l)} ibn={ibn(l)} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
