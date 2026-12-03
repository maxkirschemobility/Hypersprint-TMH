'use client';

import { MARKEN, MERCEDES_MODELLE, STATUS_LABEL, fahrzeugStatus, markenName } from '../../lib/konfigurator';
import { alsAutoZustand, type Fahrzeugwahl } from '../../lib/kompatibilitaets-check';
import AutoBenachrichtigung from './AutoBenachrichtigung';
import { Block, Hinweis, Icon, Tag } from './bausteine';
import { useTexte } from './variante';

/** Marke (bei Mercedes-Benz mit Modell) und Status wie im Offering Studio; im Konfigurator und im eigenständigen Kompatibilitäts-Check. */
export default function FahrzeugWahl({ wahl, onWahl }: { wahl: Fahrzeugwahl; onWahl: (teil: Partial<Fahrzeugwahl>) => void }) {
  const z = alsAutoZustand(wahl);
  const name = markenName(z);
  const status = fahrzeugStatus(z);
  const { fahrzeug: t, benachrichtigung } = useTexte();
  return (
    <Block titel="Fahrzeug" cls="qb-car" hinweis={t.hinweis}>
      <div className="brands" role="radiogroup" aria-label="Automarke">
        {MARKEN.map((m, i) => {
          const an = wahl.marke === m.id;
          return (
            <button key={m.id} type="button" role="radio" className={`brand${i === 0 ? ' featured' : ''}`} aria-checked={an}
              onClick={() => onWahl({ marke: m.id, modell: m.id === 'mercedes' ? wahl.modell : '' })}>
              <span className="brand-radio" aria-hidden="true" /><b>{m.name}</b><Tag art={m.status}>{STATUS_LABEL[m.status]}</Tag>
            </button>
          );
        })}
      </div>
      {wahl.marke === 'mercedes' ? (
        <>
          <div className="sel-row">
            <label htmlFor="q-carModel">Modell</label>
            <div className="sel-wrap">
              <select id="q-carModel" className="sel" value={wahl.modell} onChange={(ev) => onWahl({ modell: ev.target.value })}>
                <option value="" disabled>Modell auswählen</option>
                {([['ok', 'Heute freigegeben'], ['soon', 'Bald freigegeben'], ['check', 'Weitere']] as const).map(([s, l]) => (
                  <optgroup key={s} label={l}>
                    {MERCEDES_MODELLE.filter((m) => m.status === s).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </optgroup>
                ))}
              </select>
              {Icon.chev}
            </div>
          </div>
          {status === 'soon' ? <Hinweis art="soft">{t.modellBald}</Hinweis> : null}
          {status === 'check' ? <Hinweis art="soft">{t.modellPruefen}</Hinweis> : null}
        </>
      ) : null}
      {wahl.marke === 'other' ? (
        <div className="sel-row">
          <label htmlFor="q-brandOther">Welche Marke?</label>
          <input id="q-brandOther" className="inp txt" type="text" placeholder="Marke eingeben" value={wahl.markeAndere} onChange={(ev) => onWahl({ markeAndere: ev.target.value })} />
        </div>
      ) : null}
      {status === 'soon' && wahl.marke !== 'mercedes' ? <Hinweis art="soft">{t.markeBald(name)}</Hinweis> : null}
      {status === 'no' ? <Hinweis>{t.markeNein(name)}</Hinweis> : null}
      {/* Auto (noch) nicht freigegeben: per E-Mail informieren lassen. key setzt das Formular je Marke/Modell zurück. */}
      {benachrichtigung && (status === 'no' || status === 'soon' || status === 'check') ? <AutoBenachrichtigung key={`${wahl.marke}-${wahl.modell}`} fahrzeug={name} /> : null}
    </Block>
  );
}
