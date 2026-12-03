'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  ANFRAGE_MAX, anfrageZaehler, BEISPIEL_ANFRAGEN, KANAELE, KANAL_LABEL, VORSCHLAG_EVENT, vorschlagHolen, type AnfrageKanal, type Vorschlag,
} from '../../lib/supportagent';
import { UEBERNEHMEN_EVENT } from '../../lib/supportkontakt';
import Segmente from '../ui/Segmente';
import SupportAnfrageErgebnis from './SupportAnfrageErgebnis';
import './support-anfrage.css';

type Zustand = { art: 'leer' } | { art: 'laedt' } | { art: 'ok'; vorschlag: Vorschlag; nr: number } | { art: 'fehler'; meldung: string };
const KANAL_OPTIONEN = KANAELE.map((k) => ({ wert: k, label: KANAL_LABEL[k] }));

/** Support fügt eine Kundenanfrage ein, der Agent schlägt Einordnung, Schritte und Antwortentwurf vor. */
export default function SupportAnfrageBearbeiten() {
  const [anfrage, setAnfrage] = useState('');
  const [kanal, setKanal] = useState<AnfrageKanal>('mail');
  const [zustand, setZustand] = useState<Zustand>({ art: 'leer' });
  // „Eingegangene Support-Anfragen“ übergibt den Text einer Anfrage aus dem Support-Formular (ohne Kontaktdaten).
  useEffect(() => {
    const uebernehmen = (ev: Event) => {
      const text = (ev as CustomEvent<unknown>).detail;
      if (typeof text !== 'string') return;
      setAnfrage(text.slice(0, ANFRAGE_MAX));
      setKanal('mail');
      setZustand({ art: 'leer' });
    };
    window.addEventListener(UEBERNEHMEN_EVENT, uebernehmen);
    return () => window.removeEventListener(UEBERNEHMEN_EVENT, uebernehmen);
  }, []);

  const zaehler = anfrageZaehler(anfrage);
  const sendbar = anfrage.trim().length > 0 && !zaehler.zuLang && zustand.art !== 'laedt';

  async function holen() {
    setZustand({ art: 'laedt' });
    const r = await vorschlagHolen(anfrage.trim(), kanal);
    setZustand(r.art === 'ok' ? { art: 'ok', vorschlag: r.vorschlag, nr: Date.now() } : r);
    // Offene Themen im selben Tab neu laden (eine neue Wissenslücke kann gespeichert worden sein).
    if (r.art === 'ok') window.dispatchEvent(new Event(VORSCHLAG_EVENT));
  }

  function absenden(ev: FormEvent) {
    ev.preventDefault();
    if (sendbar) void holen();
  }

  return (
    <div className="af">
      <form className="af-form" onSubmit={absenden}>
        <div className="af-beispiele">
          {BEISPIEL_ANFRAGEN.map((b) => (
            <button key={b.titel} type="button" className="af-beispiel" onClick={() => { setAnfrage(b.text); setKanal(b.kanal); }}>
              Beispiel: {b.titel}
            </button>
          ))}
        </div>
        <label className="af-feld">
          <span className="af-label">
            Kundenanfrage
            <small className={zaehler.zuLang ? 'af-zaehler af-zaehler--zu-lang' : 'af-zaehler'}>{zaehler.text}</small>
          </span>
          <textarea className="input af-text" rows={7} value={anfrage} aria-invalid={zaehler.zuLang} maxLength={ANFRAGE_MAX + 500}
            placeholder="Mail, Chat-Verlauf oder Gesprächsnotiz hier einfügen" onChange={(ev) => setAnfrage(ev.target.value)} />
        </label>
        <div className="af-feld">
          <span className="af-label" id="af-kanal">Kanal</span>
          <Segmente optionen={KANAL_OPTIONEN} wert={kanal} onWahl={setKanal} beschriftetVon="af-kanal" />
        </div>
        <button type="submit" className="btn af-senden" disabled={!sendbar}>Vorschlag erstellen</button>
      </form>

      {zustand.art === 'laedt' ? (
        <p className="af-laedt" role="status">Agent liest die Anfrage und sucht in der Wissensbasis …</p>
      ) : null}
      {zustand.art === 'fehler' ? (
        <div className="af-meldung" role="alert">
          <p>{zustand.meldung}</p>
          <button type="button" className="btn" onClick={() => void holen()} disabled={!sendbar}>Nochmal versuchen</button>
        </div>
      ) : null}
      {zustand.art === 'ok' ? <SupportAnfrageErgebnis key={zustand.nr} vorschlag={zustand.vorschlag} /> : null}
    </div>
  );
}
