import type { ReactNode } from 'react';
import { LEAD_YILMAZ } from '../../content/partner/leads';
import { StatusBadge, type LeadEintrag } from './LeadDetail';

/** Einstieg in die Inbetriebnahme aus dem Lead-Fluss. Nach dem Speichern steht der Lead unter „Abgeschlossene Leads“. */
export function IbnEinstieg({ start }: { start: () => void }) {
  return <button type="button" className="btn pa-btn pa-btn--hell ibn-einstieg" onClick={start}>Inbetriebnahme dokumentieren</button>;
}

/** Kompakte Karte eines laufenden oder abgeschlossenen Leads mit Status, Details und direktem Weg zum Kompatibilitäts-Check. */
export function LeadZeile({ e, details, check, ibn }: { e: LeadEintrag; details: () => void; check: () => void; ibn?: ReactNode }) {
  return (
    <li className="pa-lead-item">
      <div className="pa-zeile"><div><b>{e.name}</b><span className="pa-klein">{e.adresse ?? e.ort}</span></div><span className={`pa-pill${e.pilleTon ? ` pa-pill--${e.pilleTon}` : ''}`}>{e.pille}</span></div>
      {e.tags.length ? <div className="pa-tags">{e.tags.map((t) => <span key={t} className="pa-pill">{t}</span>)}</div> : null}
      {e.id === LEAD_YILMAZ.id ? <span className="pa-pill pa-pill--gruen">Kontaktdaten freigeschaltet</span> : null}
      <StatusBadge status={e.status} />
      <div className="pa-aktionen">
        <button type="button" className="btn pa-btn" onClick={details}>Details ansehen</button>
        <button type="button" className="btn pa-btn pa-btn--hell" onClick={check}>Kompatibilitäts-Check öffnen</button>
        {ibn}
      </div>
    </li>
  );
}
