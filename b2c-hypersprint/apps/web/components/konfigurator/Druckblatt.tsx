'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { KonfiguratorTexte } from '../../content/konfigurator-texte';
import { KONDITIONEN as K } from '../../lib/konditionen';
import {
  STATUS_LABEL, dezimal, fahrzeugName, ganz, geld, konfigLink, monatLabel, prozent, type Ergebnis, type KonfigZustand,
} from '../../lib/konfigurator';
import { qrPfad } from '../../lib/qr';
import { warum } from './Alternativ';
import { zusammenfassung } from './Setup';
import { useTexte, useVariante } from './variante';
import './druckblatt.css';

interface Props { z: KonfigZustand; e: Ergebnis }

const DATUM = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

type DruckTexte = KonfiguratorTexte['druck'];

/** Rechenbasis der Installateur-Variante in einem Satz, Werte aus lib/konditionen.ts. */
export const standardtarifText = () => `${dezimal(K.vergleichCt)} ct/kWh und ${dezimal(K.vergleichGrundpreis)} € Grundpreis pro Monat, Smart Meter über Metrify, ohne Wechsel in den eyond Stromtarif`;

function angaben(z: KonfigZustand, e: Ergebnis, mitTarif: boolean): [string, string][] {
  const zeilen: [string, string][] = [
    ['Zuhause', `${zusammenfassung('house', z, e)} pro Jahr${z.personen ? ` · ${z.personen}${z.personen >= 5 ? '+' : ''} ${z.personen === 1 ? 'Person' : 'Personen'}` : ''}`],
    ['PV-Anlage', zusammenfassung('pv', z, e)],
    ['Heimspeicher', zusammenfassung('speicher', z, e)],
    ['Wärmepumpe', zusammenfassung('wp', z, e)],
    ['E-Auto', `${zusammenfassung('auto', z, e)}${z.auto === 'bald' ? ' · geplant' : ''}`],
  ];
  if (e.auto) zeilen.push(['Wallbox', z.wallbox === 'ja' ? 'Vorhanden' : 'Noch keine']);
  zeilen.push(['Energiemanager', zusammenfassung('hems', z, e)]);
  if (mitTarif) zeilen.push(['Stromtarif', zusammenfassung('tarif', z, e)], ['Smart Meter', zusammenfassung('sm', z, e)]);
  return zeilen;
}

/** Empfohlenes Setup mit Preisen, alle aus lib/konditionen.ts. Ohne `mitTarif` nur die Hardware. */
function setup(z: KonfigZustand, e: Ergebnis, t: DruckTexte, mitTarif: boolean): [string, string, string][] {
  const zeilen: [string, string, string][] = [
    ['ChargeLine BiDi', t.wallbox, `${ganz(K.clPreis)} € einmalig`],
    ['eyond Energiemanager', 'Steuert PV-Anlage, Speicher, Auto und Wärmepumpe', `${ganz(K.emPreis)} € einmalig, ${dezimal(K.hemsMonat)} € pro Monat`],
  ];
  if (!mitTarif) return zeilen;
  zeilen.push(['eyond Stromtarif', e.tarifAktiv ? `Wechsel bis ${monatLabel(e.tarifGrenze)}, 100 % Ökostrom` : t.tarifOptional,
    `${dezimal(K.eyondCt)} ct pro kWh, ${dezimal(K.grundpreis)} € Grundpreis pro Monat`]);
  if (z.smartMeter === 'metrify') zeilen.push(['Smart Meter über Metrify', 'Einbau kostenfrei, Voraussetzung für den vollen Bonus', `${ganz(K.meterJahr)} € pro Jahr`]);
  return zeilen;
}

/** Hinweise zu Fahrzeugfreigabe und geplanter Technik (Druckblatt und Empfehlung der Installateur-Variante). */
export function hinweise(z: KonfigZustand, e: Ergebnis, t: DruckTexte): string[] {
  const liste: string[] = [];
  if (e.fahrzeugStatus === 'soon') liste.push(t.bald(fahrzeugName(z), STATUS_LABEL.soon));
  if (e.fahrzeugStatus === 'check') liste.push(t.modellPruefen);
  if (z.pv === 'plan' || z.auto === 'bald') liste.push('Die Rechnung gilt, sobald geplante PV-Anlage und geplantes E-Auto in Betrieb sind. Deren Anschaffung ist in den Kosten nicht enthalten.');
  return liste;
}

