'use client';

import { EINWILLIGUNGEN, REAKTION_ANNAHME, SMART_METER_PARTNER } from '../../content/bestellung';
import { useEffect, useLayoutEffect, useState } from 'react';
import { angebot, installateure, passportFuerApi, pruefpunkte, type Passport } from '../../lib/bestellung';
import { useHochzaehlen } from '../../lib/useHochzaehlen';
import { holeBriefing, type Briefing } from '../../lib/briefing';
import { Formatiert, zeilenOhneAufzaehlung } from '../../lib/formatierung';
import type { Aendern } from './Bestellung';
import { Eingabe, Kopf } from './Felder';
import Faq from '../wissen/Faq';

const eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

const PUNKT_MS = 300;
const useVorMalen = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Wie viele Prüfpunkte schon sichtbar sind; null = alle und das Angebot (Server, reduzierte Bewegung, Ende). */
function useStaffel(anzahl: number): number | null {
  const [n, setN] = useState<number | null>(null);
  useVorMalen(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setN(0);
    let schritt = 0;
    const timer = window.setInterval(() => {
      schritt += 1;
      // Ein Schritt mehr als Punkte: kurze Pause, dann blendet das Angebot ein.
      if (schritt > anzahl) { window.clearInterval(timer); setN(null); } else setN(schritt);
    }, PUNKT_MS);
    return () => window.clearInterval(timer);
  }, [anzahl]);
  return n;
}

