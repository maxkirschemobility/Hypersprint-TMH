'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export interface ComboOption { name: string; tag: ReactNode }

interface Props {
  id: string;
  wert: string;
  platzhalter: string;
  label: string;
  /** Vorschläge zur aktuellen Eingabe. */
  optionen: ComboOption[];
  /** Freie Eingabe als letzte Option (z. B. „anderer Hersteller“), sonst `null`. */
  frei?: { name: string; text: ReactNode; tag: ReactNode } | null;
  onEingabe: (text: string) => void;
  onWahl: (name: string) => void;
  pflicht?: boolean;
  /** Id der Fehlermeldung am Feld, wenn nach „Weiter“ die Angabe fehlt. */
  fehlerId?: string;
}

export const lupe = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
);

/** Freitext mit Vorschlägen wie im Offering Studio (`compat`/`comboOpen`): Combobox mit Listbox, Tastatur ↓/↑/Enter/Escape. */
export default function Combobox({ id, wert, platzhalter, label, optionen, frei, onEingabe, onWahl, pflicht, fehlerId }: Props) {
  const [offen, setOffen] = useState(false);
  const [aktiv, setAktiv] = useState(-1);
  const feld = useRef<HTMLDivElement>(null);
  const eingabe = useRef<HTMLInputElement>(null);
  const listeId = `${id}-list`;
  const optionId = (i: number) => `${id}-o${i}`;

  const namen = [...optionen.map((o) => o.name), ...(frei ? [frei.name] : [])];
  const sichtbar = offen && namen.length > 0;

  const schliessen = () => { setOffen(false); setAktiv(-1); };
  const oeffnen = () => { setOffen(true); setAktiv(-1); };
  const waehle = (name: string) => { schliessen(); onWahl(name); };

  useEffect(() => {
    if (!offen) return undefined;
    const aussen = (e: PointerEvent) => { if (!feld.current?.contains(e.target as Node)) schliessen(); };
    document.addEventListener('pointerdown', aussen);
    return () => document.removeEventListener('pointerdown', aussen);
  }, [offen]);

  useEffect(() => {
    if (aktiv >= 0) document.getElementById(optionId(aktiv))?.scrollIntoView({ block: 'nearest' });
  });

  const taste = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOffen(true);
      if (!namen.length) return;
      const n = namen.length;
      setAktiv((i) => (e.key === 'ArrowDown' ? (i + 1) % n : i <= 0 ? n - 1 : i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (sichtbar && aktiv >= 0 && aktiv < namen.length) waehle(namen[aktiv]);
      else schliessen();
    } else if (e.key === 'Escape') {
      schliessen();
    }
  };

  const leeren = () => { onEingabe(''); eingabe.current?.focus(); oeffnen(); };

  return (
    <div className="cx-field" ref={feld}>
      {lupe}
      <input id={id} ref={eingabe} className="cx-input" type="text" autoComplete="off" spellCheck={false}
        role="combobox" aria-autocomplete="list" aria-expanded={sichtbar} aria-controls={listeId} aria-label={label}
        aria-activedescendant={sichtbar && aktiv >= 0 ? optionId(aktiv) : undefined}
        aria-required={pflicht || undefined} aria-invalid={fehlerId ? true : undefined} aria-describedby={fehlerId}
        placeholder={platzhalter} value={wert}
        onFocus={oeffnen} onBlur={schliessen} onKeyDown={taste}
        onChange={(e) => { onEingabe(e.target.value); oeffnen(); }} />
      {wert ? <button type="button" className="cx-clear" aria-label="Eingabe löschen" onMouseDown={(e) => e.preventDefault()} onClick={leeren}>×</button> : null}
      <ul className="cx-list" id={listeId} role="listbox" aria-label={label} hidden={!sichtbar}>
        {optionen.map((o, i) => (
          <li key={o.name} id={optionId(i)} role="option" aria-selected={aktiv === i}
            onMouseDown={(e) => { e.preventDefault(); waehle(o.name); }}>
            <span>{o.name}</span>{o.tag}
          </li>
        ))}
        {frei ? (
          <li id={optionId(optionen.length)} role="option" aria-selected={aktiv === optionen.length} className="cx-free"
            onMouseDown={(e) => { e.preventDefault(); waehle(frei.name); }}>
            <span>{frei.text}</span>{frei.tag}
          </li>
        ) : null}
      </ul>
    </div>
  );
}
