'use client';

import { useState } from 'react';
import { HEMS_FREMD, LADE_START, QUELLE_EYOND, hemsFremd, ladeangebote, type HemsInput } from '../../lib/tarifrechner';
import { Feld, Segment, eur, spanne, zahl } from './common';

export default function HemsRechner() {
  const [abo, setAbo] = useState<HemsInput['abo']>('basic');
  const [auto, setAuto] = useState<'ja' | 'nein'>('ja');
  const [km, setKm] = useState(String(LADE_START.km));
  const [verbrauch, setVerbrauch] = useState(String(LADE_START.verbrauchKwhPro100km).replace('.', ','));

  const h = hemsFremd({ abo, eAutoSteuerbar: auto === 'ja' });
  const l = ladeangebote({ km: zahl(km), verbrauchKwhPro100km: zahl(verbrauch), anteilSmart: LADE_START.anteilSmart, smartMeter: 'have' });
  const normal = l.find((x) => x.id === 'normal')!;
  const eyond = l.find((x) => x.id === 'eyond')!;
  const eyondErsparnis = normal.kosten - eyond.kosten - eyond.zusatz;

  return (
    <div>
      <p className="notice">
        Du nutzt ein HEMS eines Drittanbieters (Beispiel Solar Manager) mit einem dynamischen Stromtarif und kein eyond Home-Paket.
        Daneben steht der eyond Stromtarif mit Bonus (Annahme, {QUELLE_EYOND}), nur für den Ladestrom und ohne die Gebühr für den Energiemanager.
      </p>
      <div className="tr__layout">
        <div>
          <h3>Dein Fremd-HEMS</h3>
          <div className="bk-rows">
            <Segment label="Abo" value={abo} onChange={setAbo}
              options={[{ value: 'basic', label: 'Basic 48 €/Jahr' }, { value: 'premium', label: 'Premium 72 €/Jahr' }]} />
            <Segment label="E-Auto am HEMS" value={auto} onChange={setAuto}
              options={[{ value: 'ja', label: 'Ja, steuerbar' }, { value: 'nein', label: 'Nein' }]} />
          </div>
          {auto === 'ja' ? (
            <>
              <Feld label="Fahrleistung in km pro Jahr (für den eyond Home-Vergleich)" value={km} onChange={setKm} />
              <Feld label="Verbrauch in kWh pro 100 km" value={verbrauch} onChange={setVerbrauch} />
            </>
          ) : null}
        </div>
        <div className="cart" aria-live="polite">
          <h3>Pro Jahr</h3>
          <ul className="tr__szenarien">
            <li data-hems="fremd"><span className="tr__szenario-name">Fremd-HEMS, netto</span><strong>{spanne(h.netto)}</strong></li>
            {auto === 'ja' ? <li data-hems="eyond"><span className="tr__szenario-name">eyond Stromtarif mit Bonus</span><strong>{eur.format(Math.round(eyondErsparnis))}</strong></li> : null}
          </ul>
          <p className="notice">Beide Werte sind Rechnungen mit Spannen oder Beispielwerten, keine Prognose.</p>
        </div>
      </div>

      <h3 className="dash__h">So kommen die Zahlen zustande</h3>
      <div className="table-wrap">
        <table className="dash__table">
          <thead><tr><th>Posten</th><th>Spanne pro Jahr</th><th>Einordnung</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Nutzen dynamischer Tarif</strong><br /><small>Neon/Naturstrom-Studie (Auftraggeber ist ein Tarifanbieter)</small><br /><small>{auto === 'ja' ? 'Mit E-Auto und aktivem Lastmanagement.' : 'Ohne steuerbare Lasten.'} Unabhängige Auswertungen widersprechen sich, ob sich dynamische Tarife lohnen.</small></td>
              <td>{spanne(h.nutzen)}</td><td><span className="tag">Schätzung</span></td>
            </tr>
            <tr>
              <td><strong>HEMS-Abo</strong><br /><small>solarmanager.ch/preise, inkl. MwSt.</small></td>
              <td>{eur.format(-(abo === 'premium' ? HEMS_FREMD.aboPremium : HEMS_FREMD.aboBasis))}</td><td><span className="tag">Herstellerangabe</span></td>
            </tr>
            <tr>
              <td><strong>HEMS-Hardware, auf 10 Jahre verteilt</strong><br /><small>Controller {eur.format(HEMS_FREMD.hardware.max)} einmalig</small></td>
              <td>{spanne({ min: -HEMS_FREMD.hardware.max / 10, max: -HEMS_FREMD.hardware.min / 10 })}</td><td><span className="tag">Schätzung</span></td>
            </tr>
            <tr>
              <td><strong>Netto</strong></td><td><strong>{spanne(h.netto)}</strong></td><td />
            </tr>
          </tbody>
        </table>
      </div>
      <p className="notice">
        Nicht enthalten: Grundgebühr und Aufschlag des dynamischen Tarifs (zum Beispiel Ostrom rund 6 bis 8 € im Monat plus 2,49 ct/kWh laut Ratgebern), Installation und Smart-Meter-Entgelt.
        Ob die Studienwerte diese Kosten schon abziehen, ist nicht belegt.
      </p>
    </div>
  );
}
