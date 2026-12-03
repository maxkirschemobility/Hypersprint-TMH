'use client';

import { useState } from 'react';
import {
  ABSENDER_LABEL, alsKopiertext, DRINGLICHKEIT_LABEL, KATEGORIE_LABEL, label, quellenLink, SICHERHEIT_LABEL, THEMA_LABEL,
  type Dringlichkeit, type Sicherheit, type Vorschlag,
} from '../../lib/supportagent';
import Badge, { type BadgeTon } from '../ui/Badge';
import { FehlendeAngaben, Weiterleitung } from './AnfrageNaechsterSchritt';
import './anfrage.css';

const DRINGLICHKEIT_TON: Record<Dringlichkeit, BadgeTon> = { hoch: 'fehler', normal: 'info', niedrig: 'neutral' };
const SICHERHEIT_TON: Record<Sicherheit, BadgeTon> = { hoch: 'erfolg', mittel: 'hinweis', niedrig: 'fehler' };
type Kopierstatus = 'bereit' | 'kopiert' | 'markiert';

/** Darstellung eines Vorschlags des Support-Agenten: Einordnung, Wissen, Schritte, Antwortentwurf, Wissenslücke. */
export default function AnfrageErgebnis({ vorschlag }: { vorschlag: Vorschlag }) {
  const [erledigt, setErledigt] = useState<boolean[]>(() => vorschlag.handlungsschritte.map(() => false));
  const [antwort, setAntwort] = useState(() => alsKopiertext(vorschlag));
  const [kopiert, setKopiert] = useState<Kopierstatus>('bereit');
  const antwortId = 'af-antwort';
  const thema = label(THEMA_LABEL, vorschlag.thema);
  const absender = label(ABSENDER_LABEL, vorschlag.absender);

  async function kopieren() {
    try {
      await navigator.clipboard.writeText(antwort);
      setKopiert('kopiert');
    } catch {
      const feld = document.getElementById(antwortId) as HTMLTextAreaElement | null;
      feld?.focus();
      feld?.select();
      setKopiert('markiert');
    }
  }

  return (
    <div className="af-ergebnis" aria-live="polite">
      <div className="af-karte">
        <div className="af-kopf">
          <h3>Zusammenfassung</h3>
          <small className="af-herkunft">{vorschlag.quelle === 'ki' ? 'Vorschlag der KI' : 'Vorschlag aus Regeln (ohne KI)'}</small>
        </div>
        <p className="af-zusammenfassung">{vorschlag.zusammenfassung}</p>
        <div className="af-badges">
          {thema ? <Badge ton="info">{thema}</Badge> : null}
          {absender ? <Badge ton="neutral">{absender}</Badge> : null}
          {vorschlag.stoerung === true ? <Badge ton="fehler">Störung</Badge> : null}
          <Badge ton="info">{KATEGORIE_LABEL[vorschlag.kategorie]}</Badge>
          <Badge ton={DRINGLICHKEIT_TON[vorschlag.dringlichkeit]}>{DRINGLICHKEIT_LABEL[vorschlag.dringlichkeit]}</Badge>
          <Badge ton={SICHERHEIT_TON[vorschlag.sicherheit]}>{SICHERHEIT_LABEL[vorschlag.sicherheit]}</Badge>
        </div>
      </div>

      <Weiterleitung vorschlag={vorschlag} />
      <FehlendeAngaben vorschlag={vorschlag} />

      {vorschlag.wissensluecke ? (
        <div className="af-karte af-luecke" role="note">
          <h3>{`Wissenslücke: ${vorschlag.wissensluecke}`}</h3>
          <p>Dazu gibt es noch keinen freigegebenen Eintrag. Der Entwurf enthält deshalb keine Fakten dazu.</p>
          <a className="af-link" href="#wissensbasis">Im Team klären und als Eintrag ergänzen</a>
        </div>
      ) : null}

      <div className="af-karte">
        <h3>Verwendetes Wissen</h3>
        {vorschlag.quellen.length ? (
          <ul className="af-quellen">
            {vorschlag.quellen.map((q) => <li key={q.id}><a className="af-link" href={quellenLink(q.id)}>{q.thema}</a></li>)}
          </ul>
        ) : <p className="af-leer">Kein passender Eintrag in der Wissensbasis.</p>}
      </div>

      <div className="af-karte">
        <h3>Nächste Schritte</h3>
        <ul className="af-schritte">
          {vorschlag.handlungsschritte.map((s, i) => (
            <li key={`${i}-${s}`}>
              <label className={erledigt[i] ? 'af-schritt af-schritt--erledigt' : 'af-schritt'}>
                <input type="checkbox" checked={erledigt[i] ?? false}
                  onChange={() => setErledigt((alt) => alt.map((w, j) => (j === i ? !w : w)))} />
                <span>{s}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="af-karte">
        <label className="af-label" htmlFor={antwortId}><h3>Antwortentwurf</h3></label>
        <textarea id={antwortId} className="input af-text" rows={10} value={antwort}
          onChange={(ev) => { setAntwort(ev.target.value); setKopiert('bereit'); }} />
        <p className="af-hinweis">Wird nicht automatisch gesendet. Bitte prüfen.</p>
        <div className="af-aktionen">
          <button type="button" className="btn" onClick={() => void kopieren()}>Antwort kopieren</button>
          <span role="status" className="af-kopiert">
            {kopiert === 'kopiert' ? 'Kopiert.' : kopiert === 'markiert' ? 'Text ist markiert – kopier ihn mit Strg+C bzw. Cmd+C.' : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
