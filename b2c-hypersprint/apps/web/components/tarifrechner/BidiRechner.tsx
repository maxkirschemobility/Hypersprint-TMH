'use client';

import { useState } from 'react';
import {
  SZENARIEN, START_INPUT, bonusVergleich, fehlt, posten, summe, zusaetze, v2gMoeglich,
  type TarifInput,
} from '../../lib/tarifrechner';
import { Segment, eur, spanne, zahl } from './common';

export default function BidiRechner() {
  const [input, setInput] = useState<TarifInput>(START_INPUT);
  const [mehrkostenText, setMehrkostenText] = useState('');
  const [stunden, setStunden] = useState('12');
  const [entlade, setEntlade] = useState('0');

  const set = <K extends keyof TarifInput>(k: K, v: TarifInput[K]) => setInput((i) => ({ ...i, [k]: v }));
  const onMehrkosten = (text: string) => {
    setMehrkostenText(text);
    const n = Number(text.replace(',', '.'));
    set('mehrkostenEigen', text.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null);
  };

  const ps = posten(input);
  const total = summe(ps);
  const moeglich = v2gMoeglich(input);
  const fehlend = fehlt(input);
  const zus = zusaetze(input);
  const bonus = bonusVergleich(zahl(stunden), zahl(entlade));

  return (
    <div className="tr">
      <div className="tr__layout">
        <div>
          <h3>Dein Haushalt</h3>
          <div className="bk-rows">
            <Segment label="Smart Meter" value={input.smartMeter} onChange={(v) => set('smartMeter', v)}
              options={[{ value: 'have', label: 'Vorhanden oder geplant' }, { value: 'none', label: 'Nein' }]} />
            <Segment label="Elektroauto" value={input.auto} onChange={(v) => set('auto', v)}
              options={[{ value: 'none', label: 'Keins' }, { value: 'other', label: 'Ja, nicht BiDi-fähig' }, { value: 'bidi', label: 'Ja, BiDi-fähig' }]} />
            <Segment label="Wallbox" value={input.wallbox} onChange={(v) => set('wallbox', v)}
              options={[
                { value: 'none', label: 'Keine' }, { value: 'ac', label: 'Normale Wallbox' },
                { value: 'bidi-have', label: 'BiDi vorhanden' }, { value: 'bidi-want', label: 'BiDi kaufen' },
              ]} />
          </div>
          {input.wallbox === 'bidi-want' ? (
            <label className="field" style={{ marginTop: 20 }}>
              <span>Eigener Wert: Mehrkosten der BiDi-Wallbox gegenüber einer normalen Wallbox in € (optional)</span>
              <input className="input" inputMode="decimal" placeholder="z. B. 2000" value={mehrkostenText} onChange={(e) => onMehrkosten(e.target.value)} />
            </label>
          ) : null}
          <p className="notice">Ohne eigenen Wert rechnen wir mit den Spannen der Studien.</p>
        </div>

        <div className="cart" aria-live="polite">
          <h3>Nettovorteil pro Jahr</h3>
          {moeglich ? (
            <ul className="tr__szenarien">
              {SZENARIEN.map((s) => (
                <li key={s} data-szenario={s}>
                  <span className="tr__szenario-name">{s[0].toUpperCase() + s.slice(1)}</span>
                  <strong>{spanne(total[s])}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Für Vorteile aus bidirektionalem Laden fehlt noch: {fehlend.join(', ')}.
              Unten findest du, was auch ohne V2G möglich ist.
            </p>
          )}
          <p className="notice">Eine Rechnung mit Spannen aus Studien, keine Prognose und kein Angebot.</p>
        </div>
      </div>

      {moeglich ? (
        <>
          <h3 className="dash__h">So kommen die Zahlen zustande</h3>
          <div className="table-wrap">
            <table className="dash__table">
              <thead>
                <tr><th>Posten</th>{SZENARIEN.map((s) => <th key={s}>{s[0].toUpperCase() + s.slice(1)}</th>)}<th>Einordnung</th></tr>
              </thead>
              <tbody>
                {ps.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.label}</strong>
                      <br /><small>{p.quelle}</small>
                      {p.hinweis ? <><br /><small>{p.hinweis}</small></> : null}
                    </td>
                    {SZENARIEN.map((s) => <td key={s}>{spanne(p.werte[s])}</td>)}
                    <td><span className="tag">{p.einordnung}</span></td>
                  </tr>
                ))}
                <tr>
                  <td><strong>Summe</strong></td>
                  {SZENARIEN.map((s) => <td key={s}><strong>{spanne(total[s])}</strong></td>)}
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
          <p className="notice">
            Im mittleren Szenario liegt der Nettovorteil nach Technikkosten nahe null. Ein belegter Gesamtwert nach Netzentgelten, Steuern,
            Wirkungsgradverlusten und Batterieverschleiß für einen typischen Haushalt liegt uns nicht vor. Den Verschleiß rechnen wir nicht in Euro.
          </p>
        </>
      ) : null}

      <h3 className="dash__h">Weitere Effekte, nicht in der Summe</h3>
      <p className="notice">Diese Effekte überschneiden sich oder hängen nicht an bidirektionalem Laden. Deshalb addieren wir sie nicht.</p>
      <div className="table-wrap">
        <table className="dash__table">
          <thead><tr><th>Effekt</th><th>Spanne pro Jahr</th><th>Einordnung</th></tr></thead>
          <tbody>
            {zus.map((z) => (
              <tr key={z.id}>
                <td><strong>{z.label}</strong><br /><small>{z.quelle}</small><br /><small>{z.hinweis}</small></td>
                <td>{spanne(z.spanne)}</td>
                <td><span className="tag">{z.einordnung}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="dash__h">Ansteckbonus am Markt</h3>
      <p className="notice">
        Bonus ist nicht gleich Nettovorteil: Dem Bonus stehen Stromkosten, Wirkungsgradverluste und Verschleiß gegenüber. Alle Angaben sind Herstellerangaben.
        Der Rückfluss in Jahren teilt den Wallbox-Preis durch Bonus plus Rückspeisung und lässt Installation, Stromkosten und Verluste weg.
      </p>
      <label className="field">
        <span>Wie viele Stunden pro Tag ist das Auto angesteckt (als Puffer fürs Netz)?</span>
        <input className="input" inputMode="decimal" value={stunden} onChange={(e) => setStunden(e.target.value)} aria-label="Stunden angesteckt pro Tag" />
      </label>
      <label className="field">
        <span>Wie viele kWh gibst du im Jahr zurück? (E.ON zahlt 40 ct je kWh, Wert von dir, wir kennen keinen Durchschnitt)</span>
        <input className="input" inputMode="decimal" value={entlade} onChange={(e) => setEntlade(e.target.value)} aria-label="Zurückgespeiste kWh pro Jahr" />
      </label>
      <div className="table-wrap">
        <table className="dash__table">
          <thead><tr><th>Anbieter</th><th>Ansteckbonus</th><th>Rückspeisung</th><th>Wallbox</th><th>Rückfluss in Jahren</th><th>Bedingungen</th></tr></thead>
          <tbody>
            {bonus.map((b) => (
              <tr key={b.id} data-bonus={b.id}>
                <td><strong>{b.anbieter}</strong><br /><small>{b.quelle}</small></td>
                <td>{eur.format(b.betrag)}</td>
                <td>{b.rueckspeisungCt ? eur.format(b.rueckspeisung) : 'keine'}</td>
                <td>{b.wallboxEuro ? <>{eur.format(b.wallboxEuro)}<br /><small>{b.wallboxHinweis}</small></> : 'k. A.'}</td>
                <td>{b.amortisationJahre != null ? b.amortisationJahre.toFixed(1).replace('.', ',') : 'k. A.'}</td>
                <td>{b.bedingung}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
