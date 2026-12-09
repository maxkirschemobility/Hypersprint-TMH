'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { IBN_GERAETE } from '../../content/partner/inbetriebnahme';
import {
  alsAnfrage, anfrageSenden, BETREFF_IDS, GERAET_LABEL, GRENZEN, LEERES_FORMULAR, NUMMER_LABEL, pruefe, ROLLE_LABEL, ROLLEN, rolleAusUrl, VERKAUF_LINK,
  type Feld, type Kontaktanfrage, type KontaktFormular,
} from '../../lib/supportkontakt';
import Segmente from '../ui/Segmente';
import SupportBestaetigung from './SupportBestaetigung';
import SupportDateien from './SupportDateien';
import './support.css';

const ROLLE_OPTIONEN = ROLLEN.map((r) => ({ wert: r, label: ROLLE_LABEL[r] }));
const GERAET_OPTIONEN = BETREFF_IDS.map((g) => ({ wert: g, label: GERAET_LABEL[g] }));
type Stand = { art: 'offen' } | { art: 'sendet' } | { art: 'fehler'; meldung: string } | { art: 'gesendet'; anfrage: Kontaktanfrage };

/** Support-Kontaktformular für Kund:innen und Installateure. Fehler erscheinen erst nach dem ersten Absendeversuch. */
export default function SupportFormular({ start = LEERES_FORMULAR }: { start?: KontaktFormular }) {
  const [f, setF] = useState<KontaktFormular>(start);
  const [versucht, setVersucht] = useState(false);
  const [stand, setStand] = useState<Stand>({ art: 'offen' });
  const setze = (teil: Partial<KontaktFormular>) => setF((alt) => ({ ...alt, ...teil }));

  // Vorbelegung über ?rolle=… (im Effekt, weil die Seite statisch exportiert wird).
  useEffect(() => {
    const rolle = rolleAusUrl(window.location.search);
    if (rolle) setF((alt) => (alt.rolle ? alt : { ...alt, rolle }));
  }, []);

  const fehler = versucht ? pruefe(f) : {};
  const geraet = IBN_GERAETE.find((g) => g.id === f.geraet);
  const nummerLabel = f.rolle ? NUMMER_LABEL[f.rolle] : 'Kundennummer bzw. Partnernummer';
  const zeichen = f.beschreibung.trim().length;

  async function absenden(ev: FormEvent) {
    ev.preventDefault();
    setVersucht(true);
    const daten = alsAnfrage(f);
    if (!daten) {
      // Zum ersten Feld mit Fehler springen, damit die Meldung nicht übersehen wird.
      const erstes = Object.keys(pruefe(f))[0];
      document.getElementById(`sk-${erstes}`)?.focus();
      return;
    }
    setStand({ art: 'sendet' });
    const r = await anfrageSenden(daten);
    setStand(r.art === 'ok' ? { art: 'gesendet', anfrage: { ...daten, ticket: r.ticket, zeit: new Date().toISOString() } } : r);
  }

  if (stand.art === 'gesendet') {
    return <SupportBestaetigung anfrage={stand.anfrage} neu={() => { setF({ ...LEERES_FORMULAR, rolle: f.rolle }); setVersucht(false); setStand({ art: 'offen' }); }} />;
  }

  const eingabe = (feld: Exclude<Feld, 'rolle' | 'geraet' | 'beschreibung'>, extra: Record<string, unknown> = {}) => ({
    id: `sk-${feld}`, name: feld, className: 'input sk-input', value: f[feld],
    'aria-invalid': fehler[feld] ? true : undefined,
    'aria-describedby': `sk-${feld}-info`,
    onChange: (e: { target: { value: string } }) => setze({ [feld]: e.target.value }),
    ...extra,
  });

  return (
    <form className="sk" noValidate onSubmit={absenden}>
      <p className="sk-verkauf">
        Dieses Formular ist für Support bei Geräten, die schon bei dir sind. Für Fragen vor dem Kauf nutze bitte{' '}
        {f.rolle === 'installateur'
          ? <a href={VERKAUF_LINK.installateur}>die Seite für Installateure</a>
          : f.rolle === 'endkunde'
            ? <a href={VERKAUF_LINK.endkunde}>die Seite von eyond Home</a>
            : <><a href={VERKAUF_LINK.endkunde}>die Seite von eyond Home</a> oder <a href={VERKAUF_LINK.installateur}>die Seite für Installateure</a></>}.
      </p>

      <div className="sk-block">
        <Gruppe id="sk-rolle" label="Ich bin" fehler={fehler.rolle}>
          <Segmente optionen={ROLLE_OPTIONEN} wert={f.rolle} onWahl={(rolle) => setze({ rolle })} beschriftetVon="sk-rolle-label" />
        </Gruppe>
        <Gruppe id="sk-geraet" label="Mein Problem betrifft" fehler={fehler.geraet}>
          <Segmente optionen={GERAET_OPTIONEN} wert={f.geraet} onWahl={(g) => setze({ geraet: g })} beschriftetVon="sk-geraet-label" className="sk-geraete" />
        </Gruppe>
      </div>

      <div className="sk-block">
        <Zeile feld="nummer" label={nummerLabel} fehler={fehler.nummer}
          hinweis={f.rolle === 'installateur' ? 'Steht in deinen Partnerunterlagen.' : 'Steht auf deiner Rechnung oder Auftragsbestätigung.'}>
          <input {...eingabe('nummer', { disabled: f.nummerFehlt, maxLength: GRENZEN.nummer + 10, autoComplete: 'off' })} />
        </Zeile>
        <label className="sk-haken">
          <input type="checkbox" checked={f.nummerFehlt} onChange={(e) => setze({ nummerFehlt: e.target.checked })} />
          Habe ich gerade nicht zur Hand
        </label>
      </div>

      <fieldset className="sk-block sk-kontakt">
        <legend>Kontaktdaten</legend>
        <Zeile feld="name" label="Name" fehler={fehler.name}>
          <input {...eingabe('name', { autoComplete: 'name', maxLength: GRENZEN.name + 20 })} />
        </Zeile>
        <Zeile feld="anschrift" label="Anschrift" fehler={fehler.anschrift} hinweis="Straße, Hausnummer, PLZ und Ort – dort, wo das Gerät steht.">
          <input {...eingabe('anschrift', { autoComplete: 'street-address', maxLength: GRENZEN.anschrift + 50 })} />
        </Zeile>
        <div className="sk-zwei">
          <Zeile feld="handy" label="Handynummer" fehler={fehler.handy}>
            <input {...eingabe('handy', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })} />
          </Zeile>
          <Zeile feld="email" label="E-Mail" fehler={fehler.email}>
            <input {...eingabe('email', { type: 'email', inputMode: 'email', autoComplete: 'email' })} />
          </Zeile>
        </div>
      </fieldset>

      {f.geraet === 'tarif' ? null : <div className="sk-block">
        <Zeile feld="seriennummer" label="Seriennummer des Geräts" fehler={fehler.seriennummer}
          hinweis={geraet ? `${geraet.wo}.` : 'Die Seriennummer steht auf dem Typenschild des Geräts.'}>
          <input {...eingabe('seriennummer', {
            placeholder: geraet ? `z. B. ${geraet.beispiel}` : undefined, autoCapitalize: 'characters', autoComplete: 'off', spellCheck: false,
          })} />
        </Zeile>
      </div>}

      <div className="sk-block">
        <div className="sk-zeile">
          <label className="sk-label" htmlFor="sk-beschreibung">
            Beschreibung des Anliegens
            <small className={zeichen > GRENZEN.beschreibungMax ? 'sk-zaehler sk-zaehler--zu-lang' : 'sk-zaehler'}>{`${zeichen}/${GRENZEN.beschreibungMax}`}</small>
          </label>
          <textarea id="sk-beschreibung" name="beschreibung" className="input sk-input sk-text" rows={6} value={f.beschreibung}
            aria-invalid={fehler.beschreibung ? true : undefined} aria-describedby="sk-beschreibung-info"
            placeholder={f.geraet === 'tarif' ? 'Worum geht es? Zum Beispiel deine Rechnung, deinen Abschlag oder den Bonus.' : 'Was passiert, seit wann, und was zeigt das Gerät an (z. B. Farbe der LED oder Fehlercode)?'}
            onChange={(e) => setze({ beschreibung: e.target.value })} />
          <Info id="sk-beschreibung-info" fehler={fehler.beschreibung} />
        </div>
        <SupportDateien dateien={f.dateien} aendere={(dateien) => setze({ dateien })} />
      </div>

      {stand.art === 'fehler' ? <p className="sk-meldung" role="alert">{stand.meldung}</p> : null}
      {versucht && Object.keys(fehler).length ? <p className="sk-meldung" role="status">Bitte prüf die markierten Felder.</p> : null}
      <button type="submit" className="btn sk-senden" disabled={stand.art === 'sendet'}>
        {stand.art === 'sendet' ? 'Wird gesendet …' : 'Anfrage an den Support senden'}
      </button>
    </form>
  );
}

function Info({ id, fehler, hinweis }: { id: string; fehler?: string; hinweis?: string }) {
  if (fehler) return <p id={id} className="sk-fehler" role="alert">{fehler}</p>;
  return hinweis ? <p id={id} className="sk-hinweis">{hinweis}</p> : null;
}

function Zeile({ feld, label, fehler, hinweis, children }: { feld: Feld; label: string; fehler?: string; hinweis?: string; children: ReactNode }) {
  return (
    <div className="sk-zeile">
      <label className="sk-label" htmlFor={`sk-${feld}`}>{label}</label>
      {children}
      <Info id={`sk-${feld}-info`} fehler={fehler} hinweis={hinweis} />
    </div>
  );
}

/** Auswahl (Segmente) mit sichtbarem Label und Fehlermeldung. Das Gruppen-Element ist fokussierbar, damit ein Fehler angesprungen werden kann. */
function Gruppe({ id, label, fehler, children }: { id: string; label: string; fehler?: string; children: ReactNode }) {
  return (
    <div className="sk-zeile" id={id} tabIndex={-1}>
      <span className="sk-label" id={`${id}-label`}>{label}</span>
      {children}
      <Info id={`${id}-info`} fehler={fehler} />
    </div>
  );
}
