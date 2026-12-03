'use client';

import { useState } from 'react';
import { IBN_GERAETE, IBN_NUR_MIT_TARIF, IBN_PUNKTE as ALLE_PUNKTE, IBN_SUPPORT_HINWEIS } from '../../content/partner/inbetriebnahme';
import {
  ORT_MAX, datumFehler, isoDatum, punkteFuer, leererEntwurf, offenePunkte, protokollStand, pruefeSeriennummern, zusammenfassung,
  type Entwurf, type GeraetId, type Protokoll,
} from '../../lib/inbetriebnahme';
import Badge from '../ui/Badge';
import Segmente from '../ui/Segmente';
import '../typenschild/typenschild.css';
import './inbetriebnahme.css';
import { Seitenkopf } from './Seitenkopf';

export interface IbnProjekt { id: string; name: string; ort: string }
export interface IbnZustand { projektId: string | null; entwuerfe: Record<string, Entwurf>; protokolle: Record<string, Protokoll> }
export const IBN_START: IbnZustand = { projektId: null, entwuerfe: {}, protokolle: {} };

/** Bereich „Inbetriebnahme“: Seriennummern und Protokoll je Projekt dokumentieren. Zustand liegt im PartnerPortal (nur im Speicher). */
export function Inbetriebnahme({ projekte, zustand, aendere, melde, zuLeads }: {
  projekte: readonly IbnProjekt[]; zustand: IbnZustand; aendere: (z: IbnZustand) => void; melde: (text: string) => void; zuLeads: () => void;
}) {
  const [geprueft, setGeprueft] = useState(false);
  const projekt = projekte.find((p) => p.id === zustand.projektId) ?? projekte[0];
  const heute = isoDatum(new Date());
  const protokoll = zustand.protokolle[projekt.id];
  const entwurf = zustand.entwuerfe[projekt.id] ?? leererEntwurf(heute);
  const setze = (teil: Partial<Entwurf>) => aendere({ ...zustand, projektId: projekt.id, entwuerfe: { ...zustand.entwuerfe, [projekt.id]: { ...entwurf, ...teil } } });

  const waehleProjekt = (
    <div className="pa-card pa-schmal">
      <span className="pa-label" id="ibn-projekt">Projekt</span>
      <Segmente variante="grau" className="ibn-projekte" beschriftetVon="ibn-projekt" wert={projekt.id}
        onWahl={(id) => { setGeprueft(false); aendere({ ...zustand, projektId: id }); }}
        optionen={projekte.map((p) => ({ wert: p.id, label: p.name, zusatz: zustand.protokolle[p.id] ? '✓' : undefined }))} />
      <div className="pa-zeile"><span className="pa-klein">Standort</span><b className="ibn-wert">{projekt.ort}</b></div>
    </div>
  );

  if (protokoll) return <Fertig projekt={projekt} protokoll={protokoll} waehleProjekt={projekte.length > 1 ? waehleProjekt : null} zuLeads={zuLeads} />;

  const sn = pruefeSeriennummern(entwurf.seriennummern);
  const IBN_PUNKTE = punkteFuer(ALLE_PUNKTE, entwurf.mitTarif !== false, IBN_NUR_MIT_TARIF);
  const stand = protokollStand(IBN_PUNKTE, entwurf.erledigt);
  const offen = offenePunkte(entwurf, IBN_PUNKTE, heute);
  const datumHinweis = datumFehler(entwurf.datum, heute);
  const zeigeFehler = (g: GeraetId) => (geprueft || entwurf.seriennummern[g].trim() !== '' ? sn.fehler[g] : null);

  const speichern = () => {
    const p = zusammenfassung(projekt, entwurf, IBN_PUNKTE, heute);
    if (!p) { setGeprueft(true); melde(`Noch offen: ${offen.join(', ')}.`); return; }
    aendere({ ...zustand, projektId: projekt.id, protokolle: { ...zustand.protokolle, [projekt.id]: p } });
    melde('Protokoll gespeichert. Der Support sieht die Daten ab jetzt.');
  };

  return (
    <form className="pa-screen pa-screen--breit ibn" noValidate onSubmit={(e) => { e.preventDefault(); speichern(); }}>
      <Seitenkopf screen="inbetriebnahme" titel="Inbetriebnahme dokumentieren">
        Trag die Seriennummern ein und hak das Protokoll ab. So kann der Support später sofort helfen, ohne dich oder den Kunden danach zu fragen.
      </Seitenkopf>
      {waehleProjekt}

      <div className="pa-raster pa-raster--2">
      <div className="pa-card">
        <h3>Geräte: Seriennummer und Montageort</h3>
        {IBN_GERAETE.map((g) => {
          const fehler = zeigeFehler(g.id);
          const foto = entwurf.fotos.includes(g.id);
          return (
            <div key={g.id} className="ibn-geraet">
              <label className="pa-field">
                <span>{g.name} ({g.art})</span>
                <input id={`ibn-sn-${g.id}`} name={`sn-${g.id}`} value={entwurf.seriennummern[g.id]} placeholder={`z. B. ${g.beispiel}`}
                  autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-invalid={fehler ? true : undefined} aria-describedby={`ibn-sn-${g.id}-info`}
                  onChange={(e) => setze({ seriennummern: { ...entwurf.seriennummern, [g.id]: e.target.value } })} />
              </label>
              <p id={`ibn-sn-${g.id}-info`} className={fehler ? 'ibn-fehler' : 'pa-klein'} role={fehler ? 'alert' : undefined}>{fehler ?? g.wo}</p>
              <div className="ibn-aktionen">
                <label className="btn pa-btn pa-btn--hell ts__knopf ibn-foto">
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" />
                  </svg>
                  {foto ? 'Foto ersetzen' : 'Typenschild fotografieren'}
                  <input type="file" accept="image/*" capture="environment" className="sr-only" aria-label={`Typenschild ${g.name} fotografieren`}
                    onChange={(e) => { const da = Boolean(e.target.files?.[0]); e.target.value = ''; if (da && !foto) setze({ fotos: [...entwurf.fotos, g.id] }); }} />
                </label>
                <button type="button" className="ts__demo ibn-beispiel"
                  onClick={() => setze({ seriennummern: { ...entwurf.seriennummern, [g.id]: g.beispiel }, montageorte: { ...entwurf.montageorte, [g.id]: entwurf.montageorte[g.id] || g.orte[0] }, fotos: foto ? entwurf.fotos : [...entwurf.fotos, g.id] })}>
                  Beispiel einsetzen
                </button>
              </div>
              {foto ? <Badge ton="erfolg" className="ibn-beleg">Foto als Beleg vorgemerkt</Badge> : null}
              <label className="pa-field">
                <span>Wo ist {g.id === 'wallbox' ? 'die Ladestation' : 'der Energiemanager'} montiert?</span>
                <input id={`ibn-ort-${g.id}`} name={`ort-${g.id}`} list={`ibn-orte-${g.id}`} value={entwurf.montageorte[g.id]} placeholder={`z. B. ${g.orte[0]}`} maxLength={ORT_MAX}
                  aria-invalid={geprueft && !entwurf.montageorte[g.id].trim() ? true : undefined}
                  onChange={(e) => setze({ montageorte: { ...entwurf.montageorte, [g.id]: e.target.value } })} />
                <datalist id={`ibn-orte-${g.id}`}>{g.orte.map((o) => <option key={o} value={o} />)}</datalist>
              </label>
              {geprueft && !entwurf.montageorte[g.id].trim() ? <p className="ibn-fehler" role="alert">Bitte trag den Montageort ein.</p> : null}
            </div>
          );
        })}
        <p className="pa-klein">Das Foto vom Typenschild kommt als Beleg ins Protokoll. Seriennummer und Montageort trägst du selbst ein; beides braucht der Support später.</p>
      </div>

      <div className="pa-card">
        <div className="pa-zeile"><h3>Inbetriebnahmeprotokoll</h3><span className="pa-pill">{stand.erledigt} von {stand.gesamt}</span></div>
        <span className="pa-label" id="ibn-tarif">Setup mit eyond Stromtarif?</span>
        <Segmente variante="grau" beschriftetVon="ibn-tarif" wert={entwurf.mitTarif === false ? 'nein' : 'ja'}
          onWahl={(w) => setze({ mitTarif: w === 'ja', erledigt: w === 'ja' ? entwurf.erledigt : entwurf.erledigt.filter((id) => !IBN_NUR_MIT_TARIF.includes(id)) })}
          optionen={[{ wert: 'ja', label: 'Ja, mit Tarif' }, { wert: 'nein', label: 'Nein, ohne Tarif' }]} />
        <p className="pa-klein">Den Smart Meter prüfst du nur bei einem Setup mit Tarif.</p>
        <ul className="ibn-liste">
          {IBN_PUNKTE.map((p) => {
            const an = entwurf.erledigt.includes(p.id);
            return (
              <li key={p.id}>
                <label className={`pa-check ibn-punkt${geprueft && p.pflicht && !an ? ' is-offen' : ''}`}>
                  <input type="checkbox" checked={an}
                    onChange={() => setze({ erledigt: an ? entwurf.erledigt.filter((x) => x !== p.id) : [...entwurf.erledigt, p.id] })} />
                  <span>{p.titel}{p.pflicht ? null : <small> (optional)</small>}</span>
                </label>
              </li>
            );
          })}
        </ul>
        <label className="pa-field">
          <span>Datum der Inbetriebnahme</span>
          <input id="ibn-datum" type="date" value={entwurf.datum} max={heute} aria-invalid={geprueft && datumHinweis ? true : undefined} onChange={(e) => setze({ datum: e.target.value })} />
        </label>
        {geprueft && datumHinweis ? <p className="ibn-fehler" role="alert">{datumHinweis}</p> : null}
        <label className="pa-field">
          <span>Fehlercode (optional)</span>
          <input id="ibn-fehlercode" value={entwurf.fehlercode} placeholder="Falls beim Test einer angezeigt wurde" maxLength={20} autoComplete="off" onChange={(e) => setze({ fehlercode: e.target.value })} />
        </label>
        <label className="pa-field">
          <span>Notiz (optional)</span>
          <textarea id="ibn-notiz" className="ibn-notiz" rows={3} value={entwurf.notiz} maxLength={400} placeholder="z. B. Besonderheiten am Zählerschrank" onChange={(e) => setze({ notiz: e.target.value })} />
        </label>
      </div>
      </div>

      {geprueft && offen.length ? <p className="pa-hinweis" role="status">Noch offen: {offen.join(', ')}.</p> : null}
      <button type="submit" className="btn pa-btn">Protokoll speichern</button>
      <p className="pa-klein">{IBN_SUPPORT_HINWEIS}</p>
    </form>
  );
}

