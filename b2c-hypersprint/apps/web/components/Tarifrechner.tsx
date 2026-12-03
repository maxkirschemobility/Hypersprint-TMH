'use client';

import { useState } from 'react';
import BidiRechner from './tarifrechner/BidiRechner';
import HemsRechner from './tarifrechner/HemsRechner';
import LadestromRechner from './tarifrechner/LadestromRechner';
import UpgradeRechner from './tarifrechner/UpgradeRechner';
import { KONDITIONEN as K } from '../lib/konditionen';
import { QUELLE_EYOND } from '../lib/tarifrechner';
import { Segment } from './tarifrechner/common';

type Ansicht = 'ladestrom' | 'upgrade' | 'bidi' | 'hems';

export default function Tarifrechner() {
  const [ansicht, setAnsicht] = useState<Ansicht>('ladestrom');
  return (
    <div className="tr">
      <div className="bk-rows">
        <Segment label="Rechner" value={ansicht} onChange={setAnsicht}
          options={[
            { value: 'ladestrom', label: 'Ladestrom im Vergleich' },
            { value: 'upgrade', label: 'Ohne BiDi, mit Upgrade' },
            { value: 'bidi', label: 'Nettovorteil BiDi' },
            { value: 'hems', label: 'Fremd-HEMS' },
          ]} />
      </div>
      {ansicht === 'ladestrom' ? <LadestromRechner /> : null}
      {ansicht === 'upgrade' ? <UpgradeRechner /> : null}
      {ansicht === 'bidi' ? <BidiRechner /> : null}
      {ansicht === 'hems' ? <HemsRechner /> : null}

      <div className="internal">
        <h2>Grenzen dieser Rechner</h2>
        <ul>
          <li>eyond Stromtarif: {K.eyondCt} ct/kWh und {K.grundpreis} € Grundpreis im Monat, Bonus {K.bonusAutoCt} ct je zu Hause geladener kWh. Quelle: {QUELLE_EYOND}. Das sind Annahmen für den Nutzertest, nicht verhandelt.</li>
          <li>Normaler Tarif als Vergleich: {K.vergleichCt} ct/kWh und {K.vergleichGrundpreis} € Grundpreis im Monat. Der Grundpreis ist auf beiden Seiten gleich und steht deshalb nicht in den Rechnungen.</li>
          <li>Studienwerte und Angebote fremder Anbieter (Stand der Recherche 27.11.2026, Recherche 11-preislogik-b2c-angebot im Wiki) dienen nur dem Vergleich und sind keine eyond-Werte.</li>
          <li>Viele Studienwerte stammen aus Sekundärquellen und rechnen mit Strompreisen von 2021/22.</li>
          <li>Mehrere Angebote am Markt schließen PV-Haushalte aus oder beschränken sie. Ob das für unser Angebot gilt, ist offen.</li>
          <li>Die Regeln zu MiSpeL, Stromsteuer und Netzentgelten sind in Teilen noch nicht abschließend geklärt. Die Beihilfe-Genehmigung für die Pauschaloption steht aus.</li>
        </ul>
      </div>
    </div>
  );
}