function Pruefung({ p, sichtbar }: { p: Passport; sichtbar: number | null }) {
  const punkte = pruefpunkte(p);
  const laeuft = sichtbar !== null;
  return (
    <div className="bs-pruef">
      <b>{laeuft ? 'Wir stellen deine Empfehlung zusammen …' : 'Das haben wir für dich geprüft'}</b>
      <ul>
        {punkte.slice(0, sichtbar ?? punkte.length).map((x) => (
          <li key={x.text} className={x.ok ? 'is-ok' : 'is-hinweis'}>
            <span className="bs-pruef__zeichen" aria-hidden="true">{x.ok ? '✓' : '!'}</span>
            <span className="sr-only">{x.ok ? 'In Ordnung: ' : 'Hinweis: '}</span>{x.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Angebot({ p }: { p: Passport }) {
  const a = angebot(p);
  const sichtbar = useStaffel(4);
  return (
    <>
      <Kopf titel="Deine Empfehlung">{a.id === 'hems' ? 'Deine Wallbox kann schon bidirektional laden. Dir fehlt nur noch das Energiemanagement.' : 'Wallbox und Energiemanagement arbeiten als ein System zusammen.'}</Kopf>
      <Pruefung p={p} sichtbar={sichtbar} />
      {sichtbar === null ? <AngebotKasten a={a} pv={p.check.pv === 'ja'} /> : null}
    </>
  );
}

function AngebotKasten({ a, pv }: { a: ReturnType<typeof angebot>; pv: boolean }) {
  const summe = useHochzaehlen(a.summe);
  return (
    <div className="bs-einblenden">
      <div className="bs-angebot">
        <span className="bs-angebot__kopf">Empfehlung für dein Haus</span>
        <b>{a.titel}</b>
        <ul>
          {a.positionen.map((x) => <li key={x.label}><span>{x.label}</span><span>{eur.format(x.preis)}</span></li>)}
        </ul>
        <p className="bs-angebot__summe"><span>Zusammen (UVP)</span><strong className="zahl">{eur.format(summe)}</strong></p>
        <p className="bs-angebot__summe"><span>Dazu Gebühr Energiemanager</span><span>{eur.format(a.gebuehrMonat)} pro Monat</span></p>
        <small>Unverbindliche Preisempfehlung. Der Endpreis kann je Installateur abweichen. Installationskosten sind nicht enthalten. Mit dem eyond Stromtarif läuft die Gebühr für den Energiemanager über deine Stromrechnung und ist bis zum Lieferbeginn kostenfrei.</small>
      </div>
      <div className="k-nutzen">
        <b>Was du davon hast</b>
        <ul>
          <li>{pv ? 'Mehr selbst erzeugten Strom nutzen: Dein Auto speichert Solarstrom für den Abend' : 'Günstig laden, wenn Strom billig ist'}</li>
          <li>Unabhängiger vom Netz, vor allem nachts</li>
        </ul>
      </div>
      {a.smartMeter ? (
        <div className="bs-info">
          <b>Smart Meter über {SMART_METER_PARTNER.name}</b><br />
          Einbau {eur.format(SMART_METER_PARTNER.einbau)}, innerhalb von {SMART_METER_PARTNER.dauer}. Messkosten ca. {SMART_METER_PARTNER.messkostenProJahr} € pro Jahr.
        </div>
      ) : null}
    </div>
  );
}

export function Simulation({ p }: { p: Passport }) {
  const c = p.check;
  const zeilen = [
    ['Jahresverbrauch', c.verbrauchKwh ? `${c.verbrauchKwh} kWh` : '–'],
    ['PV-Anlage', c.pv === 'ja' ? `${c.pvKwp} kWp` : 'keine'],
    ['Heimspeicher', c.speicher === 'ja' ? `${c.speicherKwh} kWh` : 'keiner'],
    ['Auto zu Hause', c.standzeitStunden ? `${c.standzeitStunden} h am Tag` : 'keine Angabe'],
  ];
  return (
    <>
      <Kopf titel="Was es dir bringt">Hier rechnen wir bald aus deinen Angaben Eigenverbrauch, Ersparnis und Vergütung pro Jahr.</Kopf>
      <dl className="bs-liste">
        {zeilen.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <div className="bs-platzhalter">
        <b>Berechnung folgt</b>
        <span>Die Berechnung für dein Haus ist in diesem Prototyp noch nicht verfügbar.</span>
        <span>Unverbindliche Schätzung. Die Werte hängen von Tarif, Nutzung und Installation ab.</span>
      </div>
      <a className="chip" href="/zeitraffer/" target="_blank" rel="noreferrer">Beispieltag mit Bidi ansehen</a>
    </>
  );
}

export function Installateur({ p, aendern }: { p: Passport; aendern: Aendern }) {
  return (
    <>
      <Kopf titel="Wer soll dein Haus prüfen?">Fünf Partnerbetriebe in der Nähe von {p.plz}. Premium-Partner stehen oben.</Kopf>
      <div className="bs-partner" role="radiogroup" aria-label="Installateur">
        {installateure().map((i) => (
          <button key={i.id} type="button" role="radio" aria-checked={p.installateur === i.id} className="bs-partner__item"
            onClick={() => aendern((d) => { d.installateur = i.id; })}>
            <span className="bs-partner__kopf"><b>{i.name}</b>{i.premium ? <span className="bs-pill">Premium</span> : null}</span>
            <span>{i.km} km entfernt · {i.kompetenzen.join(', ')}</span>
          </button>
        ))}
      </div>
      <p className="bs-info">Beispielbetriebe für diesen Prototyp.</p>
    </>
  );
}

export function Kontakt({ p, aendern }: { p: Passport; aendern: Aendern }) {
  const k = p.kontakt;
  const set = <K extends keyof Passport['kontakt']>(key: K, v: string) => aendern((d) => { d.kontakt[key] = v; });
  const partner = installateure().find((i) => i.id === p.installateur);
  const a = angebot(p);
  return (
    <>
      <Kopf titel="Fast geschafft">Prüf deine Anfrage und sag uns, wie dein Installateur dich erreicht.</Kopf>
      <dl className="bs-liste">
        <div><dt>Angebot</dt><dd>{a.titel}, {eur.format(a.summe)} UVP</dd></div>
        <div><dt>Installateur</dt><dd>{partner?.name ?? '–'}</dd></div>
        <div><dt>Fotos</dt><dd>{p.fotos.installationsort && p.fotos.zaehlerschrank ? 'beide da' : 'fehlen, Termin vor Ort nötig'}</dd></div>
      </dl>
      <div className="bs-zwei">
        <Eingabe label="Vorname" auto="given-name" value={k.vorname} onChange={(v) => set('vorname', v)} />
        <Eingabe label="Nachname" auto="family-name" value={k.nachname} onChange={(v) => set('nachname', v)} />
        <Eingabe label="E-Mail" typ="email" modus="email" auto="email" value={k.email} onChange={(v) => set('email', v)} />
        <Eingabe label="Telefon" typ="tel" modus="tel" auto="tel" value={k.telefon} onChange={(v) => set('telefon', v)} />
      </div>
      <Eingabe label="Straße und Hausnummer der Installation" auto="street-address" value={k.adresse} onChange={(v) => set('adresse', v)} />
      <fieldset className="bs-einwilligungen">
        <legend>Einwilligungen</legend>
        {EINWILLIGUNGEN.map((e) => (
          <label key={e.id} className="bs-check">
            <input type="checkbox" checked={p.einwilligungen[e.id]} onChange={(ev) => aendern((d) => { d.einwilligungen[e.id] = ev.target.checked; })} />
            <span>{e.label}{e.pflicht ? ' (nötig für die Anfrage)' : ' (optional)'}</span>
          </label>
        ))}
      </fieldset>
    </>
  );
}

export function Danke({ p }: { p: Passport }) {
  const partner = installateure().find((i) => i.id === p.installateur);
  const [briefing, setBriefing] = useState<Briefing | null | undefined>(undefined);
  useEffect(() => {
    let aktiv = true;
    void holeBriefing(passportFuerApi(p)).then((b) => { if (aktiv) setBriefing(b); });
    return () => { aktiv = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const zeilen = briefing ? zeilenOhneAufzaehlung(briefing.text) : [];
  return (
    <section className="bs-karte bs-danke" role="status">
      <h2>Danke, {p.kontakt.vorname}!</h2>
      <p>Deine Anfrage ist bei <b>{partner?.name}</b>. Du bekommst eine Bestätigung an {p.kontakt.email}. Dein Installateur meldet sich innerhalb von {REAKTION_ANNAHME}.</p>
      {briefing !== null ? (
        <div className="bs-briefing">
          <h3>Das bekommt dein Installateur</h3>
          {briefing === undefined ? <p>Wird zusammengestellt …</p> : (
            <>
              <ul>{zeilen.map((z, i) => <li key={i}><Formatiert text={z} /></li>)}</ul>
              {briefing.quelle === 'llm' ? <small>Automatisch aus deinen Angaben erstellt</small> : null}
            </>
          )}
        </div>
      ) : null}
      <div className="k-hilfe">
        <b>Fragen? Wir sind für dich da</b>
        <a href="tel:+498000000000">0800 000 000 (Beispiel)</a>
        <span>Mo–Fr 7–18 Uhr</span>
        <span>Dein Installateur meldet sich außerdem persönlich.</span>
      </div>
      <Faq />
      <details>
        <summary>Kundenpassport ansehen (so kommt er beim Installateur an)</summary>
        <pre>{JSON.stringify({ ...p, fotos: passportFuerApi(p).fotos }, null, 2)}</pre>
      </details>
      <p className="notice">Prototyp: Es wurde nichts gespeichert oder versendet.</p>
    </section>
  );
}
