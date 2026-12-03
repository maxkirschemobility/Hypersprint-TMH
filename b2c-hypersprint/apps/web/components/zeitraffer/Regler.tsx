import { GRENZEN } from '../../lib/kundenlink';
import type { Einstellungen } from '../../lib/zeitraffer';
import { Segment } from '../tarifrechner/common';
import { uhrzeit } from './format';

function Schieber({ label, wert, anzeige, min, max, step = 1, onChange }: {
  label: string; wert: number; anzeige: string; min: number; max: number; step?: number; onChange: (n: number) => void;
}) {
  return (
    <label className="zr-schieber">
      <span>{label}<b>{anzeige}</b></span>
      <input type="range" min={min} max={max} step={step} value={wert} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export default function Regler({ e, set }: { e: Einstellungen; set: <K extends keyof Einstellungen>(k: K, v: Einstellungen[K]) => void }) {
  return (
    <div className="zr-regler">
      <Segment label="Jahreszeit" value={e.saison} onChange={(v) => set('saison', v)}
        options={[{ value: 'winter', label: 'Winter' }, { value: 'sommer', label: 'Sommer' }]} />
      <Segment label="Das Auto heute" value={e.unterwegs ? 'weg' : 'da'} onChange={(v) => set('unterwegs', v === 'weg')}
        options={[{ value: 'weg', label: 'Fährt zur Arbeit' }, { value: 'da', label: 'Bleibt zu Hause' }]} />
      <Schieber label="Abfahrt" wert={e.abfahrt} anzeige={uhrzeit(e.abfahrt)} {...GRENZEN.abfahrt} onChange={(n) => set('abfahrt', n)} />
      {e.unterwegs ? (
        <Schieber label="Rückkehr" wert={e.rueckkehr} anzeige={uhrzeit(e.rueckkehr)} {...GRENZEN.rueckkehr} onChange={(n) => set('rueckkehr', n)} />
      ) : null}
      <Schieber label="Akku bei Abfahrt mindestens" wert={e.zielAkku} anzeige={`${e.zielAkku} %`} {...GRENZEN.zielAkku} onChange={(n) => set('zielAkku', n)} />
      <Schieber label="Mindest-Akku, den das Haus nie anrührt" wert={e.minAkku} anzeige={`${e.minAkku} %`} {...GRENZEN.minAkku} onChange={(n) => set('minAkku', n)} />
    </div>
  );
}
