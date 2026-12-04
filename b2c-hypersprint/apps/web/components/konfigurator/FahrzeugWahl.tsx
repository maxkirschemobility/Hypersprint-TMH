'use client';

import { useState } from 'react';
import {
  HAEUFIGE_FAHRZEUGE, STATUS_LABEL, fahrzeugAusEingabe, fahrzeugStatus, fahrzeugText, fahrzeugVorschlaege, markenName,
} from '../../lib/konfigurator';
import { alsAutoZustand, type Fahrzeugwahl } from '../../lib/kompatibilitaet/check';
import AutoBenachrichtigung from './AutoBenachrichtigung';
import { Block, Hinweis, Tag } from './bausteine';
import Combobox from './Combobox';
import { Meldung } from './GeraetCheck';
import { useTexte } from './variante';

/**
 * Fahrzeug als Freitext mit Vorschlägen (gleiche Combobox wie die Hersteller der Geräte), Mercedes-Benz-Modelle vorn;
 * im Konfigurator und im eigenständigen Kompatibilitäts-Check.
 */
export default function FahrzeugWahl({ wahl, onWahl }: { wahl: Fahrzeugwahl; onWahl: (teil: Partial<Fahrzeugwahl>) => void }) {
  const z = alsAutoZustand(wahl);
  const name = markenName(z);
  const status = fahrzeugStatus(z);
  const { fahrzeug: t, benachrichtigung } = useTexte();
  // Eigener Text nur während des Tippens; nach Auswahl oder Verlassen des Felds zeigt es die übernommene Angabe.
  const [text, setText] = useState<string | null>(null);
  const tippt = text !== null;
  const wert = text ?? fahrzeugText(wahl);
  const { vorschlaege, frei } = fahrzeugVorschlaege(wert);
  const uebernimm = (eingabe: string) => { setText(null); onWahl(fahrzeugAusEingabe(eingabe)); };
  const modellFehlt = wahl.marke === 'mercedes' && !wahl.modell;
  return (
    <Block titel="Fahrzeug" cls="qb-car" hinweis={t.hinweis}>
      <div className="cx" onBlur={() => setText(null)}>
        <Combobox id="q-fahrzeug" label="Fahrzeug" wert={wert} platzhalter={`Fahrzeug eingeben, etwa ${HAEUFIGE_FAHRZEUGE[0]}`}
          optionen={vorschlaege.map((o) => ({ name: o.name, tag: <Tag art={o.status}>{STATUS_LABEL[o.status]}</Tag> }))}
          frei={frei ? { name: frei, text: `„${frei}“ als anderes Fahrzeug übernehmen`, tag: <Tag art="check">{STATUS_LABEL.check}</Tag> } : null}
          onEingabe={(v) => { setText(v || null); onWahl(fahrzeugAusEingabe(v)); }} onWahl={uebernimm} />
        {wahl.marke || tippt ? null : (
          <div className="cx-status"><div className="cx-quick"><span>Häufig:</span>
            {HAEUFIGE_FAHRZEUGE.map((n) => <button key={n} type="button" className="cx-pick" onClick={() => uebernimm(n)}>{n}</button>)}
          </div></div>
        )}
      </div>
      {tippt ? null : (
        <div className="cx-status" aria-live="polite">
          {modellFehlt ? <Hinweis art="soft">{t.modellWaehlen}</Hinweis> : null}
          {status === 'ok' && !modellFehlt ? <Meldung ok titel={`${fahrzeugText(wahl)} wird unterstützt.`}>{t.unterstuetzt}</Meldung> : null}
          {status === 'soon' && wahl.marke === 'mercedes' ? <Hinweis art="soft">{t.modellBald}</Hinweis> : null}
          {status === 'check' ? <Hinweis art="soft">{t.modellPruefen}</Hinweis> : null}
          {status === 'soon' && wahl.marke !== 'mercedes' ? <Hinweis art="soft">{t.markeBald(name)}</Hinweis> : null}
          {status === 'no' ? <Hinweis>{t.markeNein(name)}</Hinweis> : null}
        </div>
      )}
      {/* Auto (noch) nicht freigegeben: per E-Mail informieren lassen. key setzt das Formular je Marke/Modell zurück. */}
      {benachrichtigung && !tippt && !modellFehlt && (status === 'no' || status === 'soon' || status === 'check')
        ? <AutoBenachrichtigung key={`${wahl.marke}-${wahl.modell}-${wahl.markeAndere}`} fahrzeug={name} /> : null}
    </Block>
  );
}
