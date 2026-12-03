import { CATEGORY_LABEL } from '../../lib/kompatibilitaet';
import KlasseBadge from '../kompatibilitaet/KlasseBadge';
import { erkanntName, type Erkannt, type Passung } from '../../lib/typenschild';
import './typenschild.css';

const ERKLAERUNG = {
  kompatibel: 'Das Gerät steht in unserer Liste und lässt sich einbinden.',
  'nicht-gelistet': 'Das heißt nicht, dass es nicht geht. Viele Geräte lassen sich trotzdem über SG Ready oder EEBus einbinden. Frag im Zweifel nach.',
  'nicht-kompatibel': 'Dieses Gerät lässt sich nach unserem Stand nicht einbinden.',
} as const;

/** Ergebnis der Typenschild-Erkennung im Stil des Kompatibilitätschecks. inBestellung: ohne Hinweise auf Suchfeld und Liste. */
export default function ErkanntKarte({ erkannt, passung, inBestellung = false }: { erkannt: Erkannt; passung: Passung; inBestellung?: boolean }) {
  const k = passung.klasse;
  return (
    <div className={`compat-result compat-result--${k ?? 'nicht-gelistet'} ts-karte`} role="status">
      <p className="ts-karte__kopf">
        <span>Erkannt: <strong>{erkanntName(erkannt)}</strong>{erkannt.kategorie ? <small> · {CATEGORY_LABEL[erkannt.kategorie]}</small> : null}</span>
        <KlasseBadge klasse={k} />
      </p>
      <p>
        {k ? ERKLAERUNG[k] : 'Zu diesem Modell gibt es Einträge mit unterschiedlichem Status. Prüf dein genaues Modell, im Zweifel hilft dein Installateur.'}
        {k && !inBestellung && !passung.genau && passung.treffer.length ? ` Wir haben die Liste nach „${passung.suchbegriff}“ gefiltert, prüf dein genaues Modell.` : ''}
      </p>
      {erkannt.sicherheit !== 'hoch' ? <p className="ts-karte__unsicher">Das Foto war nicht ganz eindeutig. Stimmt die Bezeichnung? {inBestellung ? 'Sonst korrigier die Angabe unten.' : 'Sonst korrigier sie im Suchfeld.'}</p> : null}
    </div>
  );
}
