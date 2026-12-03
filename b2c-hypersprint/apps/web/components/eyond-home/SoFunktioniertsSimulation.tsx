'use client';

import { useEffect, useRef } from 'react';
import { ersparnisBis, reihenfolge, simuliere, uhrBei, type Einstellungen } from '../../lib/zeitraffer';
import { BuehneBei } from '../zeitraffer/Abspieler';
import Zeitleiste from '../zeitraffer/Zeitleiste';
import { eur2, uhrzeit } from '../zeitraffer/format';
import { useWiedergabe } from '../zeitraffer/useWiedergabe';
import './so-funktionierts-simulation.css';

/** Beispieltag ohne Konfigurator: Sommer, Auto morgens weg, mittags zurück (lädt Sonne), abends versorgt es das Haus. */
export const SIM_EINSTELLUNGEN: Einstellungen = { saison: 'sommer', unterwegs: true, abfahrt: 7, rueckkehr: 13, minAkku: 30, zielAkku: 80 };

/** Position im Tag (Stunden ab Mittag) je Slider-Schritt: Verbinden 12 Uhr, Sonne 13:30, Zurückgeben 19:30, Bonus 14:30. */
export const SIM_ZEITEN = [0, 1.5, 7.5, 2.5] as const;

const TAG = simuliere(SIM_EINSTELLUNGEN);
const STUNDEN = reihenfolge(TAG);

const reduziert = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * Tagessimulation aus dem Konfigurator-Ergebnis, zugeschnitten auf die rechte Spalte von „So funktioniert's“.
 * Läuft in Schleife (ohne bei prefers-reduced-motion); ein Schritt im Slider springt zur passenden Uhrzeit.
 */
export default function SoFunktioniertsSimulation({ schritt }: { schritt: number }) {
  const { t, laeuft, abspielen, springe } = useWiedergabe({ schleife: true, dauerS: 30 });
  const angehalten = useRef(false);

  useEffect(() => {
    springe(SIM_ZEITEN[schritt] ?? 0);
    if (!angehalten.current && !reduziert()) abspielen();
  }, [schritt, springe, abspielen]);

  const umschalten = () => {
    angehalten.current = laeuft;
    abspielen();
  };

  return (
    <div className="how-sim">
      <div className="how-sim-buehne">
        <BuehneBei tag={TAG} e={SIM_EINSTELLUNGEN} t={t} />
        <div className="hw-bonus" aria-hidden="true"><span className="hw-coin">+</span><span><b>Bonus als Gutschrift</b><small>für jede kWh, die dein Auto lädt</small></span></div>
      </div>
      <div className="how-sim-leiste">
        <button type="button" className="how-sim-knopf" onClick={umschalten} aria-label={laeuft ? 'Simulation anhalten' : 'Simulation abspielen'}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            {laeuft ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
          </svg>
        </button>
        <p className="how-sim-zaehler">
          <span>Beispieltag · gespart bis {uhrzeit(uhrBei(t))}</span>
          <b>{eur2.format(ersparnisBis(TAG, t))}</b>
        </p>
      </div>
      <Zeitleiste stunden={STUNDEN} t={t} />
    </div>
  );
}
