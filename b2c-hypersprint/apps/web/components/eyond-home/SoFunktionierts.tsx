'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import HomeCheckLink from './HomeCheckLink';
import { PfeilLinks, PfeilRechts } from './Icons';
import SoFunktioniertsSimulation from './SoFunktioniertsSimulation';

export const SCHRITTE = [
  { tab: 'Verbinden', t: 'Alles verbunden.', p: 'Der eyond Energiemanager verbindet PV-Anlage, Heimspeicher, Haus und Auto zu einem System.' },
  { tab: 'Sonne nutzen', t: 'Mittags tankt dein Auto Sonne.', p: 'Überschüssiger Sonnenstrom fließt automatisch ins Auto und in den Heimspeicher.' },
  { tab: 'Zurückgeben', t: 'Abends versorgt dein Auto das Haus.', p: 'Der gespeicherte Sonnenstrom fließt zurück in dein Zuhause, nie ins öffentliche Netz.' },
  { tab: 'Bonus', t: 'Flexibilität wird belohnt.', p: 'Für jede Kilowattstunde, die dein Auto zu Hause lädt, gibt es mit dem eyond Stromtarif einen Bonus als Gutschrift auf deine Stromrechnung.' },
] as const;

/**
 * „So funktioniert's“ als Eyebrow, darunter der Schritt-Titel als Überschrift, Text, Stepper (Tabs) und Pfeile;
 * rechts je Schritt ein Standbild der Bühne zur passenden Uhrzeit (nur die Stromflüsse bewegen sich).
 */
export default function SoFunktionierts() {
  const [schritt, setSchritt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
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
        <div className="how-txt">
          <p className="sys-kick how-kick" id="how-title">So funktioniert&apos;s</p>
          <div className="how-panel swap" key={schritt} id="how-panel" role="tabpanel" aria-labelledby={`how-tab-${schritt}`} aria-live="polite">
            <h2 className="h2">{s.t}</h2><p>{s.p}</p>
          </div>
          <div className="how-tabs" role="tablist" aria-label="Schritte" onKeyDown={taste}>
            {SCHRITTE.map((x, i) => (
              <button key={x.tab} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`how-tab-${i}`}
                aria-controls="how-panel" aria-selected={i === schritt} aria-label={`Schritt ${i + 1} von ${SCHRITTE.length}: ${x.tab}`}
                tabIndex={i === schritt ? 0 : -1} className={i < schritt ? 'is-done' : undefined} onClick={() => geh(i)}><i /></button>
            ))}
          </div>
          <div className="how-ctrl">
            <button type="button" className="how-arrow" aria-label="Vorheriger Schritt" disabled={schritt === 0} onClick={() => geh(schritt - 1)}><PfeilLinks /></button>
            <button type="button" className="how-arrow next" aria-label="Nächster Schritt" disabled={schritt === letzter} onClick={() => geh(schritt + 1)}><PfeilRechts groesse={20} /></button>
            <HomeCheckLink className={`btn how-cta${schritt === letzter ? ' on' : ''}`} />
          </div>
        </div>
        <div className="how-vis" id="how-vis" data-s={schritt + 1}>
          <SoFunktioniertsSimulation schritt={schritt} />
        </div>
      </div>
    </section>
  );
}
