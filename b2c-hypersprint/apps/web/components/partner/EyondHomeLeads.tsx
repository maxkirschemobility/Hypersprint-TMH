'use client';

import type { ReactNode } from 'react';
import { ganz, geld } from '../../lib/konfigurator';
import type { LeadStatus } from '../../lib/lead-details';
import { PROTOTYP_HINWEIS, autarkieText, leadName, type Lead } from '../../lib/leads';
import { StatusBadge } from './LeadDetail';
import { AntwortKnoepfe, klickbareKarte } from './NeueAnfragen';
import './eyond-home-leads.css';

const STAND_TEXT = { ok: 'Laut Liste kompatibel', pruefen: 'Vor Ort prüfen', neu: 'Kommt neu dazu', fehlt: 'Fehlt' } as const;

/**
 * Karte eines Leads aus „Installateur finden“. Vor der Annahme nur Vorname, PLZ und Anlage (Datenschutz-Standard),
 * danach zusätzlich Nachname und Kontaktdaten, Status, Details (mit Kompatibilitäts-Check) und Inbetriebnahme.
 */
export function LeadKarte({ lead, angenommen, annehmen, abgeben = () => {}, details = () => {}, anfrage, check, status, ibn }: {
  lead: Lead; angenommen: boolean; annehmen: () => void;
  /** Vor der Annahme: öffnet die datensparsamen Details der Anfrage (Knopf und Klick auf die Karte). */
  anfrage?: () => void;
  /** Öffnet die Detailansicht (nur nach der Annahme gezeigt). */
  details?: () => void;
  /** Öffnet direkt den Kompatibilitäts-Check (nur nach der Annahme gezeigt). */
  check?: () => void;
  status?: LeadStatus;
  /** „Passt nicht“: der Lead geht an einen anderen Partner. */
  abgeben?: () => void;
  /** Einstieg in die Inbetriebnahme (nur nach der Annahme gezeigt). */
  ibn?: ReactNode;
}) {
  const e = lead.ergebnis;
  const klick = !angenommen && anfrage ? klickbareKarte(anfrage) : null;
  return (
    <li className={`pa-lead-item ehl-karte${klick ? ' na-klickbar' : ''}`} {...klick}>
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
          {status ? <StatusBadge status={status} /> : null}
          <div className="pa-aktionen">
            <button type="button" className="btn pa-btn" onClick={details}>Details ansehen</button>
            {check ? <button type="button" className="btn pa-btn pa-btn--hell" onClick={check}>Kompatibilitäts-Check öffnen</button> : null}
            {ibn}
          </div>
        </>
      ) : (
        <>
          <p className="pa-klein">Nachname, E-Mail, Telefon und Nachricht siehst du, sobald du den Lead annimmst.</p>
          <AntwortKnoepfe annehmen={annehmen} abgeben={abgeben} details={anfrage} />
        </>
      )}
    </li>
  );
}

/** Ladezustand der Leads aus GET /api/leads (geladen im Portal, damit Zähler und Hinweis sie kennen). */
export type HausLaden = { art: 'laedt' } | { art: 'fehler' } | { art: 'ok'; leads: Lead[] };

/**
 * Abschnitt „Über eyond Home“ in „Deine Leads“: angenommene Leads mit Kontaktdaten. Neue, noch offene Leads
 * stehen oben im Bereich „Neue Anfragen“ (components/partner/NeueAnfragen.tsx).
 */
export function EyondHomeLeads({ laden, aktualisieren, angenommen, offen, status, details, check, ibn }: {
  laden: HausLaden; aktualisieren: () => void;
  /** Angenommene Leads (Seitenzustand im Portal). */
  angenommen: readonly Lead[];
  /** Anzahl der offenen Leads aus eyond Home (stehen oben). */
  offen: number;
  status: (lead: Lead) => LeadStatus; details: (lead: Lead) => void; ibn: (lead: Lead) => ReactNode;
  /** Öffnet direkt den Kompatibilitäts-Check des Leads. */
  check?: (lead: Lead) => void;
}) {
  return (
    <div className="ehl">
      <div className="pa-zeile">
        <h3>Über eyond Home</h3>
        <button type="button" className="pa-ghost" onClick={aktualisieren} disabled={laden.art === 'laedt'}>Aktualisieren</button>
      </div>
      <p className="pa-klein ehl-hinweis">{PROTOTYP_HINWEIS}</p>
      {laden.art === 'laedt' ? <p className="pa-klein" role="status">Anfragen werden geladen …</p> : null}
      {laden.art === 'fehler' ? <p className="ehl-fehler" role="alert">Die Anfragen konnten gerade nicht geladen werden. Versuch es mit „Aktualisieren“ gleich noch einmal.</p> : null}
      {laden.art === 'ok' && !laden.leads.length && !angenommen.length ? <p className="pa-klein">Noch keine Anfragen über eyond Home. Sobald jemand im Kompatibilitäts-Check auf „Installateur finden“ klickt, erscheint die Anfrage oben unter „Neue Anfragen“.</p> : null}
      {laden.art === 'ok' && laden.leads.length && !angenommen.length ? (
        <p className="pa-klein">{offen ? 'Neue Anfragen stehen oben. Sobald du eine annimmst, steht sie hier mit Kontaktdaten.' : 'Noch keine angenommene Anfrage über eyond Home.'}</p>
      ) : null}
      {angenommen.length ? (
        <ul className="pa-leads">
          {angenommen.map((l) => (
            <LeadKarte key={l.id} lead={l} angenommen annehmen={() => {}} status={status(l)} details={() => details(l)} check={check ? () => check(l) : undefined} ibn={ibn(l)} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