/** Das Blatt selbst: reine Darstellung, am Bildschirm unsichtbar (druckblatt.css). */
export function Druckblatt({ z, e, link, datum }: Props & { link: string; datum: Date }) {
  const qr = qrPfad(link);
  const a = e.nachher;
  const texte = warum(z);
  const t = useTexte().druck;
  const installateur = useVariante() === 'installateur';
  const kennzahlen: ReactNode = (
    <dl className="db-kennzahlen">
      <div className="haupt"><dt>{e.ersparnisJahr >= 0 ? 'Ersparnis pro Jahr' : 'Mehrkosten pro Jahr'}</dt><dd>{`${ganz(Math.abs(e.ersparnisJahr))} €`}</dd><small>inkl. laufender Gebühren, ohne einmalige Kosten</small></div>
      <div><dt>Im ersten Jahr</dt><dd>{geld(e.ersparnisErstesJahr)}</dd></div>
      <div><dt>Autarkie</dt><dd>{prozent(a.autarkie)}</dd><small>heute {prozent(e.vorher.autarkie)}</small></div>
      <div><dt>Bezahlte kWh pro Jahr</dt><dd>{ganz(e.bezahltNachher)} kWh</dd><small>heute {ganz(e.bezahltVorher)} kWh</small></div>
      <div><dt>Amortisation</dt><dd>{e.amortisationJahre != null ? `${dezimal(e.amortisationJahre)} Jahre` : '–'}</dd><small>Hardware, grob</small></div>
    </dl>
  );
  const empfehlung: ReactNode = (
    <>
      <h3>Empfohlenes Setup</h3>
      <table className="db-tabelle db-setup"><tbody>
        {setup(z, e, t, !installateur).map(([name, text, preis]) => <tr key={name}><th scope="row">{name}<small>{text}</small></th><td>{preis}</td></tr>)}
        <tr className="summe"><th scope="row">Hardware-Richtwert gesamt<small>ChargeLine BiDi und eyond Energiemanager, ohne Installation</small></th><td>{`${ganz(e.hardware)} €`}</td></tr>
      </tbody></table>
      {hinweise(z, e, t).map((h) => <p key={h} className="db-hinweis">{h}</p>)}
    </>
  );
  const pruefliste: ReactNode = (
    <section>
      <h2>{t.pruefungen}</h2>
      <ul className="db-liste zweispaltig">
        {e.pruefungen.filter((p) => p.relevant).map((p) => <li key={p.label}><b>{p.label}:</b> {p.text}</li>)}
      </ul>
    </section>
  );
  return (
    <article className="kf-druckblatt" aria-hidden="true">
      <header className="db-kopf">
        <div><span className="db-marke">eyond Home</span><h1>{t.titel}</h1></div>
        <p><b>Vorläufiger Check</b><span>{DATUM.format(datum)}</span></p>
      </header>

      <section>
        <h2>{t.angaben}</h2>
        <table className="db-tabelle"><tbody>
          {angaben(z, e, !installateur).map(([l, v]) => <tr key={l}><th scope="row">{l}</th><td>{v}</td></tr>)}
        </tbody></table>
      </section>

      <section>
        <h2>{t.ergebnis}</h2>
        {e.passtNicht ? (
          <>
            <p className="db-text">{t.passtNicht}</p>
            <ul className="db-liste">{e.gruende.map((g) => <li key={g}><b>{texte[g][0]}:</b> {texte[g][1]}</li>)}</ul>
          </>
        ) : installateur ? empfehlung : <>{kennzahlen}{empfehlung}</>}
      </section>

      {installateur ? pruefliste : null}

      {installateur && !e.passtNicht ? (
        <section>
          <h2>Richtwert mit Standardtarif</h2>
          <p className="db-text">Für das Kundengespräch, gerechnet mit {standardtarifText()}.</p>
          {kennzahlen}
        </section>
      ) : null}

      <p className="db-recht">{t.recht}</p>

      <footer className="db-fuss">
        <div className="db-installateur"><h2>{t.freifeld}</h2><i /><i /><i /></div>
        <div className="db-qr">
          <svg viewBox={`0 0 ${qr.groesse} ${qr.groesse}`} role="img" aria-label={t.qrLabel} shapeRendering="crispEdges">
            <rect width={qr.groesse} height={qr.groesse} fill="#fff" /><path d={qr.d} fill="#000022" />
          </svg>
          <p><b>{t.qrText}</b><span className="db-url">{link}</span></p>
        </div>
      </footer>
    </article>
  );
}

/**
 * Knopf im Ergebnis; das Druckblatt hängt direkt am body, damit im Druck alles andere ausgeblendet werden kann.
 * Nur in der Installateur-Variante: Kund:innen merken ihr Angebot stattdessen vor (Weiter.tsx, „Angebot vormerken“).
 */
export default function DruckAktion({ z, e }: Props) {
  // Statischer Export: Origin und Datum gibt es erst im Browser.
  const [ziel, setZiel] = useState<{ origin: string; datum: Date } | null>(null);
  useEffect(() => { setZiel({ origin: window.location.origin, datum: new Date() }); }, []);
  const variante = useVariante();
  const t = useTexte().druck;
  if (variante !== 'installateur') return null;
  return (
    <div className="kf-druck-aktion">
      <button type="button" className="btn btn-ghost" onClick={() => window.print()}>Als PDF speichern oder drucken</button>
      <small>{t.aktion}</small>
      {ziel ? createPortal(<Druckblatt z={z} e={e} link={konfigLink(z, ziel.origin, variante)} datum={ziel.datum} />, document.body) : null}
    </div>
  );
}
