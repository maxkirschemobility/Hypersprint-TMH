'use client';

import { useEffect } from 'react';
import { uhrBei, type Einstellungen, type Moment, type Tag } from '../../lib/zeitraffer';
import { BuehneBei } from './Abspieler';
import { uhrzeit } from './format';

/** Pfeiltasten nur, wenn nicht gerade ein Eingabefeld (z. B. ein Regler) den Fokus hat. */
function istEingabe(ziel: EventTarget | null): boolean {
  if (!(ziel instanceof HTMLElement)) return false;
  return ziel.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(ziel.tagName);
}

/** Modus „Schritt für Schritt“: Bühne steht auf dem Moment, darunter Titel, Text, Zurück/Weiter und Fortschrittspunkte. */
export default function Schritte({ tag, e, momente, index, setIndex }: {
  tag: Tag; e: Einstellungen; momente: readonly Moment[]; index: number; setIndex: (i: number) => void;
}) {
  const letzter = momente.length - 1;
  const i = Math.min(Math.max(0, index), letzter);
  const m = momente[i];

  useEffect(() => {
    const taste = (ev: KeyboardEvent) => {
      if (ev.altKey || ev.ctrlKey || ev.metaKey || istEingabe(ev.target)) return;
      if (ev.key === 'ArrowRight' && i < letzter) { ev.preventDefault(); setIndex(i + 1); }
      if (ev.key === 'ArrowLeft' && i > 0) { ev.preventDefault(); setIndex(i - 1); }
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [i, letzter, setIndex]);

  return (
    <div className="zr-haupt zm-schritte">
      <BuehneBei tag={tag} e={e} t={m.p} />
      <div className="zm-moment" aria-live="polite">
        <span className="zm-moment__nr">Schritt {i + 1} von {momente.length}{m.p < 24 ? ` · ${uhrzeit(uhrBei(m.p))}` : ''}</span>
        <h3>{m.titel}</h3>
        <p>{m.text}</p>
      </div>
      <div className="zm-navi">
        <button type="button" className="chip" onClick={() => setIndex(i - 1)} disabled={i === 0}>Zurück</button>
        <ol className="zm-punkte" aria-label="Fortschritt">
          {momente.map((x, n) => (
            <li key={x.titel}>
              <button type="button" className="zm-punkt" aria-current={n === i ? 'step' : undefined}
                aria-label={`Schritt ${n + 1}: ${x.titel}`} onClick={() => setIndex(n)}><i /></button>
            </li>
          ))}
        </ol>
        <button type="button" className="btn" onClick={() => setIndex(i + 1)} disabled={i === letzter}>Weiter</button>
      </div>
    </div>
  );
}
