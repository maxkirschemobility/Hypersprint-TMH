'use client';

import { useState } from 'react';
import { BETRIEB, EINLADUNG, ERSTPROJEKT, GEWERKE, GEWERKE_START, REGISTRIERT, VIDEOS, ZUGANG } from '../../content/partner/onboarding';
import { videoStand } from '../../lib/partner';
import { gewerbescheinFehler, gewerbescheinStand, type GewerbescheinDatei } from '../../lib/partner-registrierung';
import Chips from './Chips';
import GewerbescheinFeld, { GEWERBESCHEIN_ID } from './GewerbescheinFeld';
import InstallationenFelder from './InstallationenFelder';
import Segmente from '../ui/Segmente';
import { Seitenkopf } from './Seitenkopf';

/** Anmeldung des Portals: vorausgefülltes Formular ohne Passwort (Prototyp), daneben ein Satz, was dahinter liegt. */
export function Anmeldung({ weiter, registrieren }: { weiter: () => void; registrieren: () => void }) {
  return (
    <section className="pa-screen pa-screen--breit pa-zugang">
      <div className="pa-zugang__text">
        <span className="pa-eyebrow">Geschützter Bereich für Partnerbetriebe</span>
        <h1>{ZUGANG.titel}</h1>
        <p className="pa-lead">{ZUGANG.dahinter}</p>
        <ul className="pa-haken">{ZUGANG.bereiche.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
      <form className="pa-card pa-zugang__form" onSubmit={(e) => { e.preventDefault(); weiter(); }}>
        <h3>{ZUGANG.bereitsPartner}</h3>
        <label className="pa-field"><span>Betrieb</span><input id="pa-login-betrieb" defaultValue={BETRIEB.name} /></label>
        <label className="pa-field"><span>Ansprechpartner</span><input id="pa-login-person" defaultValue={BETRIEB.person} /></label>
        <p className="pa-klein">{ZUGANG.prototyp}</p>
        <button type="submit" className="btn pa-btn pa-btn--voll">Anmelden</button>
        <p className="pa-klein">{ZUGANG.nochKeinPartner} <button type="button" className="pa-link" onClick={registrieren}>{ZUGANG.registrieren}</button></p>
      </form>
    </section>
  );
}

/** „Partner werden“: Einladung mit den Vorteilen und die Registrierung des Betriebs. Nach dem Absenden folgt die Bestätigung (`Registriert`). */
export function Einladung({ weiter, anmelden }: { weiter: (r: { gewerbescheinNachreichen: boolean }) => void; anmelden: () => void }) {
  const [radius, setRadius] = useState(BETRIEB.radiusKm);
  const [gewerbeschein, setGewerbeschein] = useState<GewerbescheinDatei | null>(null);
  const [spaeter, setSpaeter] = useState(false);
  const [versucht, setVersucht] = useState(false);
  const stand = gewerbescheinStand(gewerbeschein, spaeter);
  const absenden = () => {
    if (gewerbescheinFehler(stand)) {
      setVersucht(true);
      document.getElementById(GEWERBESCHEIN_ID)?.focus();
      return;
    }
    weiter({ gewerbescheinNachreichen: stand === 'spaeter' });
  };
  return (
    <section className="pa-screen pa-screen--breit pa-zugang">
      <div className="pa-zugang__text">
        <div className="pa-hero">
          <span className="pa-hero__von">{EINLADUNG.absender}</span>
          <h1>{EINLADUNG.titel}</h1>
          <p>{EINLADUNG.text}</p>
        </div>
        <ul className="pa-vorteile">
          {EINLADUNG.vorteile.map((v, i) => (
            <li key={v.titel}><span className="pa-nr" aria-hidden="true">{i + 1}</span><div><b>{v.titel}</b><span>{v.text}</span></div></li>
          ))}
        </ul>
      </div>
      <form className="pa-zugang__form pa-stapel" onSubmit={(e) => { e.preventDefault(); absenden(); }}>
        <div><span className="pa-eyebrow">Schritt 1 von 3</span><h2 className="pa-h2">Partner werden: Dein Betrieb</h2></div>
        <p className="pa-lead">Wir haben aus der Einladung schon vorausgefüllt, was wir wissen.</p>
        <div className="pa-card">
          <label className="pa-field"><span>Betrieb</span><input id="pa-betrieb" defaultValue={BETRIEB.name} /></label>
          <label className="pa-field"><span>Ansprechpartner</span><input id="pa-person" defaultValue={BETRIEB.person} /></label>
          <label className="pa-field"><span>Standort</span><input id="pa-ort" defaultValue={BETRIEB.ort} /></label>
          <label className="pa-field"><span>Einsatzgebiet: {radius} km</span>
            <input id="pa-radius" type="range" min={10} max={100} step={5} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
          </label>
        </div>
        <div className="pa-card">
          <span className="pa-label">Was installiert ihr schon?</span>
          <Chips optionen={GEWERKE} start={GEWERKE_START} />
          <label className="pa-check"><input id="pa-verzeichnis" type="checkbox" defaultChecked /> Eingetragen im Installateurverzeichnis eines Netzbetreibers</label>
        </div>
        <div className="pa-card"><InstallationenFelder /></div>
        <div className="pa-card">
          <GewerbescheinFeld datei={gewerbeschein} spaeter={spaeter} fehler={versucht ? gewerbescheinFehler(stand) : null}
            setzeDatei={setGewerbeschein} setzeSpaeter={setSpaeter} />
        </div>
        <button type="submit" className="btn pa-btn pa-btn--voll">Jetzt Partner werden</button>
        <p className="pa-klein">Registrierung dauert etwa 2 Minuten. Keine Grundgebühr. Schon Partner? <button type="button" className="pa-link" onClick={anmelden}>Anmelden</button></p>
      </form>
    </section>
  );
}

/** Bestätigung nach dem Absenden der Registrierung: Freischaltung binnen 48 Stunden, bis dahin die Trainingsvideos. Ohne Gewerbeschein die Erinnerung ans Nachreichen. */
export function Registriert({ weiter, gewerbescheinNachreichen = false }: { weiter: () => void; gewerbescheinNachreichen?: boolean }) {
  return (
    <section className="pa-screen pa-schmal" aria-live="polite">
      <div className="pa-card pa-stapel">
        <span className="pa-eyebrow">Registrierung abgeschickt</span>
        <h1>{REGISTRIERT.titel}</h1>
        <p className="pa-lead">{REGISTRIERT.text}</p>
        {gewerbescheinNachreichen && <p className="pa-hinweis">{REGISTRIERT.nachreichen}</p>}
        <button type="button" className="btn pa-btn pa-btn--voll" onClick={weiter}>{REGISTRIERT.knopf}</button>
      </div>
    </section>
  );
}

export function Videos({ gesehen, ansehen, weiter }: { gesehen: string[]; ansehen: (id: string) => void; weiter: () => void }) {
  const stand = videoStand(gesehen, VIDEOS.map((v) => v.id));
  const minuten = VIDEOS.reduce((s, v) => s + v.minuten, 0);
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="videos" titel={`Bidi-ready in ${minuten} Minuten`}>
        Drei kurze Videos, wann und wo es dir passt. Leads kannst du schon jetzt annehmen.
      </Seitenkopf>
      <div className="pa-schmal">
        <div className="pa-bar" aria-hidden="true"><i style={{ width: `${stand.prozent}%` }} /></div>
        <span className="pa-klein" aria-live="polite">{stand.gesehen} von {stand.gesamt} gesehen</span>
      </div>
      <ul className="pa-videos">
        {VIDEOS.map((v) => {
          const fertig = gesehen.includes(v.id);
          return (
            <li key={v.id}>
              <button type="button" className={fertig ? 'pa-video is-fertig' : 'pa-video'} onClick={() => ansehen(v.id)}>
                <span className="pa-video__bild" aria-hidden="true">{fertig ? '✓' : '▶'}</span>
                <span><b>{v.titel}</b><span className="pa-klein">{v.minuten} min{fertig ? ' · gesehen' : ''}</span></span>
              </button>
            </li>
          );
        })}
      </ul>
      {stand.freigeschaltet ? null : <p className="pa-hinweis">Deine Leads kannst du schon jetzt annehmen. Weiter zum ersten Projekt geht es, sobald du alle drei Videos gesehen hast.</p>}
      <button type="button" className="btn pa-btn" disabled={!stand.freigeschaltet} onClick={weiter}>Weiter zum ersten Projekt</button>
      <p className="pa-klein">Im Prototyp genügt ein Klick aufs Video.</p>
    </section>
  );
}

