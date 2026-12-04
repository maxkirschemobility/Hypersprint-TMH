'use client';

import { dezimal, geld, prozent, smartMeterNoetig, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import Dialog from '../ui/Dialog';
import { Icon } from './bausteine';
import SchrittInhalt, { type Inhalt, type Setze } from './Schritte';
import { SETUP_ZEILEN } from './Setup';
import { useTexte, useVariante } from './variante';
import './angaben-anpassen.css';

/** Wichtigste Angaben zum schnellen Ändern; die Installateur-Variante rechnet ohne Tarifdaten des Kunden. */
const KUNDE: Inhalt[] = ['house', 'pv', 'speicher', 'wp', 'auto', 'tarif', 'sm'];
const INSTALLATEUR: Inhalt[] = KUNDE.filter((i) => i !== 'tarif' && i !== 'sm');

/** Knopf im Ergebnis-Kopf, öffnet den Dialog „Angaben anpassen“. */
export function AnpassenKnopf({ onOeffnen }: { onOeffnen: () => void }) {
  const t = useTexte().anpassen;
  return <button type="button" className="kf-anpassen-knopf" onClick={onOeffnen}>{Icon.edit}{t.knopf}</button>;
}

/** Live-Zeile: Autarkie, Ersparnis und Amortisation des aktuellen Ergebnisses. */
export function LiveZeile({ e }: { e: Ergebnis }) {
  const t = useTexte().anpassen;
  return (
    <div className="kf-anpassen-live" aria-live="polite">
      {e.passtNicht ? <p>{t.passtNicht}</p> : (
        <dl>
          <div><dt>Autarkie</dt><dd>{prozent(e.nachher.autarkie)}</dd></div>
          <div><dt>{e.ersparnisJahr >= 0 ? 'Ersparnis pro Jahr' : 'Mehrkosten pro Jahr'}</dt><dd>{geld(Math.abs(e.ersparnisJahr))}</dd></div>
          <div><dt>Amortisation</dt><dd>{e.amortisationJahre != null ? `${dezimal(e.amortisationJahre)} Jahre` : '–'}</dd></div>
        </dl>
      )}
    </div>
  );
}

/**
 * Dialog „Angaben anpassen“: die Schritt-Inhalte im `kompakt`-Modus, jede Änderung geht über `setze` direkt in den Zustand,
 * das Ergebnis dahinter rechnet sofort neu. Liegt im Konfigurator, damit er offen bleibt, wenn das Ergebnis umschaltet.
 */
export default function AngabenAnpassen({ z, e, setze, offen, onSchliessen }: {
  z: KonfigZustand; e: Ergebnis; setze: Setze; offen: boolean; onSchliessen: () => void;
}) {
  const t = useTexte().anpassen;
  // Smart Meter nur mit Tarifwechsel (Feedback 04.12.2026).
  const inhalte = useVariante() === 'installateur' ? INSTALLATEUR : KUNDE.filter((i) => i !== 'sm' || smartMeterNoetig(z));
  return (
    <Dialog offen={offen} onSchliessen={onSchliessen} titel={t.titel} className="kf-anpassen"
      aktionen={<button type="button" className="btn" onClick={onSchliessen}>Fertig</button>}>
      <p>{t.text}</p>
      <LiveZeile e={e} />
      {offen ? inhalte.map((inhalt) => (
        <section key={inhalt} className="kf-anpassen-teil">
          <h3>{SETUP_ZEILEN.find((x) => x.inhalt === inhalt)?.label}</h3>
          <SchrittInhalt inhalt={inhalt} z={z} e={e} setze={setze} kompakt />
        </section>
      )) : null}
    </Dialog>
  );
}
