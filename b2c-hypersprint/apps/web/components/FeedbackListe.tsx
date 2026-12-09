'use client';

import { useEffect, useRef, useState } from 'react';
import { COLUMNS, NACHLADEN_MS, alsText, bildName, byColumn, formatTime, moveItem, type FeedbackItem, type FeedbackStatus } from '../lib/feedback';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export default function FeedbackListe() {
  const [items, setItems] = useState<FeedbackItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [big, setBig] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<{ status: FeedbackStatus; index: number } | null>(null);
  const colRefs = useRef<Partial<Record<FeedbackStatus, HTMLElement | null>>>({});

  function load() {
    fetch(`${API_BASE}/api/feedback`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((d: { items: FeedbackItem[] }) => { if (!ziehtRef.current) setItems(d.items); })
      .catch((e: Error) => setError(`Das Feedback konnte nicht geladen werden (${e.message}).`));
  }
  useEffect(load, []);

  // Neue Karten kommen von allein: alle 20 s nachladen, aber nicht während einer Karte gezogen wird oder der Tab im Hintergrund ist.
  const ziehtRef = useRef(false);
  ziehtRef.current = drag !== null;
  useEffect(() => {
    const t = window.setInterval(() => { if (!ziehtRef.current && document.visibilityState === 'visible') load(); }, NACHLADEN_MS);
    const sichtbar = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', sichtbar);
    return () => { window.clearInterval(t); document.removeEventListener('visibilitychange', sichtbar); };
  }, []);

  /** Optimistisch verschieben, bei Fehler den Serverstand neu laden. */
  async function move(id: string, status: FeedbackStatus, index: number) {
    if (!items) return;
    const moved = moveItem(items, id, status, index);
    setItems(moved.items);
    setError(null);
    try {
      const r = await fetch(`${API_BASE}/api/feedback/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status, position: moved.position }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
    } catch (e) {
      setError(`Das Verschieben hat nicht geklappt (${(e as Error).message}). Ich lade den Stand neu.`);
      load();
    }
  }

  /** Einfügeindex aus der Mausposition: vor der ersten Karte, deren Mitte unter dem Zeiger liegt. */
  function indexAt(status: FeedbackStatus, y: number): number {
    const cards = Array.from(colRefs.current[status]?.querySelectorAll<HTMLElement>('[data-card]') ?? []).filter((el) => el.dataset.card !== drag);
    const i = cards.findIndex((el) => { const r = el.getBoundingClientRect(); return y < r.top + r.height / 2; });
    return i === -1 ? cards.length : i;
  }

  if (error && !items) return <p role="alert">{error}</p>;
  if (!items) return <p className="notice">Lade Feedback …</p>;

  const cols = byColumn(items);

  return (
    <div>
      {error ? <p role="alert">{error}</p> : null}
      <p className="notice">Zieh Karten zwischen den Spalten oder innerhalb einer Spalte. In „Prio“ steht das Wichtigste ganz oben.</p>
      <div className="fb-board">
        {COLUMNS.map((col) => (
          <section
            key={col.id}
            ref={(el) => { colRefs.current[col.id] = el; }}
            className={`fb-col${over?.status === col.id ? ' fb-col--over' : ''}`}
            aria-label={col.label}
            onDragOver={(e) => { if (drag) { e.preventDefault(); setOver({ status: col.id, index: indexAt(col.id, e.clientY) }); } }}
            onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null); }}
            onDrop={(e) => { e.preventDefault(); if (drag && over) void move(drag, over.status, over.index); setDrag(null); setOver(null); }}
          >
            <h3>{col.label} <span className="tag">{cols[col.id].length}</span></h3>
            {cols[col.id].filter((i) => i.id !== drag).map((i, idx) => (
              <div key={i.id}>
                {over?.status === col.id && over.index === idx ? <div className="fb-drop" /> : null}
                <Card item={i} onDragStart={() => setDrag(i.id)} onDragEnd={() => { setDrag(null); setOver(null); }}
                  onOpen={() => setBig(i.id)} onMove={(s) => void move(i.id, s, 0)} />
              </div>
            ))}
            {over?.status === col.id && over.index >= cols[col.id].filter((i) => i.id !== drag).length ? <div className="fb-drop" /> : null}
          </section>
        ))}
      </div>
      {big ? (
        <div className="fb__overlay fb__overlay--plain" onClick={() => setBig(null)} role="dialog" aria-label="Screenshot">
          <img className="fb-list__big" src={`${API_BASE}/api/feedback/${big}/screenshot`} alt="Screenshot groß" />
        </div>
      ) : null}
    </div>
  );
}

function Card({ item, onDragStart, onDragEnd, onOpen, onMove }: {
  item: FeedbackItem;
  onDragStart: () => void;
  onDragEnd: () => void;
  onOpen: () => void;
  onMove: (s: FeedbackStatus) => void;
}) {
  const [kopiert, setKopiert] = useState(false);
  const bildUrl = `${API_BASE}/api/feedback/${item.id}/screenshot`;
  const kopieren = async () => {
    try { await navigator.clipboard.writeText(alsText(item)); setKopiert(true); setTimeout(() => setKopiert(false), 2000); } catch { setKopiert(false); }
  };
  /** Als Datei speichern (auch wenn die API auf einer anderen Adresse läuft); klappt das nicht, Bild im neuen Tab öffnen. */
  const laden = async () => {
    try {
      const blob = await (await fetch(bildUrl)).blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = bildName(item); a.click();
      URL.revokeObjectURL(url);
    } catch { window.open(bildUrl, '_blank', 'noopener'); }
  };
  return (
    <article className="fb-card" data-card={item.id} draggable onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <button type="button" className="fb-list__thumb" onClick={onOpen} aria-label="Screenshot vergrößern">
        <img src={`${API_BASE}/api/feedback/${item.id}/screenshot`} alt={`Screenshot von ${item.page}`} loading="lazy" draggable={false} />
      </button>
      <p className="fb-list__meta"><a href={item.page}>{item.page}</a><br />{formatTime(item.created_at)} · {item.name}</p>
      <p className="fb-list__comment">{item.comment}</p>
      <div className="fb-card__aktionen">
        <button type="button" className="chip" onClick={kopieren}>{kopiert ? 'Kopiert' : 'Text kopieren'}</button>
        <button type="button" className="chip" onClick={() => void laden()}>Bild herunterladen</button>
      </div>
      {/* Auch ohne Maus (Touch, Tastatur) verschiebbar */}
      <label className="fb-card__move">
        <span>Verschieben nach</span>
        <select value={item.status} onChange={(e) => onMove(e.target.value as FeedbackStatus)}>
          {COLUMNS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </label>
    </article>
  );
}
