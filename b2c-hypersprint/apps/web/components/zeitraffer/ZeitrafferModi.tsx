'use client';

import { useMemo, useState } from 'react';
import { START, bereinige, ersparnisBis, momente, simuliere, uhrBei, type AnlageWerte, type Einstellungen } from '../../lib/zeitraffer';
import Segmente from '../ui/Segmente';
import Abspieler from './Abspieler';
import { KundenCta, KundenKennzahlen } from './KundenErgebnis';
import KundenlinkDialog from './KundenlinkDialog';
import Regler from './Regler';
import Schritte from './Schritte';
import Seitenkarten from './Seitenkarten';
import { eur2, uhrzeit } from './format';
import { useWiedergabe } from './useWiedergabe';
import './zeitraffer-modi.css';

type Modus = 'simulation' | 'schritte';

const MODI = [
  { wert: 'simulation', label: 'Simulation' },
  { wert: 'schritte', label: 'Schritt für Schritt' },
] as const;

/**
 * Bidi-Zeitraffer in zwei Modi: „Simulation“ (animierter Tag) und „Schritt für Schritt“ (Schlüsselmomente).
 * Alle Zahlen sind Beispiele (lib/zeitraffer.ts). `anlage` schneidet den Tag auf die Konfiguration zu.
 * `kompakt`: ohne Regler und Seitenkarten (Konfigurator-Ergebnis). `kunde`: Ansicht aus dem Kunden-Link (/zeitraffer/).
 */
export default function ZeitrafferModi({ einstellungen, anlage, kompakt = false, kunde = false }: {
  einstellungen?: Partial<Einstellungen>;
  anlage?: AnlageWerte;
  kompakt?: boolean;
  kunde?: boolean;
}) {
  const [modus, setModus] = useState<Modus>('simulation');
  const [eigene, setEigene] = useState<Partial<Einstellungen>>({});
  const [schritt, setSchritt] = useState(0);
  const wiedergabe = useWiedergabe();

  const e = bereinige({ ...START, ...einstellungen, ...eigene, ...(anlage ? { anlage } : {}) });
  const schluessel = JSON.stringify(e);
  const { tag, liste } = useMemo(() => {
    const werte = JSON.parse(schluessel) as Einstellungen;
    const t = simuliere(werte);
    return { tag: t, liste: momente(t, werte) };
  }, [schluessel]);

  const set = <K extends keyof Einstellungen>(k: K, v: Einstellungen[K]) => setEigene((r) => ({ ...r, [k]: v }));
  const aktuellerSchritt = Math.min(schritt, liste.length - 1);
  const t = modus === 'simulation' ? wiedergabe.t : liste[aktuellerSchritt].p;

  const regler = <Regler e={e} set={set} />;
  const einstellungsKarten = kunde ? (
    <details className="kl-werte">
      <summary>Eigene Zeiten ausprobieren</summary>
      {regler}
    </details>
  ) : (
    <>
      {regler}
      <KundenlinkDialog e={e} />
    </>
  );

  const haupt = modus === 'simulation'
    ? <Abspieler tag={tag} e={e} wiedergabe={wiedergabe} />
    : <Schritte tag={tag} e={e} momente={liste} index={aktuellerSchritt} setIndex={setSchritt} />;

  return (
    <div className={`zm${kompakt ? ' zm--kompakt' : ''}`}>
      {kunde && !kompakt ? <KundenKennzahlen tag={tag} /> : null}
      <Segmente variante="leiste" className="zm-umschalter" beschriftung="Darstellung des Tages" optionen={MODI} wert={modus}
        onWahl={(w) => { wiedergabe.vonVorn(); setModus(w); }} />
      {kompakt ? (
        <div className="zm-einspaltig">
          {haupt}
          {modus === 'simulation' ? (
            <p className="zm-zaehler" aria-live="off">
              {t >= 24 ? 'Am ganzen Tag gespart' : `Gespart bis ${uhrzeit(uhrBei(t))}`}: <b>{eur2.format(ersparnisBis(tag, t))}</b>
            </p>
          ) : null}
        </div>
      ) : (
        <div className="zr-layout">
          {haupt}
          <Seitenkarten tag={tag} e={e} t={t} regler={einstellungsKarten} />
        </div>
      )}
      {kunde && !kompakt ? <KundenCta einstellungen={e} /> : null}
    </div>
  );
}
