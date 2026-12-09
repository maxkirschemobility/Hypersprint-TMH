import type { CSSProperties } from 'react';
import { PARTNERSTANDORTE } from '../../content/partnerstandorte';
import { positionProzent } from '../../lib/partnerkarte';
import { BILD } from './bilder';

/** Deutschlandkarte mit hervorgehobenen Beispiel-Standorten; `aktiv` markiert den Standort der PLZ-Suche. */
export default function PartnerKarte({ aktiv }: { aktiv?: string | null }) {
  return (
    <div className="map eh-karte" role="img" aria-label={`Deutschlandkarte mit ${PARTNERSTANDORTE.length} Partnerbetrieben (Beispieldaten)`}>
      <img className="map-dots" src={BILD.partnerkarte} alt="" />
      {PARTNERSTANDORTE.map((s, i) => {
        const pos = positionProzent(s);
        const stil = { left: pos.links, top: pos.oben, '--d': `${(i % 7) * 0.45}s` } as CSSProperties;
        return (
          <span key={s.ort} className={s.ort === aktiv ? 'eh-pin aktiv' : 'eh-pin'} style={stil} aria-hidden="true">
            {s.ort === aktiv ? <span className="eh-pin-tip">{s.ort}</span> : null}
          </span>
        );
      })}
      <span className="map-note">Kartenpunkte: Beispieldaten</span>
    </div>
  );
}
