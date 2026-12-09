'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { berechne, ganz, konfigLink, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { checkZustand, statusText, type LeadStatus } from '../../lib/lead-details';
import { ergebnisBlock } from '../../lib/leads';
import type { AnfrageDetails } from '../../lib/neue-anfragen';
import { AntwortKnoepfe } from './NeueAnfragen';
import { Druckblatt, angaben } from '../konfigurator/Druckblatt';
import { VarianteKontext } from '../konfigurator/variante';
import Badge, { type BadgeTon } from '../ui/Badge';
import { Seitenkopf } from './Seitenkopf';
import './lead-detail.css';

/** Ein Lead in „Deine Leads“, egal ob Beispiel, eigener Kunde oder Anfrage aus eyond Home. */
export interface LeadEintrag {
  id: string;
  name: string;
  ort: string;
  /** Komplette Adresse (Straße, PLZ, Ort), bei selbst eingebrachten Kunden. */
  adresse?: string;
  herkunft?: string;
  pille: string;
  pilleTon?: 'gruen' | 'gelb';
  tags: readonly string[];
  kontakt: readonly { label: string; wert: string; href?: string }[];
  status: LeadStatus;
  /** Hinterlegter Kompatibilitäts-Check (Konfigurator-Zustand, ggf. bearbeitet). */
  vorbelegung: Partial<KonfigZustand>;
  /** Projekt-ID der Inbetriebnahme. */
  ibnId: string;
}

const TON: Record<LeadStatus['art'], BadgeTon> = { neu: 'info', termin: 'hinweis', angebot: 'neutral', inbetriebnahme: 'erfolg' };

export function StatusBadge({ status }: { status: LeadStatus }) {
  return <Badge ton={TON[status.art]} className="ld-status">{statusText(status)}</Badge>;
}

/** „Ergebnis herunterladen“: das Druckblatt der Installateur-Variante, sofort ohne erneuten Durchlauf. */
function ErgebnisHerunterladen({ z, e }: { z: KonfigZustand; e: Ergebnis }) {
  // Statischer Export: Origin und Datum gibt es erst im Browser.
  const [ziel, setZiel] = useState<{ origin: string; datum: Date } | null>(null);
  useEffect(() => { setZiel({ origin: window.location.origin, datum: new Date() }); }, []);
  return (
    <>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={() => window.print()}>Ergebnis herunterladen</button>
      {ziel ? createPortal(
        <VarianteKontext.Provider value="installateur">
          <Druckblatt z={z} e={e} link={konfigLink(z, ziel.origin, 'installateur')} datum={ziel.datum} />
        </VarianteKontext.Provider>,
        document.body,
      ) : null}
    </>
  );
}

/** Zusammenfassung eines hinterlegten Kompatibilitäts-Checks: Anlage, Empfehlung und Hardware-Richtwert. */
function checkZeilen(z: KonfigZustand, e: Ergebnis): [string, string][] {
  return [
    ...angaben(z, e, false),
    ['Empfehlung', ergebnisBlock(e, []).empfehlung],
    ...(e.passtNicht ? [] : [['Hardware-Richtwert', `${ganz(e.hardware)} € UVP`] as [string, string]]),
  ];
}

/** Zusammenfassung des Kompatibilitäts-Checks aus einer Vorbelegung (z. B. Beispiel-Lead vor der Annahme). */
export function checkZusammenfassung(vorbelegung: Partial<KonfigZustand>): [string, string][] {
  const z = checkZustand(vorbelegung);
  return checkZeilen(z, berechne(z, new Date(), 'installateur'));
}

/**
 * Details einer offenen Anfrage vor der Annahme: datensparsam, ohne Nachname und Kontaktdaten,
 * dazu „Annehmen“ und „Passt nicht“.
 */
