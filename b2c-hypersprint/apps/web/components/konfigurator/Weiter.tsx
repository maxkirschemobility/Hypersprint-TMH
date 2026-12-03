'use client';

import { useState } from 'react';
import { KLEINSCHRIFT, PROTOTYP_TEXT, dankeText } from '../../lib/angebote';
import { DANKE_TEXT } from '../../lib/leads';
import { mailOk, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import AngebotVormerken from './AngebotVormerken';
import InstallateurFinden from './InstallateurFinden';
import { useVariante } from './variante';
import './angebot-vormerken.css';

type Form = 'send' | 'find' | 'merken';

/**
 * „So geht es weiter“: Übergabe an den Installateur. „Installateur finden“ öffnet den Dialog, der den Lead an die API schickt
 * (erscheint im Installateur-Portal); „Angebot vormerken“ öffnet den Dialog, der die Vormerkung an die API schickt
 * (erscheint auf /service/); „An meinen Installateur senden“ ist weiter nur eine Bestätigung im UI.
 * Nur in der Endkunden-Variante.
 */
export default function Weiter({ z, e }: { z: KonfigZustand; e: Ergebnis }) {
  const [form, setForm] = useState<Form | null>(null);
  const [fertig, setFertig] = useState<Form | null>(null);
  const [werte, setWerte] = useState({ firma: '', instEmail: '' });
  const [vorgemerkt, setVorgemerkt] = useState('');
  const ok = mailOk(werte.instEmail);
  const waehle = (f: Form) => { setForm(f); setFertig(null); };
  if (useVariante() !== 'kunde') return null;
  const feld = (key: keyof typeof werte, label: string, typ: 'text' | 'email' = 'text') => (
    <label>{label}
      <input id={`kf-handoff-${key}`} type={typ} value={werte[key]} autoComplete={typ === 'email' ? 'email' : undefined}
        onChange={(ev) => setWerte({ ...werte, [key]: ev.target.value })} />
    </label>
  );
  return (
    <section className="r-sec r-next" id="kf-handoff">
      <div className="r-sec-h"><h2>So geht es weiter</h2><p>Dein Check ist der Einstieg. Verbindlich wird es mit deinem Installateur.</p></div>
      <ol className="steps2">
        <li className="active"><span className="sn">1</span><div>
          <b>Installateur wählen</b>
          <small>Schick deinen Check an deinen Installateur oder finde einen Partnerbetrieb in deiner Nähe.</small>
          <div className="ux-handoff-choices av-drei">
            <button className="ux-handoff-choice" type="button" aria-pressed={form === 'send'} onClick={() => waehle('send')}>
              <span><b>An meinen Installateur senden</b><small>Mit deinem vertrauten Betrieb weitergehen</small></span></button>
            <button className="ux-handoff-choice" type="button" aria-pressed={form === 'find'} onClick={() => waehle('find')}>
              <span><b>Installateur finden</b><small>Partnerbetrieb in deiner Nähe</small></span></button>
            <button className="ux-handoff-choice" type="button" aria-pressed={form === 'merken'} onClick={() => waehle('merken')}>
              <span><b>Angebot vormerken</b><small>{KLEINSCHRIFT}</small></span></button>
          </div>
          <InstallateurFinden z={z} e={e} offen={form === 'find'} onSchliessen={() => setForm(null)} onGesendet={() => { setFertig('find'); setForm(null); }} />
          <AngebotVormerken z={z} e={e} offen={form === 'merken'} onSchliessen={() => setForm(null)} onGesendet={(mail) => { setVorgemerkt(mail); setFertig('merken'); setForm(null); }} />
          {fertig ? (
            <div className="done" role="status"><strong>{fertig === 'find' ? 'Anfrage gesendet' : fertig === 'merken' ? 'Angebot vorgemerkt' : 'Wir melden uns'}</strong>
              <span>{fertig === 'find'
                ? DANKE_TEXT
                : fertig === 'merken'
                ? `${dankeText(vorgemerkt)} ${PROTOTYP_TEXT}`
                : 'Dein Installateur würde dein Setup, deinen Wechseltermin und alle Rechenannahmen erhalten und den Installationscheck mit dir vereinbaren. In diesem Prototyp wird nichts gesendet.'}</span></div>
          ) : form === 'send' ? (
            <div className="form ux-handoff-form">
              <div className="ux-form-fields">{feld('firma', 'Betrieb')}{feld('instEmail', 'E-Mail deines Installateurs', 'email')}</div>
              <p className="ux-helper">Prototyp: Diese Angaben werden nicht gesendet oder gespeichert.</p>
              <div className="ux-form-actions">
                <button className="btn" type="button" disabled={!ok} onClick={() => { setFertig(form); setForm(null); }}>Check senden</button>
                <button className="cancel" type="button" onClick={() => setForm(null)}>Abbrechen</button>
              </div>
            </div>
          ) : null}
        </div></li>
        <li><span className="sn">2</span><div><b>Verbindlicher Installationscheck</b><small>Dein Installateur prüft vor Ort, ob die Voraussetzungen bei dir wirklich passen: Stellplatz, Zählerschrank, PV-Anlage und Fahrzeug.</small></div></li>
        <li><span className="sn">3</span><div><b>Angebot für die Installation</b><small>Auf Basis des Checks erstellt dein Installateur ein verbindliches Angebot für die Installation der Wallbox.</small></div></li>
        <li><span className="sn">4</span><div><b>Kauf und Inbetriebnahme</b><small>Wallbox und Energiemanager kaufst du über deinen Installateur. Optional dazu: Smart Meter und eyond Stromtarif.</small></div></li>
      </ol>
    </section>
  );
}
