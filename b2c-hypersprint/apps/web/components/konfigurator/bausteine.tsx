/** Kleine Bausteine des Konfigurators mit den Klassen des Offering Studio (qb, seg, opts, box, ux-inline-note …). */
import type { ReactNode } from 'react';

export const BILD = {
  haus: '/eyond-home/konfig-haus.png',
  pv: '/eyond-home/konfig-pv.png',
  speicher: '/eyond-home/konfig-speicher.png',
  auto: '/eyond-home/konfig-auto.png',
  em: '/eyond-home/konfig-energiemanager.png',
  tarif: '/eyond-home/konfig-tarif.png',
  wallbox: '/eyond-home/konfig-wallbox.png',
} as const;

const svg = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export const Icon = {
  pin: <svg {...svg} strokeWidth="1.8"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  check: <svg {...svg} strokeWidth="2.4"><path d="M20 6 9 17l-5-5" /></svg>,
  info: <svg {...svg} strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>,
  person: <svg {...svg} strokeWidth="1.8"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>,
  heat: <svg {...svg} strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="3" /><circle cx="9" cy="12" r="3.5" /><path d="M9 8.5v7M5.5 12h7M15.5 9.5h2.5M15.5 12h2.5M15.5 14.5h2.5" /></svg>,
  meter: <svg {...svg} strokeWidth="1.6"><rect x="5" y="3" width="14" height="18" rx="3" /><rect x="8" y="6.5" width="8" height="4" rx="1" /><path d="M9 15h.01M12 15h.01M15 15h.01M9 18h6" /></svg>,
  chev: <svg {...svg} strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>,
  back: <svg {...svg} strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>,
  edit: <svg {...svg} strokeWidth="1.8"><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="m13.5 6.5 4 4" /></svg>,
};

export function Tag({ art, children }: { art: string; children: ReactNode }) {
  return <span className={`badge ${art}`}>{children}</span>;
}

/** Frageblock mit Überschrift; Pflichtangaben tragen kein eigenes Schild (Feedback 03.12.2026), nur `optional` wird gekennzeichnet. */
export function Block({ titel, hinweis, optional, cls, children }: {
  titel?: string; hinweis?: ReactNode; optional?: boolean; cls?: string; children: ReactNode;
}) {
  return (
    <section className={`qb${cls ? ` ${cls}` : ''}`}>
      {titel ? (
        <div className="qb-h"><h3>{titel}</h3>
          {optional ? <span className="tag-opt">Optional</span> : null}
        </div>
      ) : null}
      {hinweis ? <p className="ux-helper">{hinweis}</p> : null}
      {children}
    </section>
  );
}

/** Meldung am Feld, wenn nach „Weiter“ eine Pflichtangabe fehlt. */
export function FeldFehler({ id, children }: { id: string; children: ReactNode }) {
  return <p className="kf-fehler" id={id} role="alert">{children}</p>;
}

export interface SegOption<T> { wert: T; text: ReactNode; icon?: ReactNode; sub?: string }

/** Einzelauswahl als Knopfreihe (`.seg`). */
export function Seg<T extends string | number>({ optionen, aktiv, onWahl, cls, label }: {
  optionen: SegOption<T>[]; aktiv: T | null; onWahl: (w: T) => void; cls?: string; label?: string;
}) {
  return (
    <div className={`seg${cls ? ` ${cls}` : ''}`} role="group" aria-label={label}>
      {optionen.map((o) => (
        <button key={String(o.wert)} type="button" aria-pressed={aktiv === o.wert} onClick={() => onWahl(o.wert)}>
          {o.icon ? <span className="seg-ic">{o.icon}</span> : null}
          <span className="seg-t">{o.text}{o.sub ? <small>{o.sub}</small> : null}</span>
        </button>
      ))}
    </div>
  );
}

export interface Wahl<T> { wert: T; titel: string; text: string; bild?: string; icon?: ReactNode; gedimmt?: boolean }

/** Große Auswahlkarten (`.opts`), kompakt im Setup-Editor als Knopfreihe. */
export function Auswahl<T extends string>({ optionen, aktiv, onWahl, kompakt }: { optionen: Wahl<T>[]; aktiv: T | null; onWahl: (w: T) => void; kompakt?: boolean }) {
  if (kompakt) return <Seg cls="seg-fit" optionen={optionen.map((o) => ({ wert: o.wert, text: o.titel }))} aktiv={aktiv} onWahl={onWahl} />;
  return (
    <div className="opts" role="group">
      {optionen.map((o) => (
        <button key={o.wert} type="button" className="opt" aria-pressed={aktiv === o.wert} onClick={() => onWahl(o.wert)}>
          <span className="radio" aria-hidden="true" />
          {o.bild ? <img src={o.bild} alt="" className={o.gedimmt ? 'dim' : undefined} /> : null}
          {o.icon ? <span className={`opt-ic${o.gedimmt ? ' dim' : ''}`} aria-hidden="true">{o.icon}</span> : null}
          <strong>{o.titel}</strong>
          <span className="d">{o.text}</span>
        </button>
      ))}
    </div>
  );
}

/** Schieberegler mit Wert rechts (`.box` bzw. `.rng`). */
export function Regler({ id, label, wert, anzeige, min, max, schritt, onWert, hinweis, ohneBox }: {
  id: string; label: string; wert: number; anzeige: string; min: number; max: number; schritt: number;
  onWert: (n: number) => void; hinweis?: string; ohneBox?: boolean;
}) {
  const p = ((wert - min) / (max - min)) * 100;
  const innen = (
    <>
      <div className="row"><label htmlFor={id}>{label}</label><span className="val">{anzeige}</span></div>
      <input id={id} type="range" min={min} max={max} step={schritt} value={wert} style={{ ['--p' as string]: `${p}%` }}
        onChange={(e) => onWert(parseFloat(e.target.value))} />
      {hinweis ? <small>{hinweis}</small> : null}
    </>
  );
  return <div className={ohneBox ? 'rng' : 'box'}>{innen}</div>;
}

export function Hinweis({ art, children }: { art?: 'soft' | 'soon'; children: ReactNode }) {
  return <div className={`ux-inline-note${art ? ` ${art}` : ''}`}>{Icon.info}<span>{children}</span></div>;
}

export function StatusZeile({ ok, titel, text }: { ok: boolean; titel: ReactNode; text: ReactNode }) {
  return (
    <div className={`status-line ${ok ? 'ok' : 'info'}`}>
      <span className="cx-dot">{ok ? Icon.check : Icon.info}</span>
      <div><b>{titel}</b><small>{text}</small></div>
    </div>
  );
}
