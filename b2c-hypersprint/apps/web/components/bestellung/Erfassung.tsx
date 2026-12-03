'use client';

import { useState } from 'react';
import { DEVICES } from '../../lib/kompatibilitaet';
import { BESTAND_FELD, bestePassung, uebernimmFoto, type Erkannt, type Passung } from '../../lib/typenschild';
import ErkanntKarte from '../typenschild/ErkanntKarte';
import TypenschildFoto from '../typenschild/TypenschildFoto';
import { startPassport, vorbelegt, type Passport } from '../../lib/bestellung';
import type { Aendern } from './Bestellung';
import { Auswahl, Eingabe, JA_NEIN, Kopf } from './Felder';

type Props = { p: Passport; aendern: Aendern };

const SEGMENT_TEXT = { hot: 'PV-Anlage und Heimspeicher', medium: 'PV-Anlage', cold: 'Wallbox oder noch nichts' } as const;

export function Plz({ p, aendern }: Props) {
  return (
    <>
      <Kopf titel="Wo steht dein Haus?">Mit deiner Postleitzahl zeigen wir dir das Angebot und Installateure in deiner Nähe. Deine Kontaktdaten fragen wir erst ganz am Ende.</Kopf>
      {p.segment ? <p className="bs-info">Aus deiner E-Mail wissen wir schon: Bei dir ist {SEGMENT_TEXT[p.segment]} vorhanden{p.smartMeterVariante === 'mit' ? ', mit Smart Meter' : ''}. Das haben wir vorausgefüllt.</p> : null}
      <Eingabe label="Postleitzahl" value={p.plz} modus="numeric" auto="postal-code" onChange={(v) => aendern((d) => { d.plz = v.replace(/\D/g, '').slice(0, 5); })} />
    </>
  );
}

export function Objekt({ p, aendern }: Props) {
  const o = p.objekt;
  return (
    <>
      <Kopf titel="Dein Haus und der Einbauort">So weiß dein Installateur, wie die Wallbox angeschlossen wird.</Kopf>
      <Auswahl label="Wohnsituation" value={o.wohnsituation} onChange={(v) => aendern((d) => { d.objekt.wohnsituation = v; })}
        options={[{ value: 'efh', label: 'Einfamilienhaus' }, { value: 'mfh', label: 'Mehrfamilienhaus' }, { value: 'wohnung', label: 'Wohnung' }, { value: 'sonstiges', label: 'Sonstiges' }]} />
      <Auswahl label="Eigentum oder Miete" value={o.eigentum} onChange={(v) => aendern((d) => { d.objekt.eigentum = v; })}
        options={[{ value: 'eigentum', label: 'Eigentümer:in' }, { value: 'miete', label: 'Mieter:in' }]}
        hinweis={o.eigentum === 'miete' ? 'Bei Miete brauchst du die Zustimmung der Eigentümer:in.' : undefined} />
      <Auswahl label="Wird das Haus heute mit Strom versorgt?" value={o.strom} onChange={(v) => aendern((d) => { d.objekt.strom = v; })}
        options={[{ value: 'ja', label: 'Ja' }, { value: 'nein', label: 'Nein' }, { value: 'unsicher', label: 'Unsicher' }]}
        hinweis={o.strom === 'nein' ? 'Dann ist ein Netzanschluss nötig. Dein Installateur prüft das vorab.' : undefined} />
      <Auswahl label="Wo soll die Wallbox hin?" value={o.installationsort} onChange={(v) => aendern((d) => { d.objekt.installationsort = v; })}
        options={[{ value: 'garage', label: 'Garage' }, { value: 'carport', label: 'Carport' }, { value: 'stellplatz', label: 'Stellplatz' }, { value: 'hauswand', label: 'Hauswand' }, { value: 'sonstiges', label: 'Sonstiges' }]} />
      <Auswahl label="Hast du einen eigenen Stellplatz?" value={o.stellplatz} options={[...JA_NEIN]} onChange={(v) => aendern((d) => { d.objekt.stellplatz = v; })} />
    </>
  );
}

function Foto({ label, zeigt, url, setzen }: { label: string; zeigt: string; url: string | null; setzen: (u: string | null) => void }) {
  return (
    <div className="bs-foto">
      {url ? <img src={url} alt={label} /> : <div className="bs-foto__leer" aria-hidden="true">Foto</div>}
      <div>
        <b>{label}</b>
        <span>{zeigt}</span>
        <label className="chip bs-foto__knopf">
          {url ? 'Anderes Foto' : 'Foto aufnehmen oder wählen'}
          <input type="file" accept="image/*" capture="environment" className="sr-only"
            onChange={(e) => { const f = e.target.files?.[0]; setzen(f ? URL.createObjectURL(f) : null); }} />
        </label>
      </div>
    </div>
  );
}

