'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { initialen } from '../../lib/partner';
import NavIcon from './NavIcon';
import './rahmen.css';

export interface NutzerEintrag { id: string; label: string; aktion: () => void; trenner?: boolean }

/**
 * Nutzer-Menü oben rechts im Portal-Kopf: Avatar, Name und Betrieb; das Dropdown führt zu Profil, Tour, Hilfe und Abmelden.
 * Enter/Leertaste/Pfeil runter öffnen, Pfeiltasten wandern, Escape und Klick außerhalb schließen.
 */
export function Nutzermenue({ person, betrieb, status, eintraege, startOffen = false }: {
  person: string; betrieb: string;
  /** Zeile unter dem Namen in der Kopfzeile des Dropdowns, z. B. der Partnerstatus. */
  status: string;
  eintraege: readonly NutzerEintrag[];
  /** Offen starten (für Render-Tests). */
  startOffen?: boolean;
}) {
  const [offen, setOffen] = useState(startOffen);
  const wurzel = useRef<HTMLDivElement>(null);
  const knopf = useRef<HTMLButtonElement>(null);
  const menue = useRef<HTMLDivElement>(null);
  const id = useId();

  const punkte = () => Array.from(menue.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  const schliessen = (fokusZurueck = true) => { setOffen(false); if (fokusZurueck) knopf.current?.focus(); };

  // Beim Öffnen auf den ersten Eintrag, Klick außerhalb schließt.
  useEffect(() => {
    if (!offen) return;
    punkte()[0]?.focus();
    const aussen = (e: PointerEvent) => { if (!wurzel.current?.contains(e.target as Node)) setOffen(false); };
    document.addEventListener('pointerdown', aussen);
    return () => document.removeEventListener('pointerdown', aussen);
  }, [offen]);

  const tasteKnopf = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOffen(true); }
  };
  const tasteMenue = (e: KeyboardEvent) => {
    const alle = punkte();
    const i = alle.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'Escape') { e.preventDefault(); schliessen(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); alle[(i + 1) % alle.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); alle[(i - 1 + alle.length) % alle.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); alle[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); alle[alle.length - 1]?.focus(); }
    else if (e.key === 'Tab') schliessen(false);
  };

  return (
    <div className="pa-konto" ref={wurzel}>
      <button ref={knopf} type="button" className="pa-konto__knopf" aria-haspopup="menu" aria-expanded={offen}
        aria-controls={offen ? id : undefined} aria-label={`Nutzer-Menü: ${person}, ${betrieb}`}
        onClick={() => setOffen((o) => !o)} onKeyDown={tasteKnopf}>
        <span className="pa-konto__avatar" aria-hidden="true">{initialen(person)}</span>
        <span className="pa-konto__wer" aria-hidden="true"><b>{person}</b><span>{betrieb}</span></span>
        <span className={`pa-konto__pfeil${offen ? ' is-offen' : ''}`}><NavIcon name="pfeil" size={18} /></span>
      </button>
      {offen ? (
        <div ref={menue} id={id} className="pa-konto__menue" role="menu" aria-label="Nutzer-Menü" onKeyDown={tasteMenue}>
          <div className="pa-konto__kopf" role="presentation">
            <span className="pa-konto__avatar pa-konto__avatar--gross" aria-hidden="true">{initialen(person)}</span>
            <span><b>{person}</b><span>{betrieb}</span><span className="pa-konto__status">{status}</span></span>
          </div>
          {eintraege.map((e) => (
            <div key={e.id} role="none">
              {e.trenner ? <hr className="pa-konto__trenner" /> : null}
              <button type="button" role="menuitem" tabIndex={-1} className="pa-konto__eintrag"
                onClick={() => { setOffen(false); e.aktion(); }}>{e.label}</button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