function Fertig({ projekt, protokoll, waehleProjekt, zuLeads }: { projekt: IbnProjekt; protokoll: Protokoll; waehleProjekt: React.ReactNode; zuLeads: () => void }) {
  const erledigt = protokoll.punkte.filter((p) => p.erledigt).length;
  return (
    <section className="pa-screen pa-screen--breit ibn">
      <Seitenkopf screen="inbetriebnahme" titel="Inbetriebnahme dokumentiert">Das Protokoll für {projekt.name} ist gespeichert.</Seitenkopf>
      <p className="pa-ok">{IBN_SUPPORT_HINWEIS}</p>
      {waehleProjekt}
      <div className="pa-raster pa-raster--2">
      <div className="pa-card">
        <h3>Protokoll-Übersicht</h3>
        <dl className="ibn-daten">
          <div><dt>Kunde</dt><dd>{protokoll.kunde}</dd></div>
          <div><dt>Standort</dt><dd>{protokoll.standort}</dd></div>
          <div><dt>Datum</dt><dd>{protokoll.datum}</dd></div>
          {IBN_GERAETE.map((g) => (
            <div key={g.id}><dt>{g.name}</dt><dd><span className="ibn-sn">{protokoll.seriennummern[g.id]}</span>{protokoll.montageorte?.[g.id] ? <small> · {protokoll.montageorte[g.id]}</small> : null}{protokoll.fotos.includes(g.id) ? <small> · Foto als Beleg</small> : null}</dd></div>
          ))}
          {protokoll.fehlercode ? <div><dt>Fehlercode</dt><dd>{protokoll.fehlercode}</dd></div> : null}
          {protokoll.notiz ? <div><dt>Notiz</dt><dd>{protokoll.notiz}</dd></div> : null}
        </dl>
      </div>
      <div className="pa-card">
        <div className="pa-zeile"><h3>Protokoll</h3><span className="pa-pill pa-pill--gruen">{erledigt} von {protokoll.punkte.length} erledigt</span></div>
        <ul className="ibn-ergebnis">
          {protokoll.punkte.map((p) => (
            <li key={p.id} className={p.erledigt ? 'is-erledigt' : undefined}>
              <span aria-hidden="true">{p.erledigt ? '✓' : '–'}</span>
              <span>{p.titel}{p.erledigt ? null : <small> (nicht durchgeführt)</small>}</span>
            </li>
          ))}
        </ul>
      </div>
      </div>
      <div className="pa-premium pa-schmal">
        <b>Wie es weitergeht</b>
        <span>eyond prüft das Protokoll und bestätigt das Projekt. Bei Rückfragen melden wir uns bei dir.</span>
      </div>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={zuLeads}>Zurück zu meinen Leads</button>
    </section>
  );
}
