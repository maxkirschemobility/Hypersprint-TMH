'use client';

import { useState } from 'react';
import { STIFTE, formatTime, type FeedbackItem, type Stift } from '../../lib/feedback';
import { GERAETE, type Geraet, type SeitenGruppe } from '../../lib/heatmap';
import HeatmapBild from './HeatmapBild';
import Segmente from '../ui/Segmente';

const FILTER: { id: string; label: string; stifte: Stift[] }[] = [
  { id: 'beide', label: 'Beide', stifte: ['rot', 'gruen'] },
  { id: 'rot', label: `${STIFTE.rot.label}: ${STIFTE.rot.hinweis}`, stifte: ['rot'] },
  { id: 'gruen', label: `${STIFTE.gruen.label}: ${STIFTE.gruen.hinweis}`, stifte: ['gruen'] },
];

/** Eine Seite: Zähler, je Gerätetyp eine Heatmap; Klick zeigt die Kommentare darunter. */
export default function HeatmapSeite({ gruppe }: { gruppe: SeitenGruppe }) {
  const [filter, setFilter] = useState(FILTER[0]);
  const [offen, setOffen] = useState<Geraet | 'alle' | null>(null);
  const kommentare: FeedbackItem[] = offen === null ? [] : offen === 'alle' ? gruppe.feedbacks : gruppe.heatmaps.find((h) => h.geraet === offen)?.feedbacks ?? [];

  return (
    <article className="hm-seite">
      <header className="hm-seite__kopf">
        <h3><a href={gruppe.page}>{gruppe.page}</a></h3>
        <span className="hm-zahl hm-zahl--rot">{gruppe.rot} rot</span>
        <span className="hm-zahl hm-zahl--gruen">{gruppe.gruen} grün</span>
        <span className="hm-zahl">{gruppe.feedbacks.length} Feedback{gruppe.feedbacks.length === 1 ? '' : 's'}</span>
      </header>

      {gruppe.heatmaps.length > 0 ? (
        <>
          <Segmente beschriftung="Farben zeigen" wert={filter.id} onWahl={(id) => setFilter(FILTER.find((f) => f.id === id) ?? FILTER[0])}
            optionen={FILTER.map((f) => ({ wert: f.id, label: f.label }))} />
          <div className="hm-raster">
            {gruppe.heatmaps.map((h) => (
              <figure key={h.geraet} className={`hm-karte hm-karte--${h.geraet}`}>
                <button type="button" className="hm-karte__knopf" aria-pressed={offen === h.geraet}
                  aria-label={`Kommentare ${GERAETE[h.geraet]} zeigen`} onClick={() => setOffen(offen === h.geraet ? null : h.geraet)}>
                  <HeatmapBild hintergrund={h.hintergrund} markierungen={h.markierungen} stifte={filter.stifte} alt={`Heatmap ${gruppe.page}, ${GERAETE[h.geraet]}`} />
                </button>
                <figcaption>{GERAETE[h.geraet]} · {h.markierungen.length} Linien · {h.feedbacks.length} Feedback{h.feedbacks.length === 1 ? '' : 's'}</figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <p className="notice">Für diese Seite gibt es nur Feedback ohne Markierungsdaten.</p>
      )}

      <button type="button" className="hm-pill" aria-pressed={offen === 'alle'} onClick={() => setOffen(offen === 'alle' ? null : 'alle')}>
        Alle Kommentare der Seite ({gruppe.feedbacks.length})
      </button>

      {kommentare.length > 0 ? (
        <ul className="hm-kommentare">
          {kommentare.map((f) => (
            <li key={f.id}>
              <p className="hm-kommentare__meta">{f.name} · {formatTime(f.created_at)}</p>
              <p>{f.comment}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
