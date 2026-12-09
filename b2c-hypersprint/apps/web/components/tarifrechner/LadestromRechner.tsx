'use client';

import { useState } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import { LADE_START, QUELLE_EYOND, ladeKwh, ladeangebote, type LadeInput } from '../../lib/tarifrechner';
import { Feld, Segment, eur, zahl } from './common';

export default function LadestromRechner() {
  const [km, setKm] = useState(String(LADE_START.km));
  const [verbrauch, setVerbrauch] = useState(String(LADE_START.verbrauchKwhPro100km).replace('.', ','));
  const [anteil, setAnteil] = useState(String(LADE_START.anteilSmart));
  const [smartMeter, setSmartMeter] = useState<LadeInput['smartMeter']>('have');

  const input: LadeInput = { km: zahl(km), verbrauchKwhPro100km: zahl(verbrauch), anteilSmart: zahl(anteil), smartMeter };
  const angebote = ladeangebote(input);
  const kwh = ladeKwh(input);
  const normal = angebote.find((a) => a.id === 'normal')!;

  return (
    <div>
      <p className="notice">
        Vergleich der Ladestrom-Kosten: eyond Stromtarif mit Bonus gegen einen normalen Tarif. Die eyond-Werte sind Annahmen ({QUELLE_EYOND}), der fremde Anbieter steht nur zum Vergleich daneben.
      </p>
      <div className="tr__layout">
        <div>
          <h3>Dein Laden</h3>
          <Feld label="Fahrleistung in km pro Jahr" value={km} onChange={setKm} />
          <Feld label="Verbrauch in kWh pro 100 km" value={verbrauch} onChange={setVerbrauch} />
          <Feld label="Anteil zu Hause gesteuert geladener Strom in Prozent" value={anteil} onChange={setAnteil} />
          <div className="bk-rows">
            <Segment label="Smart Meter" value={smartMeter} onChange={setSmartMeter}
              options={[{ value: 'have', label: 'Vorhanden oder geplant' }, { value: 'none', label: 'Nein' }]} />
          </div>
        </div>
        <div className="cart" aria-live="polite">
          <h3>Ladestrom pro Jahr</h3>
          <p>{Math.round(kwh).toLocaleString('de-DE')} kWh Ladebedarf</p>
          <ul className="tr__szenarien">
            {angebote.map((a) => {
              const gesamt = a.kosten + a.zusatz;
              return (
                <li key={a.id} data-angebot={a.id}>
                  <span className="tr__szenario-name">{a.anbieter}</span>
                  <strong>{eur.format(Math.round(gesamt))}</strong>
                </li>
              );
            })}
          </ul>
          <p className="notice">Ohne Grundpreise. Eine Rechnung mit Annahmen und Beispielwerten, kein Angebot.</p>
        </div>
      </div>

      <h3 className="dash__h">So kommen die Zahlen zustande</h3>
      <div className="table-wrap">
        <table className="dash__table">
          <thead><tr><th>Angebot</th><th>Arbeitspreis</th><th>Ladestrom</th><th>Smart-Meter-Messkosten</th><th>Gegenüber normalem Tarif</th><th>Einordnung</th></tr></thead>
          <tbody>
            {angebote.map((a) => {
              const diff = normal.kosten - (a.kosten + a.zusatz);
              return (
                <tr key={a.id}>
                  <td><strong>{a.anbieter}</strong><br /><small>{a.quelle}</small><br /><small>{a.hinweis}</small></td>
                  <td>{a.arbeitspreisCt.toLocaleString('de-DE', { minimumFractionDigits: 2 })} ct/kWh</td>
                  <td>{eur.format(Math.round(a.kosten))}</td>
                  <td>{a.zusatz ? eur.format(a.zusatz) : '–'}</td>
                  <td>{a.id === 'normal' ? '–' : `${diff >= 0 ? 'spart ' : 'kostet '}${eur.format(Math.abs(Math.round(diff)))}`}</td>
                  <td><span className="tag">{a.einordnung}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="notice">
        Der Grundpreis ist beim eyond Stromtarif ({K.grundpreis} € im Monat) und im Vergleich ({K.vergleichGrundpreis} € im Monat) gleich und steht deshalb nicht in der Rechnung.
        Den Bonus von {K.bonusAutoCt} ct je zu Hause geladener kWh gibt es nur mit Smart Meter. Der Einbau über Metrify ist kostenfrei, die Messkosten liegen bei {K.meterJahr} € im Jahr.
      </p>
    </div>
  );
}
