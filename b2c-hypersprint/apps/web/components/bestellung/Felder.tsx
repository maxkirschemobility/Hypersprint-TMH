import type { ReactNode } from 'react';
import Segmente from '../ui/Segmente';

export interface Wahl<V extends string> { value: V; label: string }

/** Einzelauswahl als Pills (Radiogruppe). */
export function Auswahl<V extends string>({ label, value, options, onChange, hinweis, marke }: {
  label: string; value: V | ''; options: Wahl<V>[]; onChange: (v: V) => void; hinweis?: string; marke?: boolean | string;
}) {
  const id = `bs-${label.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <div className="bs-feld">
      <span className="bs-feld__label" id={id}>{label}{marke ? <small className="bs-marke">{typeof marke === 'string' ? marke : 'aus deinen Angaben'}</small> : null}</span>
      <Segmente beschriftetVon={id} wert={value} onWahl={onChange} optionen={options.map((o) => ({ wert: o.value, label: o.label }))} />
      {hinweis ? <span className="bs-feld__hinweis">{hinweis}</span> : null}
    </div>
  );
}

export function Eingabe({ label, value, onChange, typ = 'text', modus, auto, optional, einheit }: {
  label: string; value: string; onChange: (v: string) => void; typ?: string;
  modus?: 'numeric' | 'decimal' | 'email' | 'tel'; auto?: string; optional?: boolean; einheit?: string;
}) {
  return (
    <label className="bs-feld">
      <span className="bs-feld__label">{label}{optional ? <small> (optional)</small> : null}</span>
      <span className="bs-eingabe">
        <input className="input" type={typ} inputMode={modus} autoComplete={auto} value={value} onChange={(e) => onChange(e.target.value)} />
        {einheit ? <span>{einheit}</span> : null}
      </span>
    </label>
  );
}

export function Kopf({ titel, children }: { titel: string; children?: ReactNode }) {
  return (
    <div className="bs-kopf">
      <h2>{titel}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

export const JA_NEIN = [{ value: 'ja', label: 'Ja' }, { value: 'nein', label: 'Nein' }] as const;
