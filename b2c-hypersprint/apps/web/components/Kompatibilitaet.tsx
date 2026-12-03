'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CATEGORIES, CATEGORY_LABEL, DEVICES, GATEWAYS, GATEWAY_LABEL, KLASSE_LABEL, META, STATUSES, STATUS_LABEL,
  classifyResult, fromParams, searchDevices, toParams, type Filter,
} from '../lib/kompatibilitaet';
import type { BereichId } from '../lib/kompatibilitaet-liste';
import { bestePassung, type Erkannt, type Passung } from '../lib/typenschild';
import GeraeteListe from './kompatibilitaet/GeraeteListe';
import ErkanntKarte from './typenschild/ErkanntKarte';
import TypenschildFoto from './typenschild/TypenschildFoto';

export default function Kompatibilitaet({ compact = false, initialQuery = '' }: { compact?: boolean; initialQuery?: string }) {
  const [f, setF] = useState<Filter>({ q: initialQuery, category: '', gateway: '', status: '' });
  const [bereich, setBereich] = useState<BereichId>('alle');
  const [seiteNr, setSeiteNr] = useState(1);
  const [foto, setFoto] = useState<{ erkannt: Erkannt; passung: Passung } | null>(null);
  const oben = useRef<HTMLDivElement>(null);
  const blaettern = (n: number) => { setSeiteNr(n); oben.current?.scrollIntoView?.({ block: 'start', behavior: 'smooth' }); };

  // Teilbarer Link: URL nur auf der eigenen Seite lesen und schreiben, nicht im eingebetteten Modus.
  useEffect(() => {
    if (compact) return;
    const fromUrl = fromParams(window.location.search);
    if (toParams(fromUrl)) setF(fromUrl);
  }, [compact]);

  const ausFoto = (erkannt: Erkannt) => {
    const passung = bestePassung(DEVICES, erkannt);
    update({ q: passung.suchbegriff, category: '', gateway: '', status: '' });
    setFoto({ erkannt, passung });
  };

  const update = (patch: Partial<Filter>) => {
    const next = { ...f, ...patch };
    setF(next);
    setSeiteNr(1);
    if ('q' in patch) setBereich('alle');
    if ('q' in patch) setFoto(null);
    if (!compact) {
      const s = toParams(next);
      window.history.replaceState(null, '', s ? `?${s}` : window.location.pathname);
    }
  };

  const treffer = searchDevices(DEVICES, f);
  const gesamt = classifyResult(treffer);
  const aktiv = Boolean(f.q || f.category || f.gateway || f.status);

  return (
    <div className="compat" ref={oben}>
      {META.isMock ? <p className="notice compat-banner" role="note">Beispieldaten, nicht geprüft. Die Einträge sind ausgedacht und sagen nichts über echte Geräte.</p> : null}
      {compact ? null : (
        <p>Suche dein Gerät nach Hersteller oder Modell. Du bekommst eine von drei Antworten: kompatibel, nicht gelistet oder nicht kompatibel.</p>
      )}

      {compact ? null : <TypenschildFoto onErkannt={ausFoto} />}
      {foto ? <ErkanntKarte erkannt={foto.erkannt} passung={foto.passung} /> : null}

      <label className="field kl-suche">
        <span>Gerät suchen</span>
        <input className="input" type="search" placeholder="Hersteller oder Modell, z. B. SMA Tripower" value={f.q ?? ''}
          onChange={(e) => update({ q: e.target.value })} aria-label="Hersteller oder Modell" />
      </label>
      <div className="compat-filters">
        <label className="field">
          <span>Kategorie</span>
          <select className="input" value={f.category} onChange={(e) => update({ category: e.target.value as Filter['category'] })} aria-label="Kategorie">
            <option value="">Alle</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Gateway</span>
          <select className="input" value={f.gateway} onChange={(e) => update({ gateway: e.target.value as Filter['gateway'] })} aria-label="Gateway">
            <option value="">Alle</option>
            {GATEWAYS.map((g) => <option key={g} value={g}>{GATEWAY_LABEL[g]}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Status</span>
          <select className="input" value={f.status} onChange={(e) => update({ status: e.target.value as Filter['status'] })} aria-label="Status">
            <option value="">Alle</option>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
        </label>
      </div>

      {aktiv && !foto && !treffer.length ? (
        <p className="compat-result compat-result--nicht-gelistet" role="status">
          <strong>{KLASSE_LABEL['nicht-gelistet']}.</strong> Das heißt nicht, dass es nicht geht. Viele Geräte lassen sich trotzdem über SG Ready oder EEBus einbinden. Frag im Zweifel nach.
        </p>
      ) : null}
      {aktiv && !foto && gesamt && treffer.length ? (
        <p className={`compat-result compat-result--${gesamt}`} role="status">
          <strong>{KLASSE_LABEL[gesamt]}.</strong>{gesamt === 'nicht-gelistet' ? ' Nicht geprüft heißt nicht inkompatibel.' : ''}
        </p>
      ) : null}

      {treffer.length ? (
        <GeraeteListe treffer={treffer} bereich={bereich} setBereich={(b) => { setBereich(b); setSeiteNr(1); }} seiteNr={seiteNr} setSeiteNr={blaettern} />
      ) : null}

      {compact ? null : (
        <div className="internal">
          <h2>So liest du das Ergebnis</h2>
          <ul>
            <li>Kompatibel: Das Gerät ist geprüft oder in der Liste geführt.</li>
            <li>Nicht gelistet: Wir haben keine Aussage. Das heißt nicht, dass es nicht geht. Frag nach SG Ready oder EEBus.</li>
            <li>Nicht kompatibel: Das Gerät lässt sich nach unserem Stand nicht einbinden.</li>
          </ul>
        </div>
      )}

      <p className="notice">Quelle: {META.source}. Abgerufen: {META.retrievedAt}{META.generatedAt ? `, Stand der Liste: ${META.generatedAt.slice(0, 10)}` : ''}. Alle Angaben ohne Gewähr, maßgeblich sind die Herstellerhinweise.</p>
    </div>
  );
}
