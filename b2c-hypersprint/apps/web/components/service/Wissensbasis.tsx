'use client';

import { useEffect, useState } from 'react';
import { KANAL_LABEL, ladeWissen, START_EINTRAEGE, type Quelle, type Wissenseintrag } from '../../lib/wissensbasis';
import { ersetze, geaendertText, gespeichertText, journeyLink, KANAL_ORT, NAME_KEY } from '../../lib/wissenseditor';
import Badge from '../ui/Badge';
import Toast from '../ui/Toast';
import WissensEditor from './WissensEditor';
import './wissensbasis.css';
import { lies, schreib } from '../../lib/speicher';

const TOAST_MS = 5000;


/** Editor auf der gemeinsamen Wissensbasis: Liste, Bearbeiten, Vorschau und wo ein Eintrag erscheint. */
export default function Wissensbasis() {
  const [eintraege, setEintraege] = useState<Wissenseintrag[]>(() => [...START_EINTRAEGE]);
  const [quelle, setQuelle] = useState<Quelle | 'laedt'>('laedt');
  const [offen, setOffen] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    void ladeWissen(ctrl.signal).then((r) => {
      if (ctrl.signal.aborted) return;
      setEintraege(r.eintraege);
      setQuelle(r.quelle);
    });
    setName(lies(NAME_KEY) ?? '');
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(t);
  }, [toast]);

  function nameMerken(n: string) {
    setName(n);
    schreib(NAME_KEY, n.trim());
  }

  function gespeichert(e: Wissenseintrag) {
    setEintraege((alt) => ersetze(alt, e));
    setOffen(null);
    setToast(gespeichertText(e.status));
  }

  return (
    <div className="wb">
      {quelle === 'start' ? (
        <p className="wb-hinweis" role="status">Wissensbasis gerade nicht erreichbar – du siehst den Startbestand, Speichern geht nicht.</p>
      ) : null}
      <ul className="wb-liste">
        {eintraege.map((e) => {
          const istOffen = offen === e.id;
          return (
            <li key={e.id} className={`wb-eintrag${istOffen ? ' wb-eintrag--offen' : ''}`}>
              <button type="button" className="wb-kopf" aria-expanded={istOffen} onClick={() => setOffen(istOffen ? null : e.id)}>
                <span className="wb-kopf-zeile">
                  <span className="wb-thema">{e.thema}</span>
                  <Badge ton={e.status === 'freigegeben' ? 'erfolg' : 'hinweis'}>{e.status === 'freigegeben' ? 'Freigegeben' : 'Entwurf'}</Badge>
                </span>
                <span className="wb-frage">{e.frage}</span>
                <span className="wb-kanaele">{e.kanaele.map((k) => <Badge key={k} ton="info">{KANAL_LABEL[k]}</Badge>)}</span>
                <small className="wb-geaendert">{geaendertText(e)}</small>
              </button>
              {istOffen ? (
                <div className="wb-details">
                  <WissensEditor key={`${e.id}-${e.version}`} eintrag={e} name={name} speichernMoeglich={quelle === 'api'}
                    onName={nameMerken} onGespeichert={gespeichert} onAktuell={(a) => setEintraege((alt) => ersetze(alt, a))} />
                  <HierErscheintEs eintrag={e} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {toast ? <Toast>{toast}</Toast> : null}
    </div>
  );
}

function HierErscheintEs({ eintrag }: { eintrag: Wissenseintrag }) {
  return (
    <div className="wb-orte">
      <h4>Hier erscheint es{eintrag.status === 'entwurf' ? ' nach der Freigabe' : ''}</h4>
      <ul>
        {eintrag.kanaele.map((k) => {
          const ort = KANAL_ORT[k];
          return <li key={k}>{ort.href ? <a href={ort.href}>{ort.text}</a> : <span>{ort.text}</span>}</li>;
        })}
        <li><a href={journeyLink(eintrag.id)}>Ganze Journey ansehen</a></li>
      </ul>
    </div>
  );
}
