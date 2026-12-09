'use client';

import { useId, useState } from 'react';
import { GRENZEN, KANAELE, KANAL_LABEL, pruefe, speichereWissen, type Wissenseintrag } from '../../lib/wissensbasis';
import { alsEintrag, ausEintrag, kanalUmschalten, konfliktText, zaehler, type Formular } from '../../lib/wissenseditor';
import Segmente from '../ui/Segmente';
import WissensVorschau from './WissensVorschau';

type Meldung = { art: 'fehler'; text: string } | { art: 'konflikt'; aktuell: Wissenseintrag };

const STATUS_OPTIONEN = [{ wert: 'entwurf', label: 'Entwurf' }, { wert: 'freigegeben', label: 'Freigegeben' }] as const;

/** Bearbeiten eines Eintrags: Felder mit Zeichenzähler, Kanäle, Status, Name; Speichern mit Versionsprüfung. */
export default function WissensEditor({ eintrag, name, speichernMoeglich, onName, onGespeichert, onAktuell }: {
  eintrag: Wissenseintrag;
  name: string;
  speichernMoeglich: boolean;
  onName: (name: string) => void;
  onGespeichert: (e: Wissenseintrag) => void;
  onAktuell: (e: Wissenseintrag) => void;
}) {
  const [f, setF] = useState<Formular>(() => ausEintrag(eintrag, name));
  const [meldung, setMeldung] = useState<Meldung | null>(null);
  const [busy, setBusy] = useState(false);
  const statusId = useId();
  const kanalId = useId();
  const set = <K extends keyof Formular>(k: K, v: Formular[K]) => setF((alt) => ({ ...alt, [k]: v }));

  async function speichern() {
    const fehler = pruefe(f) ?? (f.kanaele.length ? null : 'Bitte wähle mindestens einen Kanal.');
    if (fehler) return setMeldung({ art: 'fehler', text: fehler });
    setBusy(true);
    setMeldung(null);
    const r = await speichereWissen(alsEintrag(eintrag, f));
    setBusy(false);
    if (r.art === 'ok') onGespeichert(r.eintrag);
    else if (r.art === 'konflikt') setMeldung({ art: 'konflikt', aktuell: r.aktuell });
    else setMeldung({ art: 'fehler', text: r.meldung });
  }

  function aktuellUebernehmen(aktuell: Wissenseintrag) {
    onAktuell(aktuell);
    setF(ausEintrag(aktuell, f.geaendert_von));
    setMeldung(null);
  }

  return (
    <div className="wb-editor">
      <form className="wb-form" onSubmit={(ev) => { ev.preventDefault(); void speichern(); }}>
        <Feld label="Thema" wert={f.thema} max={GRENZEN.thema} onWert={(v) => set('thema', v)} />
        <Feld label="Frage" wert={f.frage} max={GRENZEN.frage} zeilen={2} onWert={(v) => set('frage', v)} />
        <Feld label="Antwort für Kund:innen (Du-Sprache)" wert={f.antwort_kunde} max={GRENZEN.antwort_kunde} zeilen={5} onWert={(v) => set('antwort_kunde', v)} />
        <Feld label="Hinweis für Installateure (Fachsprache)" wert={f.hinweis_installateur} max={GRENZEN.hinweis_installateur} zeilen={5} onWert={(v) => set('hinweis_installateur', v)} />

        <div className="wb-gruppe">
          <span id={kanalId} className="wb-label">Kanäle</span>
          <div className="ui-segmente ui-segmente--weiss" role="group" aria-labelledby={kanalId}>
            {KANAELE.map((k) => (
              <button key={k} type="button" className="ui-segmente__option" aria-pressed={f.kanaele.includes(k)}
                onClick={() => set('kanaele', kanalUmschalten(f.kanaele, k))}>{KANAL_LABEL[k]}</button>
            ))}
          </div>
        </div>

        <div className="wb-gruppe">
          <span id={statusId} className="wb-label">Status</span>
          <Segmente optionen={STATUS_OPTIONEN} wert={f.status} onWahl={(s) => set('status', s)} beschriftetVon={statusId} variante="weiss" />
        </div>

        <label className="wb-feld">
          <span className="wb-label">Dein Name</span>
          <input className="input" value={f.geaendert_von} maxLength={GRENZEN.geaendert_von} autoComplete="name"
            onChange={(ev) => { set('geaendert_von', ev.target.value); onName(ev.target.value); }} />
        </label>

        {meldung?.art === 'fehler' ? <p className="wb-meldung" role="alert">{meldung.text}</p> : null}
        {meldung?.art === 'konflikt' ? (
          <div className="wb-meldung" role="alert">
            <p>{konfliktText(meldung.aktuell)}</p>
            <button type="button" className="btn wb-btn-zweit" onClick={() => aktuellUebernehmen(meldung.aktuell)}>Aktuellen Stand übernehmen</button>
          </div>
        ) : null}

        <button type="submit" className="btn" disabled={busy || !speichernMoeglich}>{busy ? 'Speichert …' : 'Speichern'}</button>
      </form>
      <WissensVorschau formular={f} />
    </div>
  );
}

function Feld({ label, wert, max, zeilen = 1, onWert }: { label: string; wert: string; max: number; zeilen?: number; onWert: (v: string) => void }) {
  const z = zaehler(wert, max);
  return (
    <label className="wb-feld">
      <span className="wb-label">{label}<small className={z.zuLang ? 'wb-zaehler wb-zaehler--zu-lang' : 'wb-zaehler'}>{z.text}</small></span>
      <textarea className="input wb-text" rows={zeilen} value={wert} aria-invalid={z.zuLang} onChange={(ev) => onWert(ev.target.value)} />
    </label>
  );
}
