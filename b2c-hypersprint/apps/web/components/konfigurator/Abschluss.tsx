'use client';

import { ABSCHLUSS as T } from '../../content/abschluss';
import type { Abschluss as AbschlussStand } from '../../lib/abschluss';
import { ganz, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { anlageZeilen } from './InstallateurFinden';
import './abschluss.css';

/**
 * Letzte Seite des Endkunden-Konfigurators nach „Installateur finden“ bzw. „An meinen Installateur senden“: Dank,
 * die nächsten drei Schritte und das gewählte Setup. Ersetzt das Ergebnis, bis „Zurück zum Ergebnis“ gewählt wird.
 */
export default function Abschluss({ z, e, stand, onZurueck, onStart }: {
  z: KonfigZustand; e: Ergebnis; stand: AbschlussStand; onZurueck: () => void; onStart: () => void;
}) {
  const setup = anlageZeilen(z, e);
  return (
    <section className="r-sec ab" id="kf-abschluss" aria-labelledby="kf-abschluss-titel">
      <div className="ab-kopf">
        <div className="ab-text">
          <span className="eb">{T.marke[stand.art]}</span>
          <h1 id="kf-abschluss-titel" tabIndex={-1}>{T.titel}</h1>
          <p className="ab-unter">{T.unterzeile(stand.art, stand.vorname, stand.email)}</p>
        </div>
        <img className="ab-bild" src={T.bild} alt="" />
      </div>

      <div className="ab-teil">
        <h2>{T.schritteTitel}</h2>
        <ol className="steps2">
          {T.schritte[stand.art].map(([titel, text], i) => (
            <li key={titel} className={i === 0 ? 'active' : undefined}>
              <span className="sn">{i + 1}</span>
              <div><b>{titel}</b><small>{text}</small></div>
            </li>
          ))}
        </ol>
      </div>

      <div className="ab-teil ab-setup">
        <h2>{T.setupTitel}</h2>
        {e.passtNicht ? null : (
          <p className="ab-ersparnis"><b>{T.paket}</b>{e.ersparnisJahr > 0 ? <span>{T.ersparnis(ganz(e.ersparnisJahr))}</span> : null}</p>
        )}
        <dl>
          {setup.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.wert}</dd></div>)}
        </dl>
      </div>

      <p className="ux-helper ab-hinweis">{T.prototyp}</p>
      <div className="ab-aktionen">
        <button type="button" className="btn btn-ghost" onClick={onZurueck}>{T.zurueck}</button>
        <button type="button" className="btn" onClick={onStart}>{T.start}</button>
      </div>
    </section>
  );
}
