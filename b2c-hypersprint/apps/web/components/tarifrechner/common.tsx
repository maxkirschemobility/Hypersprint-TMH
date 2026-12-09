import type { Spanne } from '../../lib/tarifrechner';
import Segmente from '../ui/Segmente';

export const eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
export const eur2 = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 });

export const spanne = (s: Spanne) => {
  const a = Math.round(s.min);
  const b = Math.round(s.max);
  return a === b ? eur.format(a) : `${eur.format(a)} bis ${eur.format(b)}`;
};

export const zahl = (text: string) => Number(text.replace(',', '.'));

export interface Option<V> { value: V; label: string }

export function Segment<V extends string>({ label, value, options, onChange }: {
  label: string; value: V; options: Option<V>[]; onChange: (v: V) => void;
}) {
  return (
    <div className="bk-row">
      <span className="bk-row__label" id={`lbl-${label}`}>{label}</span>
      <Segmente className="bk-row__opts" beschriftetVon={`lbl-${label}`} wert={value} onWahl={onChange}
        optionen={options.map((o) => ({ wert: o.value, label: o.label }))} />
    </div>
  );
}

export function Feld({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input className="input" inputMode="decimal" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-label={label} />
    </label>
  );
}
