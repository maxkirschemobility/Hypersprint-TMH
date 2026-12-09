import type { MouseEvent } from 'react';
import { PROZESSE, SO_LAEUFTS, type Prozess } from '../../content/partner/prozesse';
import type { ProzessId, ScreenId } from '../../lib/partner';
import { AKTEUR_LABEL, nachbarn, zielHref, type Akteur, type SchrittZiel } from '../../lib/prozesse';
import Badge, { type BadgeTon } from '../ui/Badge';
import { NEUER_TAB, NeuerTabHinweis } from '../ui/NeuerTabHinweis';
import NavIcon from './NavIcon';
import { Seitenkopf } from './Seitenkopf';
import './prozesse.css';

const AKTEUR_TON: Readonly<Record<Akteur, BadgeTon>> = { du: 'info', kunde: 'neutral', eyond: 'hinweis' };

/** Zeile „Wie wirst du informiert?“ mit Glocke; der Stand im Prototyp steht dezent darunter. */
function Info({ info }: { info: Prozess['info'] }) {
  return (
    <div className="pz-info">
      <span className="pz-info__glocke"><NavIcon name="glocke" size={18} /></span>
      <div>
        <b>{SO_LAEUFTS.info}</b> <span>{info.soll}</span>
        {info.prototyp ? <span className="pz-info__prototyp">{SO_LAEUFTS.prototyp}: {info.prototyp}</span> : null}
      </div>
    </div>
  );
}

/** Knopf zu einer Portal-Ansicht (Hash) oder einer Seite außerhalb. */
function ZielKnopf({ ziel, zeige, hell = true }: { ziel: SchrittZiel; zeige: (id: ScreenId) => void; hell?: boolean }) {
  const klasse = `btn pa-btn${hell ? ' pa-btn--hell' : ''}`;
  if ('screen' in ziel) {
    const klick = (e: MouseEvent<HTMLAnchorElement>) => { e.preventDefault(); zeige(ziel.screen); };
    return <a className={klasse} href={zielHref(ziel)} onClick={klick}>{ziel.label}</a>;
  }
  // Seiten außerhalb des Portals immer in neuem Tab: Anmeldung und Leads leben nur im Seitenzustand.
  return <a className={klasse} href={ziel.href} {...NEUER_TAB}>{ziel.label}<NeuerTabHinweis /></a>;
}

/** Übersicht „So läuft’s“: je Prozess eine Karte mit Titel, einem Satz und wie du informiert wirst. */
export function ProzessUebersicht({ zeige }: { zeige: (id: ScreenId) => void }) {
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="prozesse" titel={SO_LAEUFTS.titel}>{SO_LAEUFTS.satz}</Seitenkopf>
      <ol className="pz-karten">
        {PROZESSE.map((p, i) => (
          <li key={p.id} className="pa-card pz-karte">
            <div className="pz-karte__kopf">
              <span className="pa-nr" aria-hidden="true">{i + 1}</span>
              <div><h2 className="pz-karte__titel">{p.titel}</h2><span className="pa-klein">{SO_LAEUFTS.schritte(p.schritte.length)}</span></div>
            </div>
            <p>{p.satz}</p>
            <Info info={p.info} />
            <ZielKnopf ziel={{ label: SO_LAEUFTS.oeffnen, screen: p.id }} zeige={zeige} hell={false} />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Ein Prozess als nummerierte Schrittfolge (vertikale Timeline): wer, was, ggf. Knopf zur passenden Ansicht. */
export function ProzessAnsicht({ id, zeige }: { id: ProzessId; zeige: (id: ScreenId) => void }) {
  const p = PROZESSE.find((x) => x.id === id)!;
  const { zurueck, weiter } = nachbarn(id);
  const titelVon = (pid: ProzessId) => PROZESSE.find((x) => x.id === pid)!.titel;
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen={id} titel={p.titel}>{p.satz}</Seitenkopf>
      <div className="pz-ansicht">
        <Info info={p.info} />
        <ol className="pz-timeline" aria-label={`${p.titel}: ${SO_LAEUFTS.schritte(p.schritte.length)}`}>
          {p.schritte.map((s, i) => (
            <li key={s.titel} className={`pz-schritt pz-schritt--${s.wer}${s.meldung ? ' is-meldung' : ''}`}>
              <span className="pz-schritt__nr" aria-hidden="true">{i + 1}</span>
              <div className="pz-schritt__inhalt">
                <div className="pz-schritt__kopf">
                  <Badge ton={AKTEUR_TON[s.wer]}>{AKTEUR_LABEL[s.wer]}</Badge>
                  {s.meldung ? <span className="pz-schritt__glocke" title={SO_LAEUFTS.legende}><NavIcon name="glocke" size={16} /><span className="pa-sr">Hier wirst du informiert.</span></span> : null}
                </div>
                <h2 className="pz-schritt__titel"><span className="pa-sr">Schritt {i + 1}: </span>{s.titel}</h2>
                <p>{s.text}</p>
                {s.ziel ? <ZielKnopf ziel={s.ziel} zeige={zeige} /> : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="pa-klein">{SO_LAEUFTS.legende}</p>
        <div className="pa-aktionen">
          <ZielKnopf ziel={p.knopf} zeige={zeige} hell={false} />
          <ZielKnopf ziel={{ label: SO_LAEUFTS.zurueck, screen: 'prozesse' }} zeige={zeige} />
        </div>
        <nav className="pz-blaettern" aria-label="Weitere Abläufe">
          {zurueck ? <a href={`#${zurueck}`} onClick={(e) => { e.preventDefault(); zeige(zurueck); }}><span className="pa-klein">{SO_LAEUFTS.vorher}</span>‹ {titelVon(zurueck)}</a> : <span />}
          {weiter ? <a href={`#${weiter}`} className="pz-blaettern__weiter" onClick={(e) => { e.preventDefault(); zeige(weiter); }}><span className="pa-klein">{SO_LAEUFTS.naechster}</span>{titelVon(weiter)} ›</a> : null}
        </nav>
      </div>
    </section>
  );
}
