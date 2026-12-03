'use client';

import { CATEGORY_LABEL, GATEWAY_LABEL, STATUS_LABEL, classify, type Device } from '../../lib/kompatibilitaet';
import Segmente from '../ui/Segmente';
import KlasseBadge from './KlasseBadge';
import {
  BUCHSTABEN_BEREICHE, bereichZaehler, imBereich, seite, sortiereAlphabetisch, type BereichId,
} from '../../lib/kompatibilitaet-liste';

/** Seitenzahlen mit Auslassungen: 1 … 4 5 6 … 12 */
function seitenZahlen(nr: number, seiten: number): (number | '…')[] {
  const s = new Set([1, seiten, nr - 1, nr, nr + 1].filter((n) => n >= 1 && n <= seiten));
  const sortiert = [...s].sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  sortiert.forEach((n, i) => { if (i && n - sortiert[i - 1] > 1) out.push('…'); out.push(n); });
  return out;
}

export default function GeraeteListe({ treffer, bereich, setBereich, seiteNr, setSeiteNr }: {
  treffer: Device[]; bereich: BereichId; setBereich: (b: BereichId) => void; seiteNr: number; setSeiteNr: (n: number) => void;
}) {
  const zaehler = bereichZaehler(treffer);
  const gefiltert = sortiereAlphabetisch(treffer.filter((d) => imBereich(d, bereich)));
  const s = seite(gefiltert, seiteNr);

  return (
    <div className="kl">
      <Segmente className="kl-bereiche" beschriftung="Anfangsbuchstabe" wert={bereich} onWahl={setBereich}
        optionen={BUCHSTABEN_BEREICHE.map((b) => ({ wert: b.id, label: b.label, zusatz: zaehler[b.id], aus: !zaehler[b.id] && b.id !== 'alle' }))} />

      <p className="notice" aria-live="polite">
        {s.von ? `${s.von}–${s.bis} von ${gefiltert.length} Geräten` : 'Keine Geräte in diesem Bereich'}
        {treffer.length !== gefiltert.length ? ` · ${treffer.length} insgesamt` : ''}
      </p>

      {s.eintraege.length ? (
        <ul className="kl-liste">
          {s.eintraege.map((d) => (
            <li key={d.id} className="kl-geraet">
              <div className="kl-geraet__kopf">
                <div>
                  <b>{d.manufacturer ? `${d.manufacturer} ` : ''}{d.model}</b>
                  {d.variants ? <small className="kl-geraet__varianten">{d.variants}</small> : null}
                </div>
                <KlasseBadge klasse={classify(d)} />
              </div>
              <div className="kl-chips">
                <span>{CATEGORY_LABEL[d.category]}</span>
                {d.connection ? <span>{d.connection}</span> : null}
                {d.gateway?.length ? <span>{d.gateway.map((x) => GATEWAY_LABEL[x]).join(', ')}</span> : null}
                <span className="kl-chips__status">{STATUS_LABEL[d.status]}</span>
              </div>
              {d.functions?.length ? <small>{d.functions.join(' · ')}</small> : null}
              {d.notes ? <small>{d.notes}</small> : null}
              {d.docUrl ? <small><a href={d.docUrl} target="_blank" rel="noreferrer">Dokumentation</a></small> : null}
            </li>
          ))}
        </ul>
      ) : null}

      {s.seiten > 1 ? (
        <nav className="kl-seiten" aria-label="Seiten">
          <button type="button" className="chip" disabled={s.nr === 1} onClick={() => setSeiteNr(s.nr - 1)} aria-label="Vorige Seite">‹</button>
          {seitenZahlen(s.nr, s.seiten).map((n, i) => n === '…'
            ? <span key={`l${i}`} className="kl-seiten__luecke" aria-hidden="true">…</span>
            : <button key={n} type="button" className="chip" aria-current={n === s.nr ? 'page' : undefined} onClick={() => setSeiteNr(n)}>{n}</button>)}
          <button type="button" className="chip" disabled={s.nr === s.seiten} onClick={() => setSeiteNr(s.nr + 1)} aria-label="Nächste Seite">›</button>
          <span className="kl-seiten__info">{`Seite ${s.nr} von ${s.seiten}`}</span>
        </nav>
      ) : null}
    </div>
  );
}
