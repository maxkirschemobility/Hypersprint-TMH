import { STIFTE, type Markierung, type Stift } from '../../lib/feedback';
import { polylinePunkte } from '../../lib/heatmap';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

/** Screenshot als Hintergrund, darüber alle Linien weich (Glow) und scharf, je Farbe eine eigene Ebene. */
export default function HeatmapBild({ hintergrund, markierungen, stifte, alt }: {
  hintergrund: string;
  markierungen: Markierung[];
  stifte: Stift[];
  alt: string;
}) {
  return (
    <div className="hm-bild">
      <img src={`${API_BASE}/api/feedback/${hintergrund}/screenshot`} alt={alt} loading="lazy" />
      {stifte.flatMap((stift) => {
        const linien = markierungen.filter((m) => m.stift === stift);
        if (linien.length === 0) return [];
        return (['glow', 'linie'] as const).map((art) => (
          <svg key={`${stift}-${art}`} className={`hm-ebene hm-ebene--${art}`} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
            {linien.map((m, i) => (
              <polyline key={i} points={polylinePunkte(m.punkte)} stroke={STIFTE[stift].farbe} fill="none"
                strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ));
      })}
    </div>
  );
}
