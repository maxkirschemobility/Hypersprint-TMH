'use client';

import { useEffect, useState } from 'react';
import type { FeedbackItem } from '../../lib/feedback';
import { kennzahlen, seitenGruppen } from '../../lib/heatmap';
import HeatmapSeite from './HeatmapSeite';
import './heatmap.css';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';
/** Live am Testtag: so oft holen wir neue Feedbacks nach. */
const AKTUALISIEREN_MS = 20_000;

/** Heatmap aller Markierungen, gruppiert nach Seite und Gerätetyp; lädt wie das Board über GET /api/feedback. */
export default function FeedbackHeatmap() {
  const [items, setItems] = useState<FeedbackItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stand, setStand] = useState<string | null>(null);

  useEffect(() => {
    let aktiv = true;
    const load = () =>
      fetch(`${API_BASE}/api/feedback`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
        .then((d: { items: FeedbackItem[] }) => {
          if (!aktiv) return;
          setItems(d.items);
          setError(null);
          setStand(new Date().toLocaleTimeString('de-DE', { timeStyle: 'short', timeZone: 'Europe/Berlin' }));
        })
        .catch((e: Error) => { if (aktiv) setError(`Das Feedback konnte nicht geladen werden (${e.message}).`); });
    void load();
    const t = setInterval(load, AKTUALISIEREN_MS);
    return () => { aktiv = false; clearInterval(t); };
  }, []);

  if (error && !items) return <p role="alert">{error}</p>;
  if (!items) return <p className="notice">Lade Feedback …</p>;

  const k = kennzahlen(items);
  const seiten = seitenGruppen(items);

  return (
    <div className="hm">
      {error ? <p role="alert">{error}</p> : null}
      <dl className="hm-kpis">
        <div><dt>Feedbacks</dt><dd>{k.feedbacks}</dd></div>
        <div><dt>Personen</dt><dd>{k.personen.length}</dd></div>
        <div className="hm-kpi--rot"><dt>Rot: stört</dt><dd>{k.rot}</dd></div>
        <div className="hm-kpi--gruen"><dt>Grün: gefällt</dt><dd>{k.gruen}</dd></div>
      </dl>
      {k.personen.length > 0 ? <p className="hm-personen">{k.personen.join(', ')}</p> : null}
      <p className="notice">Aktualisiert sich alle 20 Sekunden{stand ? `, zuletzt um ${stand} Uhr` : ''}. Klick auf eine Heatmap zeigt die Kommentare dazu.</p>
      {seiten.length === 0 ? <p className="notice">Noch kein Feedback da.</p> : seiten.map((s) => <HeatmapSeite key={s.page} gruppe={s} />)}
    </div>
  );
}
