'use client';

import { useEffect, useState } from 'react';
import { stationen, standZeile, waehleEintrag } from '../../lib/journey';
import { START_EINTRAEGE, ladeWissen, type Quelle, type Wissenseintrag } from '../../lib/wissensbasis';
import Badge from '../ui/Badge';
import Segmente from '../ui/Segmente';
import StationKarte from './StationKarte';
import './journey.css';

/** So oft holt die Seite die Wissensbasis neu, damit Änderungen aus /service/ live ankommen. */
const AKTUALISIEREN_MS = 15_000;

/** Ein Wissenseintrag auf seinem Weg durch Support, Endkund:in und Installateur – live aus der Wissensbasis. */
export default function Journey() {
  const [eintraege, setEintraege] = useState<Wissenseintrag[]>([...START_EINTRAEGE]);
  const [quelle, setQuelle] = useState<Quelle | null>(null);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    setId(new URLSearchParams(window.location.search).get('id'));
    const ctrl = new AbortController();
    const laden = async () => {
      const r = await ladeWissen(ctrl.signal);
      if (ctrl.signal.aborted) return;
      setEintraege(r.eintraege);
      setQuelle(r.quelle);
    };
    void laden();
    const timer = window.setInterval(() => void laden(), AKTUALISIEREN_MS);
    return () => { ctrl.abort(); window.clearInterval(timer); };
  }, []);

  function waehle(neu: string) {
    setId(neu);
    window.history.replaceState(null, '', `?id=${encodeURIComponent(neu)}`);
  }

  const eintrag = waehleEintrag(eintraege, id);
  if (!eintrag) return <p className="notice">Die Wissensbasis ist leer.</p>;

  return (
    <div className="jr">
      <Segmente beschriftung="Thema wählen" variante="weiss" className="jr-themen" wert={eintrag.id} onWahl={waehle}
        optionen={eintraege.map((e) => ({ wert: e.id, label: e.thema, zusatz: e.status === 'entwurf' ? 'Entwurf' : undefined }))} />
      <div className="jr-kopf">
        <Badge ton={eintrag.status === 'freigegeben' ? 'erfolg' : 'hinweis'}>{eintrag.status === 'freigegeben' ? 'Freigegeben' : 'Entwurf'}</Badge>
        <span className="jr-stand">{standZeile(eintrag)}</span>
      </div>
      {quelle === 'start' ? (
        <p className="jr-quelle" role="status">Die Wissensbasis ist gerade nicht erreichbar. Du siehst den Startbestand.</p>
      ) : null}
      <ol className="jr-strahl" aria-label={`Journey für „${eintrag.thema}“`}>
        {stationen(eintrag).map((s, i) => <StationKarte key={s.id} station={s} nr={i + 1} />)}
      </ol>
      <p className="jr-live">Aktualisiert sich alle 15 Sekunden. Ändere den Eintrag auf <a href="/service/">/service/</a> in einem zweiten Tab und sieh zu, wie die Journey mitzieht.</p>
    </div>
  );
}
