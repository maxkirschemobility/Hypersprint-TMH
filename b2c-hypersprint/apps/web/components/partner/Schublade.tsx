'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import NavIcon from './NavIcon';
import './rahmen.css';

/**
 * Navigation als Schublade von links (Tablet/Handy). Eigenes Overlay statt `ui/Dialog`, weil ein modales <dialog>
 * die Feedback-Knöpfe unten rechts überdecken und sperren würde (wie bei der Tour bleiben sie bedienbar).
 * Fokusfalle, Escape und Klick auf den Hintergrund schließen; danach geht der Fokus zurück auf den Menü-Knopf.
 */
export function Schublade({ id, schliessen, children }: { id: string; schliessen: () => void; children: ReactNode }) {
  const tafel = useRef<HTMLDivElement>(null);
  /** Aktuelle Schließen-Funktion, damit der Effekt nur beim Öffnen läuft (nicht bei jedem Rendern des Portals). */
  const zu = useRef(schliessen);
  zu.current = schliessen;

  useEffect(() => {
    const vorher = document.activeElement as HTMLElement | null;
    tafel.current?.querySelector<HTMLElement>('[aria-current="page"], a, button')?.focus();
    const ueberlauf = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); zu.current(); return; }
      if (e.key !== 'Tab' || !tafel.current) return;
      const ziele = Array.from(tafel.current.querySelectorAll<HTMLElement>('a[href], button'));
      if (!ziele.length) return;
      const erstes = ziele[0], letztes = ziele[ziele.length - 1];
      const drin = tafel.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === erstes || !drin)) { e.preventDefault(); letztes.focus(); }
      else if (!e.shiftKey && (document.activeElement === letztes || !drin)) { e.preventDefault(); erstes.focus(); }
    };
    document.addEventListener('keydown', taste);
    return () => {
      document.removeEventListener('keydown', taste);
      document.body.style.overflow = ueberlauf;
      if (vorher?.isConnected) vorher.focus?.();
    };
  }, []);

  return (
    <div className="pa-schublade">
      <div className="pa-schublade__hintergrund" aria-hidden="true" onClick={schliessen} />
      <div ref={tafel} id={id} className="pa-schublade__tafel" role="dialog" aria-modal="true" aria-label="Menü">
        <div className="pa-schublade__kopf">
          <b>Installateur-Portal</b>
          <button type="button" className="pa-iconknopf" aria-label="Menü schließen" onClick={schliessen}><NavIcon name="schliessen" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
