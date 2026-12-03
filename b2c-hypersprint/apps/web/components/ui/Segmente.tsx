'use client';

import type { ReactNode } from 'react';
import './ui.css';

export interface Segment<W extends string> {
  wert: W;
  label: ReactNode;
  /** Kleiner Zusatz hinter dem Label, z. B. eine Anzahl. */
  zusatz?: ReactNode;
  aus?: boolean;
  /** Zusätzliche Klasse für einzelne Optionen (z. B. Farbmarken). */
  className?: string;
}

/**
 * Einzelauswahl als Pill-Reihe (Radiogruppe): Bereiche, Ja/Nein, Ansicht, Filter.
 * Varianten: weiss (auf grauem Grund), grau (auf weißem Grund), leiste (zusammenhängender Umschalter).
 */
export default function Segmente<W extends string>({
  optionen, wert, onWahl, beschriftung, beschriftetVon, variante = 'grau', className = '',
}: {
  optionen: readonly Segment<W>[];
  wert: W | '' | null;
  onWahl: (w: W) => void;
  /** aria-label der Gruppe, wenn es kein sichtbares Label gibt. */
  beschriftung?: string;
  /** id eines sichtbaren Labels. */
  beschriftetVon?: string;
  variante?: 'weiss' | 'grau' | 'leiste';
  className?: string;
}) {
  return (
    <div className={`ui-segmente ui-segmente--${variante} ${className}`.trim()} role="radiogroup" aria-label={beschriftung} aria-labelledby={beschriftetVon}>
      {optionen.map((o) => (
        <button key={o.wert} type="button" role="radio" aria-checked={wert === o.wert} disabled={o.aus}
          className={`ui-segmente__option ${o.className ?? ''}`.trim()} onClick={() => onWahl(o.wert)}>
          {o.label}{o.zusatz !== undefined ? <small>{o.zusatz}</small> : null}
        </button>
      ))}
    </div>
  );
}
