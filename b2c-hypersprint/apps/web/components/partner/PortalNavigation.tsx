import type { MouseEvent } from 'react';
import { PARTNERSHOP, aktuellerEintrag, navigation, unterpunkte, type PortalBereich, type ScreenId } from '../../lib/partner';
import { zielKlasse } from '../../lib/tour';
import Badge from '../ui/Badge';
import NavIcon from './NavIcon';
import { NEUER_TAB, NeuerTabHinweis } from '../ui/NeuerTabHinweis';
import './rahmen.css';

/**
 * Navigation des Portals mit Gruppen und Icons: auf Desktop als Seitenleiste, auf Tablet/Handy in der Schublade.
 * Unterpunkte erscheinen nur beim aktiven Bereich; `neu` zeigt Zähler (z. B. neue Leads) am Bereich.
 */
export function PortalNavigation({ sicht, zeige, neu = {}, kennung = 'leiste', schmal = false }: {
  sicht: ScreenId; zeige: (id: ScreenId) => void; neu?: Partial<Record<ScreenId, number>>;
  /** Präfix der IDs, damit Seitenleiste und Schublade gleichzeitig im DOM stehen dürfen. */
  kennung?: string;
  /** Eingeklappte Seitenleiste: nur Icons, Name als Tooltip, Lead-Zahl als Punkt, keine Unterpunkte. */
  schmal?: boolean;
}) {
  const { gruppen, fuss } = navigation();
  const aktuell = aktuellerEintrag(sicht);
  const klick = (id: ScreenId) => (e: MouseEvent<HTMLAnchorElement>) => { e.preventDefault(); zeige(id); };

  const punkt = (b: PortalBereich) => {
    const aktiv = aktuell?.bereich === b.id;
    const unter = schmal ? [] : unterpunkte(b, sicht);
    const zahl = neu[b.id] ?? 0;
    return (
      <li key={b.id}>
        <a href={`#${b.screens[0].id}`} onClick={klick(b.screens[0].id)}
          className={`pa-nav__punkt ${zielKlasse(b.id)}${aktiv ? ' is-aktiv' : ''}`}
          aria-current={aktiv && !aktuell?.unterpunkt ? 'page' : undefined} title={schmal ? b.titel : undefined}>
          <NavIcon name={b.icon} />
          <span className="pa-nav__text">{b.titel}</span>
          {zahl > 0 ? <Badge ton="info" className="pa-nav__zahl">{zahl}<span className="pa-sr"> neu</span></Badge> : null}
        </a>
        {unter.length ? (
          <ul className="pa-nav__unter">
            {unter.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={klick(s.id)} className="pa-nav__unterpunkt"
                  aria-current={aktuell?.unterpunkt === s.id ? 'page' : undefined}>{s.titel}</a>
              </li>
            ))}
          </ul>
        ) : null}
      </li>
    );
  };

  return (
    <nav className={`pa-nav${schmal ? ' pa-nav--schmal' : ''}`} aria-label="Portal-Navigation">
      {gruppen.map((g) => (
        <div key={g.id} className="pa-nav__gruppe">
          <h2 className="pa-nav__titel" id={`pa-${kennung}-${g.id}`}>{g.titel}</h2>
          <ul className="pa-nav__liste" aria-labelledby={`pa-${kennung}-${g.id}`}>{g.bereiche.map(punkt)}</ul>
        </div>
      ))}
      <ul className="pa-nav__liste pa-nav__extern">
        <li>
          <a href={PARTNERSHOP.href} {...NEUER_TAB} className="pa-nav__punkt" title={schmal ? PARTNERSHOP.titel : undefined}>
            <NavIcon name="shop" />
            <span className="pa-nav__text">{PARTNERSHOP.titel}</span>
            <NeuerTabHinweis />
          </a>
        </li>
      </ul>
      <ul className="pa-nav__liste pa-nav__fuss">{fuss.map(punkt)}</ul>
    </nav>
  );
}
