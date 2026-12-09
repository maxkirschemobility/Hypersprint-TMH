'use client';

import { useState } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import { LADE_START, QUELLE_EYOND, SZENARIEN, upgrade, type LadeInput, type UpgradeInput } from '../../lib/tarifrechner';
import { Feld, Segment, eur, spanne, zahl } from './common';

export default function UpgradeRechner() {
  const [km, setKm] = useState(String(LADE_START.km));
  const [verbrauch, setVerbrauch] = useState(String(LADE_START.verbrauchKwhPro100km).replace('.', ','));
  const [smartMeter, setSmartMeter] = useState<LadeInput['smartMeter']>('have');
  const [auto, setAuto] = useState<UpgradeInput['auto']>('bidi');
  const [eigen, setEigen] = useState('');

  const n = zahl(eigen);
  const u = upgrade({
    lade: { km: zahl(km), verbrauchKwhPro100km: zahl(verbrauch), anteilSmart: LADE_START.anteilSmart, smartMeter },
    auto,
    mehrkostenEigen: eigen.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : null,
  });

  return (
    <div>
      <p className="notice">
        Du startest ohne bidirektionale Wallbox, mit eyond Stromtarif und Bonus, und siehst, was ein späteres Upgrade auf BiDi zusätzlich bringt.
      </p>
      <div className="tr__layout">
        <div>
          <h3>Dein Haushalt heute</h3>
          <Feld label="Fahrleistung in km pro Jahr" value={km} onChange={setKm} />
          <Feld label="Verbrauch in kWh pro 100 km" value={verbrauch} onChange={setVerbrauch} />
          <div className="bk-rows">
            <Segment label="Smart Meter" value={smartMeter} onChange={setSmartMeter}
              options={[{ value: 'have', label: 'Vorhanden oder geplant' }, { value: 'none', label: 'Nein' }]} />
            <Segment label="Elektroauto" value={auto} onChange={setAuto}
              options={[{ value: 'other', label: 'Nicht BiDi-fähig' }, { value: 'bidi', label: 'BiDi-fähig' }]} />
          </div>
          {auto === 'bidi' ? (
            <Feld label="Eigener Wert: Mehrkosten der BiDi-Wallbox gegenüber einer normalen Wallbox in € (optional)" value={eigen} onChange={setEigen} placeholder="z. B. 2000" />
          ) : null}
        </div>
        <div className="cart" aria-live="polite">
          <h3>Pro Jahr</h3>
          <ul className="tr__szenarien">
            <li data-stufe="basis"><span className="tr__szenario-name">Heute ohne BiDi</span><strong>{eur.format(Math.round(u.basis))}</strong></li>
            {u.upgrade ? SZENARIEN.map((s) => (
              <li key={s} data-stufe={s}>
                <span className="tr__szenario-name">Mit Upgrade, {s}</span>
                <strong>{spanne({ min: u.basis + u.upgrade![s].min, max: u.basis + u.upgrade![s].max })}</strong>
              </li>
            )) : null}
          </ul>
          <p className="notice">Ersparnis gegenüber einem normalen Tarif, nach Smart-Meter-Messkosten und Technikkosten. Keine Prognose.</p>
        </div>
      </div>

      <h3 className="dash__h">Stufe 1: ohne BiDi</h3>
      <p>
        Der eyond Stromtarif ({K.eyondCt} ct/kWh) mit Bonus spart beim Ladestrom gegenüber einem normalen Tarif mit {K.vergleichCt} ct/kWh etwa {eur.format(Math.round(u.basis))} im Jahr (Annahme, {QUELLE_EYOND}; der Grundpreis ist auf beiden Seiten gleich).
        Den Netzentgelt-Rabatt nach § 14a EnWG für eine steuerbare Wallbox siehst du im Rechner "Nettovorteil BiDi" unter den weiteren Effekten.
      </p>

      <h3 className="dash__h">Stufe 2: Upgrade auf BiDi</h3>
      {u.upgrade ? (
        <div className="table-wrap">
          <table className="dash__table">
            <thead><tr><th>Posten</th>{SZENARIEN.map((s) => <th key={s}>{s[0].toUpperCase() + s.slice(1)}</th>)}<th>Einordnung</th></tr></thead>
            <tbody>
              {u.upgradePosten.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.label}</strong><br /><small>{p.quelle}</small>{p.hinweis ? <><br /><small>{p.hinweis}</small></> : null}</td>
                  {SZENARIEN.map((s) => <td key={s}>{spanne(p.werte[s])}</td>)}
                  <td><span className="tag">{p.einordnung}</span></td>
                </tr>
              ))}
              <tr>
                <td><strong>Zusatz durch Upgrade</strong></td>
                {SZENARIEN.map((s) => <td key={s}><strong>{spanne(u.upgrade![s])}</strong></td>)}
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p>Ein Upgrade lohnt erst mit einem bidirektionalfähigen Auto. Mit deinem Auto bleibt es bei Stufe 1.</p>
      )}
      <p className="notice">
        Die Smart-Meter-Messkosten sind schon in Stufe 1 enthalten und werden im Upgrade nicht doppelt gerechnet.
        Die Spannen des Upgrades sind Schätzungen aus Studien und keine eyond-Werte, im mittleren Szenario liegt der Zusatz nahe null.
      </p>
    </div>
  );
}
