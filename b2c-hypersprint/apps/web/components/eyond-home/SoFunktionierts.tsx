'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { SO_FUNKTIONIERTS_SVG } from './grafiken';
import { PfeilLinks, PfeilRechts } from './Icons';

export const SCHRITTE = [
  { tab: 'Verbinden', t: 'Alles verbunden.', p: 'Der eyond Energiemanager verbindet PV-Anlage, Heimspeicher, Haus und Auto zu einem System.' },
  { tab: 'Sonne nutzen', t: 'Mittags tankt dein Auto Sonne.', p: 'Überschüssiger Sonnenstrom fließt automatisch ins Auto und in den Heimspeicher.' },
  { tab: 'Zurückgeben', t: 'Abends versorgt dein Auto das Haus.', p: 'Der gespeicherte Sonnenstrom fließt zurück in dein Zuhause, nie ins öffentliche Netz.' },
  { tab: 'Bonus', t: 'Flexibilität wird belohnt.', p: 'Für jede Kilowattstunde, die dein Auto zu Hause lädt, gibt es mit dem eyond Stromtarif einen Bonus als Gutschrift auf deine Stromrechnung.' },
] as const;

/** Markierungen im Schaubild für Schritt 1: Position Label (%), Versatz Ring (px), Name. */
const SPOTS: [number, number, number, number, string][] = [
  [37.21, 57.26, -97.9, 139.5, 'eyond Energiemanager'], [38.51, 41.83, -84.9, 13.0, 'PV-Anlage'],
  [30.03, 53.41, -169.7, 108.0, 'Haushalt'], [43.1, 65.79, -39.0, 209.5, 'Heimspeicher'],
  [55.05, 59.45, 80.5, 157.5, 'ChargeLine BiDi'], [66.05, 68.78, 190.5, 234.0, 'E-Auto'], [87.7, 41.1, 407.0, 7.0, 'Stromnetz'],
];

function useSpot(aktiv: boolean, buehne: RefObject<HTMLDivElement | null>) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!aktiv) return;
    setI(0);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % SPOTS.length), 2000);
    return () => window.clearInterval(t);
  }, [aktiv]);
  const spot = SPOTS[i];
  useEffect(() => {
    const ring = buehne.current?.querySelector<SVGGElement>('.i-spot');
    if (ring) ring.style.transform = `translate(${spot[2]}px,${spot[3]}px)`;
  }, [spot, buehne]);
  return spot;
}

/** „So funktioniert's“: vier Schritte als Tabs mit animiertem Schaubild. */
export default function SoFunktionierts() {
  const [schritt, setSchritt] = useState(0);
  const buehne = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const spot = useSpot(schritt === 0, buehne);
  const letzter = SCHRITTE.length - 1;

  const geh = (i: number, fokus = false) => {
    const n = Math.max(0, Math.min(letzter, i));
    setSchritt(n);
    if (fokus) tabs.current[n]?.focus();
  };
  const taste = (e: KeyboardEvent) => {
    const ziel = { ArrowRight: schritt + 1, ArrowLeft: schritt - 1, Home: 0, End: letzter }[e.key];
    if (ziel === undefined) return;
    e.preventDefault();
    geh(ziel, true);
  };
  const s = SCHRITTE[schritt];

  return (
    <section className="screen how" id="so-funktionierts" aria-labelledby="how-title">
      <div className="wrap how-grid">
        <h2 className="h2 how-head" id="how-title">So funktioniert&apos;s</h2>
        <div className="how-txt">
          <div className="how-tabs" role="tablist" aria-label="Schritte" onKeyDown={taste}>
            {SCHRITTE.map((x, i) => (
              <button key={x.tab} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`how-tab-${i}`}
                aria-controls="how-panel" aria-selected={i === schritt} aria-label={`Schritt ${i + 1}: ${x.tab}`}
                tabIndex={i === schritt ? 0 : -1} className={i < schritt ? 'is-done' : undefined} onClick={() => geh(i)}><i /></button>
            ))}
          </div>
          <div className="how-panel swap" key={schritt} id="how-panel" role="tabpanel" aria-labelledby={`how-tab-${schritt}`} aria-live="polite">
            <span className="k">0{schritt + 1} / 0{SCHRITTE.length}</span><h3>{s.t}</h3><p>{s.p}</p>
          </div>
          <div className="how-ctrl">
            <button type="button" className="how-arrow" aria-label="Vorheriger Schritt" disabled={schritt === 0} onClick={() => geh(schritt - 1)}><PfeilLinks /></button>
            <button type="button" className="how-arrow next" aria-label="Nächster Schritt" disabled={schritt === letzter} onClick={() => geh(schritt + 1)}><PfeilRechts groesse={20} /></button>
            <a className={`btn how-cta${schritt === letzter ? ' on' : ''}`} href="#konfigurator">Jetzt berechnen</a>
          </div>
        </div>
        <div className="how-vis" id="how-vis" data-s={schritt + 1}>
          <div className="how-stage" ref={buehne}>
            <div className="eh-svg" dangerouslySetInnerHTML={{ __html: SO_FUNKTIONIERTS_SVG }} />
            <div className="hw-spot" aria-hidden="true" style={{ left: `${spot[0]}%`, top: `${spot[1]}%` }}>{spot[4]}</div>
            <div className="hw-bonus" aria-hidden="true"><span className="hw-coin">+</span><span><b>Bonus als Gutschrift</b><small>auf deiner Stromrechnung</small></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
