'use client';

import { akkuBei, reihenfolge, stundeBei, uhrBei, type Einstellungen, type Tag } from '../../lib/zeitraffer';
import Buehne from './Buehne';
import Zeitleiste from './Zeitleiste';
import { uhrzeit } from './format';
import type { Wiedergabe } from './useWiedergabe';

/** Bühne an Position t, z. B. für einen Schlüsselmoment. */
export function BuehneBei({ tag, e, t, nurBuehne = false }: { tag: Tag; e: Einstellungen; t: number; nurBuehne?: boolean }) {
  return (
    <Buehne stunde={stundeBei(tag, t)} uhr={uhrBei(t)} akku={akkuBei(tag, t)} saison={e.saison} rueckkehr={e.rueckkehr}
      speicherKwh={e.anlage?.speicherKwh ?? 0} nurBuehne={nurBuehne} />
  );
}

/** Modus „Simulation“: animierte Bühne, Steuerung und Zeitleiste. */
export default function Abspieler({ tag, e, wiedergabe }: { tag: Tag; e: Einstellungen; wiedergabe: Wiedergabe }) {
  const { t, laeuft, abspielen, vonVorn, springe } = wiedergabe;
  return (
    <div className="zr-haupt">
      <BuehneBei tag={tag} e={e} t={t} />
      <div className="zr-steuerung">
        <button type="button" className="btn" onClick={abspielen}>{laeuft ? 'Pause' : t >= 24 ? 'Nochmal abspielen' : 'Tag abspielen'}</button>
        <button type="button" className="chip" onClick={vonVorn}>Von vorn</button>
        <label className="zr-scrub">
          <span className="sr-only">Uhrzeit</span>
          <input type="range" min={0} max={24} step={0.25} value={t} aria-valuetext={uhrzeit(uhrBei(t))}
            onChange={(ev) => springe(Number(ev.target.value))} />
        </label>
      </div>
      <Zeitleiste stunden={reihenfolge(tag)} t={t} />
    </div>
  );
}