export function Erstprojekt({ termin, waehle, weiter }: { termin: string | null; waehle: (t: string) => void; weiter: () => void }) {
  const p = ERSTPROJEKT;
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="projekt" titel="Dein erstes Bidi-Projekt machen wir gemeinsam">
        Auf Wunsch plant ein Technik-Coach das Erstprojekt mit dir. Möchtest du das, wähl einen Termin für den Kennenlern-Call.
      </Seitenkopf>
      <div className="pa-raster pa-raster--3">
      <div className="pa-projekt">
        <header><div><h3>{p.kunde}</h3><span className="pa-klein">{p.herkunft}</span></div><span className="pa-pill pa-pill--gelb">Erstprojekt</span></header>
        <dl>{p.daten.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      <div className="pa-card">
        <h3>So läuft es ab</h3>
        <ol className="pa-ablauf">
          {p.ablauf.map((a, i) => (
            <li key={a.titel} className={a.wir ? 'is-wir' : undefined}>
              <span className="pa-nr">{i + 1}</span>
              <div><b>{a.titel}</b><span>{a.text}</span></div>
            </li>
          ))}
        </ol>
        <p className="pa-klein">Gelb: übernimmt eyond. Blau: machst du.</p>
      </div>
      <div className="pa-card">
        <div className="pa-coach"><span className="pa-avatar" aria-hidden="true">{p.coach.kuerzel}</span><div><b>{p.coach.name}</b><span className="pa-klein">{p.coach.rolle}</span></div></div>
        <span className="pa-label">Kennenlern-Call, 20 Minuten</span>
        <Segmente beschriftung="Termin wählen" wert={termin ?? ''} onWahl={waehle} optionen={p.termine.map((t) => ({ wert: t, label: t }))} />
        {termin ? <p className="pa-ok" role="status">Termin steht: {termin} Uhr. {p.coach.name.split(' ')[0]} ruft dich an.</p> : null}
      </div>
      </div>
      <button type="button" className="btn pa-btn" onClick={weiter}>Zu meinen Leads</button>
    </section>
  );
}
