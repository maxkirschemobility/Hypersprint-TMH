'use client';

import { useState } from 'react';
import { KLEINSCHRIFT, PROTOTYP_TEXT, dankeText } from '../../lib/angebote';
import { abschlussNach, type Abschluss } from '../../lib/abschluss';
import { vornameAus } from '../../lib/check-senden';
import type { Ergebnis, KonfigZustand } from '../../lib/konfigurator';
import Dialog from '../ui/Dialog';
import AngebotVormerken from './AngebotVormerken';
import CheckSenden from './CheckSenden';
import { DruckblattImBrowser } from './Druckblatt';
import ErgebnisLeiste, { UMSETZEN } from './ErgebnisLeiste';
import InstallateurFinden from './InstallateurFinden';
import PdfSpeichern from './PdfSpeichern';
import { useVariante } from './variante';

type Form = 'wahl' | 'send' | 'find' | 'merken' | 'pdf';

/**
 * „So geht es weiter“ und die feste Leiste unten im Kunden-Ergebnis. „Angebot bei Installateur einholen“ öffnet die Wahl:
 * „Ich habe bereits einen Installateur“ (CheckSenden.tsx, sendet im Prototyp nichts) oder „Partnerinstallateur finden“
 * (InstallateurFinden.tsx, Lead an die API, erscheint im Portal); als Link darunter „Angebot vormerken“
 * (AngebotVormerken.tsx, erscheint auf /service/). Nach Senden bzw. Finden zeigt der Konfigurator über `onAbschluss`
 * den Abschlussbildschirm. „Angebot als PDF speichern“ fragt Name und E-Mail ab und lädt das Druckblatt als PDF herunter
 * (PdfSpeichern.tsx); Drucken über den Browser nutzt weiter das Druckblatt. Nur in der Endkunden-Variante.
 */
export default function Weiter({ z, e, onAbschluss = () => {} }: { z: KonfigZustand; e: Ergebnis; onAbschluss?: (a: Abschluss) => void }) {
  const [form, setForm] = useState<Form | null>(null);
  const [vorgemerkt, setVorgemerkt] = useState<string | null>(null);
  // Ein Dialog schließt sich beim Wechsel zum nächsten selbst: dann nicht den neuen mit zurücksetzen.
  const schliesse = (f: Form) => () => setForm((alt) => (alt === f ? null : alt));
  if (useVariante() !== 'kunde') return null;
  return (
    <>
      <section className="r-sec r-next" id="kf-handoff">
        <div className="r-sec-h"><h2>So geht es weiter</h2><p>Dein Check ist der Einstieg. Verbindlich wird es mit deinem Installateur.</p></div>
        <ol className="steps2">
          <li className="active"><span className="sn">1</span><div>
            <b>Mit deinem Installateur umsetzen</b>
            <small>Schick deinen Check an deinen Installateur oder finde einen Partnerbetrieb in deiner Nähe.</small>
            <button type="button" className="btn kf-umsetzen" onClick={() => setForm('wahl')}>{UMSETZEN}</button>
            {vorgemerkt != null ? (
              <div className="done" role="status"><strong>Angebot vorgemerkt</strong><span>{`${dankeText(vorgemerkt)} ${PROTOTYP_TEXT}`}</span></div>
            ) : null}
          </div></li>
          <li><span className="sn">2</span><div><b>Verbindlicher Installationscheck</b><small>Dein Installateur prüft vor Ort Stellplatz, Zählerschrank, PV-Anlage und Fahrzeug.</small></div></li>
          <li><span className="sn">3</span><div><b>Angebot für die Installation</b><small>Danach bekommst du ein verbindliches Angebot für die Installation der Wallbox.</small></div></li>
          <li><span className="sn">4</span><div><b>Kauf und Inbetriebnahme</b><small>{e.tarifAktiv
            ? 'Wallbox und Energiemanager kaufst du über deinen Installateur, dazu Smart Meter und eyond Home Stromtarif.'
            : 'Wallbox und Energiemanager kaufst du über deinen Installateur. Den eyond Home Stromtarif mit Smart Meter kannst du später dazunehmen.'}</small></div></li>
        </ol>
      </section>
      <ErgebnisLeiste e={e} onPdf={() => setForm('pdf')} onUmsetzen={() => setForm('wahl')} />
      <DruckblattImBrowser z={z} e={e} />

      <Dialog offen={form === 'wahl'} onSchliessen={schliesse('wahl')} titel={UMSETZEN} className="kf-umsetzen-dialog">
        <p>Wie möchtest du weitermachen?</p>
        <div className="ux-handoff-choices kf-umsetzen-wahl">
          <button className="ux-handoff-choice" type="button" onClick={() => setForm('send')}>
            <span><b>Ich habe bereits einen Installateur</b><small>Schick deinen Check an deinen Betrieb</small></span></button>
          <button className="ux-handoff-choice" type="button" onClick={() => setForm('find')}>
            <span><b>Partnerinstallateur finden</b><small>Ein Partnerbetrieb in deiner Nähe meldet sich</small></span></button>
        </div>
        <button type="button" className="kf-umsetzen-link" onClick={() => setForm('merken')}><b>Erst Angebot vormerken.</b> {KLEINSCHRIFT}</button>
      </Dialog>
      <Dialog offen={form === 'send'} onSchliessen={schliesse('send')} titel="An meinen Installateur senden" className="kf-umsetzen-dialog">
        {form === 'send' ? (
          <CheckSenden onAbbrechen={() => setForm(null)}
            onSenden={(f) => { setForm(null); onAbschluss(abschlussNach('send', vornameAus(f.name), f.email)); }} />
        ) : null}
      </Dialog>
      <InstallateurFinden z={z} e={e} offen={form === 'find'} onSchliessen={schliesse('find')}
        onGesendet={(vorname) => { setForm(null); onAbschluss(abschlussNach('find', vorname)); }} />
      <PdfSpeichern z={z} e={e} offen={form === 'pdf'} onSchliessen={schliesse('pdf')} />
      <AngebotVormerken z={z} e={e} offen={form === 'merken'} onSchliessen={schliesse('merken')}
        onGesendet={(mail) => { setVorgemerkt(mail); setForm(null); }} />
    </>
  );
}