export function AnfrageDetail({ details, zurueck, annehmen, abgeben }: {
  details: AnfrageDetails; zurueck: () => void; annehmen: () => void; abgeben: () => void;
}) {
  return (
    <section className="pa-screen pa-screen--breit ld">
      <Seitenkopf screen="leads" titel={`Neue Anfrage: ${details.name}`}>
        Alles, was du für deine Entscheidung brauchst. Kontaktdaten siehst du, sobald du annimmst.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zurueck}>Zurück zu den Leads</button>
      <div className="ld-raster">
        <div className="pa-card">
          <h3>Anfrage</h3>
          <dl className="ld-liste">
            <div><dt>Name</dt><dd>{details.name}</dd></div>
            <div><dt>Ort</dt><dd>{details.ort}</dd></div>
            {details.entfernung ? <div><dt>Entfernung</dt><dd>{details.entfernung}</dd></div> : null}
            <div><dt>Vorhanden</dt><dd>{details.vorhanden}</dd></div>
            <div><dt>Wunsch</dt><dd>{details.wunsch}</dd></div>
          </dl>
          <p className="pa-klein">Kontaktdaten siehst du, sobald du annimmst.</p>
        </div>
        <div className="pa-card">
          <h3>Passt zu dir, weil</h3>
          <ul className="ld-gruende">{details.gruende.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </div>
      <div className="pa-card">
        <h3>Kompatibilitäts-Check des Kunden</h3>
        <dl className="ld-liste">
          {details.check.map(([l, w]) => <div key={l}><dt>{l}</dt><dd>{w}</dd></div>)}
        </dl>
      </div>
      <AntwortKnoepfe annehmen={annehmen} abgeben={abgeben} />
    </section>
  );
}

/** Detailansicht eines Leads: Kontakt und Ort, Status, hinterlegter Kompatibilitäts-Check mit Bearbeiten und Download. */
export function LeadDetail({ eintrag, zurueck, bearbeiten, ibn }: {
  eintrag: LeadEintrag; zurueck: () => void; bearbeiten: () => void;
  /** Einstieg in die Inbetriebnahme (nur bei laufenden Leads). */
  ibn?: ReactNode;
}) {
  const z = checkZustand(eintrag.vorbelegung);
  const e = berechne(z, new Date(), 'installateur');
  const zeilen = checkZeilen(z, e);
  return (
    <section className="pa-screen pa-screen--breit ld">
      <Seitenkopf screen="leads" titel={eintrag.name}>
        Alles zu diesem Lead: Kontakt, Status und der hinterlegte Kompatibilitäts-Check.
      </Seitenkopf>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zurueck}>Zurück zu den Leads</button>
      <div className="ld-raster">
        <div className="pa-card">
          <h3>Kontakt und Ort</h3>
          <dl className="ld-liste">
            <div><dt>Name</dt><dd>{eintrag.name}</dd></div>
            {eintrag.adresse
              ? <div><dt>Adresse</dt><dd>{eintrag.adresse}</dd></div>
              : <div><dt>Ort</dt><dd>{eintrag.ort}</dd></div>}
            {eintrag.herkunft ? <div><dt>Herkunft</dt><dd>{eintrag.herkunft}</dd></div> : null}
            {eintrag.kontakt.map((k) => <div key={k.label}><dt>{k.label}</dt><dd>{k.href ? <a href={k.href}>{k.wert}</a> : k.wert}</dd></div>)}
          </dl>
        </div>
        <div className="pa-card">
          <h3>Status</h3>
          <StatusBadge status={eintrag.status} />
          {ibn}
        </div>
      </div>
      <div className="pa-card">
        <h3>Kompatibilitäts-Check</h3>
        <dl className="ld-liste">
          {zeilen.map(([l, w]) => <div key={l}><dt>{l}</dt><dd>{w}</dd></div>)}
        </dl>
        <div className="pa-aktionen">
          <button type="button" className="btn pa-btn" onClick={bearbeiten}>Kompatibilitäts-Check bearbeiten</button>
          <ErgebnisHerunterladen z={z} e={e} />
        </div>
        <p className="pa-klein">Das Ergebnis öffnet sich als Druckansicht. Dort speicherst du es als PDF für dein Angebot.</p>
      </div>
    </section>
  );
}