export function Fotos({ p, aendern }: Props) {
  const fehlen = !p.fotos.installationsort || !p.fotos.zaehlerschrank;
  return (
    <>
      <Kopf titel="Zwei Fotos sparen dir einen Termin">Dein Installateur sieht vorab, wie es bei dir aussieht. Am besten aus etwa 2 Metern Abstand und bei gutem Licht. Bitte keine Personen oder Kennzeichen im Bild.</Kopf>
      <Foto label="Einbauort" zeigt="Garage, Carport, Stellplatz oder Hauswand" url={p.fotos.installationsort} setzen={(u) => aendern((d) => { d.fotos.installationsort = u; })} />
      <Foto label="Zählerschrank" zeigt="Geöffnet, Zähler und Sicherungen gut sichtbar" url={p.fotos.zaehlerschrank} setzen={(u) => aendern((d) => { d.fotos.zaehlerschrank = u; })} />
      {fehlen ? <p className="bs-info">Du kannst auch ohne Fotos weitermachen. Dann vereinbart dein Installateur einen Termin vor Ort.</p> : null}
    </>
  );
}

export function Check({ p, aendern }: Props) {
  const c = p.check;
  const set = <K extends keyof Passport['check']>(k: K, v: Passport['check'][K]) => aendern((d) => { d.check[k] = v; });
  const vorlage = startPassport(p.segment, p.smartMeterVariante).check;
  const [foto, setFoto] = useState<{ erkannt: Erkannt; passung: Passung } | null>(null);
  const ausFoto = (erkannt: Erkannt) => {
    setFoto({ erkannt, passung: bestePassung(DEVICES, erkannt) });
    aendern((d) => { uebernimmFoto(d, erkannt); });
  };
  const fotoFeld = foto?.erkannt.kategorie ? BESTAND_FELD[foto.erkannt.kategorie] : null;
  const marke = (k: keyof Passport['check']): boolean | string => {
    const ausFotoName = k in p.ausFoto ? p.ausFoto[k as keyof Passport['ausFoto']] : undefined;
    if (ausFotoName && c[k] === 'ja') return `aus Foto erkannt: ${ausFotoName}`;
    return vorbelegt(p.segment, p.smartMeterVariante).includes(k) && c[k] === vorlage[k];
  };
  return (
    <>
      <Kopf titel="Was ist bei dir schon da?">Daraus stellen wir dein Angebot zusammen. Vorausgefülltes kannst du ändern.</Kopf>
      <div className="bs-ts">
        <TypenschildFoto onErkannt={ausFoto} hinweis="Fotografier das Typenschild von Wechselrichter, Speicher, Wallbox oder Smart Meter. Wir tragen das Gerät für dich ein." />
        {foto ? <ErkanntKarte erkannt={foto.erkannt} passung={foto.passung} inBestellung /> : null}
        {foto && !fotoFeld ? <p className="bs-info">Dieses Gerät fragen wir hier nicht ab. Dein Installateur sieht es sich vor Ort an.</p> : null}
      </div>
      <Auswahl label="Smart Meter" marke={marke('smartMeter')} value={c.smartMeter} onChange={(v) => set('smartMeter', v)}
        options={[{ value: 'ja', label: 'Ja' }, { value: 'nein', label: 'Nein' }, { value: 'unbekannt', label: 'Weiß nicht' }]} />
      <Auswahl label="PV-Anlage" marke={marke('pv')} value={c.pv} options={[...JA_NEIN]} onChange={(v) => set('pv', v)} />
      {c.pv === 'ja' ? <Eingabe label="Leistung der PV-Anlage" einheit="kWp" modus="decimal" value={c.pvKwp} onChange={(v) => set('pvKwp', v)} /> : null}
      <Auswahl label="Heimspeicher" marke={marke('speicher')} value={c.speicher} options={[...JA_NEIN]} onChange={(v) => set('speicher', v)} />
      {c.speicher === 'ja' ? <Eingabe label="Kapazität des Speichers" einheit="kWh" modus="decimal" value={c.speicherKwh} onChange={(v) => set('speicherKwh', v)} /> : null}
      <Auswahl label="Wallbox" marke={marke('wallbox')} value={c.wallbox} options={[...JA_NEIN]} onChange={(v) => set('wallbox', v)} />
      {c.wallbox === 'ja' ? (
        <Auswahl label="Ist deine Wallbox bidirektional?" value={c.wallboxBidi} onChange={(v) => set('wallboxBidi', v)}
          options={[{ value: 'ja', label: 'Ja' }, { value: 'nein', label: 'Nein' }, { value: 'unbekannt', label: 'Weiß nicht' }]}
          hinweis="Ob sie passt, prüft dein Installateur." />
      ) : null}
      <Auswahl label="Energiemanagement (HEMS)" value={c.hems} options={[...JA_NEIN]} onChange={(v) => set('hems', v)} />
      <Eingabe label="Jahresstromverbrauch" einheit="kWh" modus="numeric" value={c.verbrauchKwh} onChange={(v) => set('verbrauchKwh', v)} />
      <Auswahl label="Kann dein Auto bidirektional laden?" value={c.fahrzeugBidi} onChange={(v) => set('fahrzeugBidi', v)}
        options={[{ value: 'ja', label: 'Ja' }, { value: 'nein', label: 'Nein' }, { value: 'geplant', label: 'Neues Auto geplant' }, { value: 'unbekannt', label: 'Weiß nicht' }]} />
      <Eingabe label="Wie lange steht dein Auto am Tag zu Hause?" einheit="Stunden" modus="numeric" optional value={c.standzeitStunden} onChange={(v) => set('standzeitStunden', v)} />
    </>
  );
}
