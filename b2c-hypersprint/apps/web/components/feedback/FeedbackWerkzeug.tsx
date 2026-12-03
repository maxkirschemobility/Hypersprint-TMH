'use client';

import { useEffect, useRef, useState } from 'react';
import { lies, schreib } from '../../lib/speicher';
import Dialog from '../ui/Dialog';
import Segmente from '../ui/Segmente';
import Toast from '../ui/Toast';
import { FEEDBACK_NAME_KEY as NAME_KEY, STIFTE, buildPayload, duenneMarkierungen, fitJpeg, uebersichtKnopfSichtbar, uebersichtNeuerTab, validateFeedback, type Stift } from '../../lib/feedback';
import { kopieFuerScreenshot } from '../../lib/regler-screenshot';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

type Phase = 'idle' | 'capturing' | 'draw' | 'form' | 'sending' | 'done';
type Stroke = { stift: Stift; punkte: { x: number; y: number }[] };

/**
 * Frei markieren auf einem eingefrorenen Screenshot der aktuellen Ansicht, dann Kommentar + Name absenden.
 * Ohne Next-Abhängigkeit, damit es auch als Widget auf den statischen Landingpages läuft.
 */
export default function FeedbackWerkzeug() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [stift, setStift] = useState<Stift>('rot');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const baseRef = useRef<HTMLCanvasElement | null>(null);
  const strokes = useRef<Stroke[]>([]);
  const current = useRef<Stroke | null>(null);
  const page = useRef('/');
  const ansicht = useRef<{ breite: number; hoehe: number; scrollY: number } | null>(null);

  const [aufUebersicht, setAufUebersicht] = useState(true);
  const [neuerTab, setNeuerTab] = useState(false);

  useEffect(() => {
    setName(lies(NAME_KEY) ?? '');
    setAufUebersicht(!uebersichtKnopfSichtbar(window.location.pathname));
    setNeuerTab(uebersichtNeuerTab(window.location.pathname));
  }, []);

  // Wenn nach dem Screenshot das Zeichenfeld erscheint, Basisbild hineinzeichnen.
  useEffect(() => {
    if (phase !== 'draw' && phase !== 'form') return;
    const c = canvasRef.current, base = baseRef.current;
    if (!c || !base) return;
    if (c.width !== base.width) { c.width = base.width; c.height = base.height; }
    redraw();
  }, [phase]);

  function redraw() {
    const c = canvasRef.current, base = baseRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !base || !ctx) return;
    ctx.drawImage(base, 0, 0);
    ctx.lineWidth = Math.max(3, c.width / 300);
    ctx.lineCap = ctx.lineJoin = 'round';
    for (const { stift: st, punkte: s } of [...strokes.current, ...(current.current ? [current.current] : [])]) {
      ctx.strokeStyle = STIFTE[st].farbe;
      ctx.beginPath();
      s.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      if (s.length === 1) ctx.lineTo(s[0].x + 0.1, s[0].y);
      ctx.stroke();
    }
  }

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * e.currentTarget.width) / r.width, y: ((e.clientY - r.top) * e.currentTarget.height) / r.height };
  }

  async function start() {
    setError(null);
    setComment('');
    strokes.current = [];
    page.current = window.location.pathname;
    ansicht.current = { breite: window.innerWidth, hoehe: window.innerHeight, scrollY: window.scrollY };
    setPhase('capturing');
    try {
      const { default: html2canvas } = await import('html2canvas-pro');
      baseRef.current = await html2canvas(document.documentElement, {
        x: window.scrollX, y: window.scrollY, width: window.innerWidth, height: window.innerHeight,
        scale: 1, useCORS: true, logging: false,
        ignoreElements: (el) => el.hasAttribute('data-feedback-ui'),
        // html2canvas malt Schieberegler sonst als Textfeld mit dem Zahlenwert und nimmt Einblend-Animationen mittendrin auf.
        onclone: (kopie) => kopieFuerScreenshot(kopie),
      });
      setPhase('draw');
    } catch {
      setError('Der Screenshot hat nicht geklappt. Versuch es bitte noch einmal.');
      setPhase('idle');
    }
  }

  async function send() {
    const msg = validateFeedback({ name, comment });
    if (msg) { setError(msg); return; }
    const c = canvasRef.current;
    const screenshot = c && fitJpeg((q) => c.toDataURL('image/jpeg', q));
    if (!c || !screenshot) { setError('Der Screenshot ist zu groß. Bitte versuch es in einem kleineren Fenster.'); return; }
    setError(null);
    setPhase('sending');
    try {
      const res = await fetch(`${API_BASE}/api/feedback`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(buildPayload({
          name, comment, page: page.current, screenshot,
          // Linien zusätzlich als Daten für die Heatmap (normiert auf die Screenshot-Größe)
          markierungen: duenneMarkierungen(strokes.current, c.width, c.height),
          ...(ansicht.current ? { ansicht: { breite: ansicht.current.breite, hoehe: ansicht.current.hoehe }, scroll_y: ansicht.current.scrollY } : {}),
        })),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      schreib(NAME_KEY, name.trim());
      setPhase('done');
    } catch (e) {
      setError(`Das Senden hat nicht geklappt (${(e as Error).message}). Dein Feedback ist noch da, versuch es nochmal.`);
      setPhase('form');
    }
  }

  function close() { baseRef.current = null; strokes.current = []; setError(null); setPhase('idle'); }

  return (
    <div data-feedback-ui>
      {phase === 'idle' || phase === 'capturing' ? (
        <div className="fb__ecke">
          {aufUebersicht ? null : <a className="btn fb__uebersicht" href="/" {...(neuerTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>Übersicht</a>}
          <button className="btn fb__toggle" type="button" onClick={start} disabled={phase === 'capturing'}>
            {phase === 'capturing' ? 'Moment …' : 'Feedback geben'}
          </button>
        </div>
      ) : null}
      {error && phase === 'idle' ? <Toast rolle="alert">{error}</Toast> : null}

      {phase === 'draw' || phase === 'form' || phase === 'sending' ? (
        <div className="fb__overlay">
          <canvas
            ref={canvasRef}
            className="fb__canvas"
            data-active={phase === 'draw'}
            aria-label="Screenshot zum Markieren"
            onPointerDown={(e) => {
              if (phase !== 'draw') return;
              e.currentTarget.setPointerCapture(e.pointerId);
              current.current = { stift, punkte: [point(e)] };
              redraw();
            }}
            onPointerMove={(e) => { if (current.current) { current.current.punkte.push(point(e)); redraw(); } }}
            onPointerUp={() => { if (current.current) { strokes.current.push(current.current); current.current = null; redraw(); } }}
          />
          {phase === 'draw' ? (
            <div className="fb__bar" role="toolbar" aria-label="Markieren">
              <span>Markiere, was dir auffällt.</span>
              <Segmente className="fb__stifte" beschriftung="Stiftfarbe" wert={stift} onWahl={setStift}
                optionen={(Object.keys(STIFTE) as Stift[]).map((k) => ({
                  wert: k, className: `fb__stift fb__stift--${k}`,
                  label: <><i style={{ background: STIFTE[k].farbe }} aria-hidden="true" />{STIFTE[k].label}: {STIFTE[k].hinweis}</>,
                }))} />
              <button className="btn" type="button" onClick={() => { strokes.current.pop(); redraw(); }}>Rückgängig</button>
              <button className="btn" type="button" onClick={() => { strokes.current = []; redraw(); }}>Alles löschen</button>
              <button className="btn" type="button" onClick={close}>Abbrechen</button>
              <button className="btn" type="button" onClick={() => setPhase('form')}>Weiter</button>
            </div>
          ) : (
            <form className="fb__form" onSubmit={(e) => { e.preventDefault(); void send(); }}>
              <h3>Dein Feedback</h3>
              <label className="field"><span>Was ist dir aufgefallen?</span>
                <textarea className="input fb__text" rows={4} value={comment} maxLength={2000} autoFocus onChange={(e) => setComment(e.target.value)} />
              </label>
              <label className="field"><span>Dein Name</span>
                <input className="input" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
              </label>
              {error ? <p role="alert" className="fb__error">{error}</p> : null}
              <div className="fb__actions">
                <button className="btn" type="button" onClick={() => { setError(null); setPhase('draw'); }} disabled={phase === 'sending'}>Zurück</button>
                <button className="btn" type="submit" disabled={phase === 'sending'}>{phase === 'sending' ? 'Sende …' : 'Absenden'}</button>
              </div>
            </form>
          )}
        </div>
      ) : null}

      <Dialog offen={phase === 'done'} onSchliessen={close} titel="Danke für dein Feedback!"
        aktionen={<button className="btn" type="button" onClick={close}>Schließen</button>}>
        <p>Wir schauen es uns an. Alle Einträge findest du unter <a href="/feedback/">Feedback</a>.</p>
      </Dialog>
    </div>
  );
}
