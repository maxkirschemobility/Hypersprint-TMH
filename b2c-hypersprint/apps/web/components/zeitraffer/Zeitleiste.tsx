import { PREIS_SCHWELLE_CT, type Stunde } from '../../lib/zeitraffer';
import './zeitraffer-preis.css';

const BREITE = 40;
const HOEHE = 110;
const MAX_CT = 50;

function farbe(s: Stunde): string {
  if (!s.zuhause) return 'var(--zr-weg)';
  if (s.entladenKw > 0) return 'var(--zr-bidi)';
  if (s.ladenKw > 0) return s.quelle === 'pv' ? 'var(--zr-pv)' : 'var(--zr-netz)';
  return 'var(--zr-ruhe)';
}

const SCHWELLE_Y = HOEHE - (PREIS_SCHWELLE_CT / MAX_CT) * HOEHE;

/**
 * Strompreis je Stunde als Balken (nur die Form, keine Cent-Werte), gefärbt nach dem, was das Auto in der Stunde tut.
 * Eine gestrichelte Linie trennt teuer (darüber) von günstig. Dazu die Abspielposition.
 */
export default function Zeitleiste({ stunden, t }: { stunden: Stunde[]; t: number }) {
  return (
    <div className="zr-leiste">
      <svg viewBox={`0 0 ${24 * BREITE} ${HOEHE + 24}`} role="img" aria-label="Strompreis und Laden über den Tag">
        {stunden.map((s, i) => {
          const h = (Math.min(s.preisCt, MAX_CT) / MAX_CT) * HOEHE;
          return <rect key={s.h} x={i * BREITE + 3} y={HOEHE - h} width={BREITE - 6} height={h} rx={6} fill={farbe(s)} />;
        })}
        <g className="zr-schwelle">
          <line x1={0} x2={24 * BREITE} y1={SCHWELLE_Y} y2={SCHWELLE_Y} />
          <text x={6} y={SCHWELLE_Y - 8}>teuer</text>
          <text x={6} y={SCHWELLE_Y + 20}>günstig</text>
        </g>
        {[0, 6, 12, 18, 24].map((p) => (
          <text key={p} x={Math.min(p * BREITE, 24 * BREITE - 2)} y={HOEHE + 20} fontSize={14} fill="#5b5b5b"
            textAnchor={p === 0 ? 'start' : p === 24 ? 'end' : 'middle'}>{(stunden[0].h + p) % 24} Uhr</text>
        ))}
        <line x1={t * BREITE} x2={t * BREITE} y1={0} y2={HOEHE} stroke="#000022" strokeWidth={3} />
      </svg>
      <ul className="zr-legende">
        <li><i style={{ background: 'var(--zr-pv)' }} />Lädt mit Sonne</li>
        <li><i style={{ background: 'var(--zr-netz)' }} />Lädt günstig</li>
        <li><i style={{ background: 'var(--zr-bidi)' }} />Auto versorgt das Haus</li>
        <li><i style={{ background: 'var(--zr-weg)' }} />Unterwegs</li>
        <li><i style={{ background: 'var(--zr-ruhe)' }} />Wartet</li>
      </ul>
    </div>
  );
}
