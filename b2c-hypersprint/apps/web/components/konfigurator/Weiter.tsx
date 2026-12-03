'use client';

import { useState } from 'react';
import { KLEINSCHRIFT, PROTOTYP_TEXT, dankeText } from '../../lib/angebote';
import { abschlussNach, type Abschluss } from '../../lib/abschluss';
import { vornameAus } from '../../lib/check-senden';
import type { Ergebnis, KonfigZustand } from '../../lib/konfigurator';
import AngebotVormerken from './AngebotVormerken';
import CheckSenden from './CheckSenden';
import InstallateurFinden from './InstallateurFinden';
import { useVariante } from './variante';
import './angebot-vormerken.css';

type Form = 'send' | 'find' | 'merken';

/**
 * „So geht es weiter“: Übergabe an den Installateur. „Installateur finden“ öffnet den Dialog, der den Lead an die API schickt
 * (erscheint im Installateur-Portal); „Angebot vormerken“ öffnet den Dialog, der die Vormerkung an die API schickt
 * (erscheint auf /service/); „An meinen Installateur senden“ fragt Name und E-Mail ab (CheckSenden.tsx), sendet im Prototyp aber nichts. Nach „Installateur finden“ und
 * „An meinen Installateur senden“ zeigt der Konfigurator über `onAbschluss` den Abschlussbildschirm (Abschluss.tsx).
 * Nur in der Endkunden-Variante.
 */
export default function Weiter({ z, e, onAbschluss = () => {} }: { z: KonfigZustand; e: Ergebnis; onAbschluss?: (a: Abschluss) => void }) {
  const [form, setForm] = useState<Form | null>(null);
  const [fertig, setFertig] = useState<'merken' | null>(null);
  const [vorgemerkt, setVorgemerkt] = useState('');
  const waehle = (f: Form) => { setForm(f); setFertig(null); };
  if (useVariante() !== 'kunde') return null;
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
          <InstallateurFinden z={z} e={e} offen={form === 'find'} onSchliessen={() => setForm(null)} onGesendet={(vorname) => { setForm(null); onAbschluss(abschlussNach('find', vorname)); }} />
          <AngebotVormerken z={z} e={e} offen={form === 'merken'} onSchliessen={() => setForm(null)} onGesendet={(mail) => { setVorgemerkt(mail); setFertig('merken'); setForm(null); }} />
          {fertig ? (
            <div className="done" role="status"><strong>Angebot vorgemerkt</strong>
              <span>{`${dankeText(vorgemerkt)} ${PROTOTYP_TEXT}`}</span></div>
          ) : form === 'send' ? (
            <CheckSenden onAbbrechen={() => setForm(null)}
              onSenden={(f) => { setForm(null); onAbschluss(abschlussNach('send', vornameAus(f.name), f.email)); }} />
          ) : null}
        </div></li>
        <li><span className="sn">2</span><div><b>Verbindlicher Installationscheck</b><small>Dein Installateur prüft vor Ort, ob die Voraussetzungen bei dir wirklich passen: Stellplatz, Zählerschrank, PV-Anlage und Fahrzeug.</small></div></li>
        <li><span className="sn">3</span><div><b>Angebot für die Installation</b><small>Auf Basis des Checks erstellt dein Installateur ein verbindliches Angebot für die Installation der Wallbox.</small></div></li>
        <li><span className="sn">4</span><div><b>Kauf und Inbetriebnahme</b><small>Wallbox und Energiemanager kaufst du über deinen Installateur. Optional dazu: Smart Meter und eyond Stromtarif.</small></div></li>
      </ol>
    </section>
  );
}
