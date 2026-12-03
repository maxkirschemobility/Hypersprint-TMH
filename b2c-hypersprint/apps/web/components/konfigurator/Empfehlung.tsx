'use client';

import type { ReactNode } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import {
  dezimal, fahrzeugName, ganz, geld, prozent, type Ergebnis, type KonfigZustand, type PruefStand,
} from '../../lib/konfigurator';
import { BILD, Tag } from './bausteine';
import { hinweise, standardtarifText } from './Druckblatt';
import { useTexte } from './variante';

/*
 * Ergebnis der Installateur-Variante: hardwareorientierte Empfehlung, Prüfliste je Gerät und die Ersparnis nur als
 * Richtwert mit Standardtarif. Nur in der Installateur-Variante eingebunden, daher stehen die Texte hier.
 */

interface Props { z: KonfigZustand; e: Ergebnis }

const STAND: Record<PruefStand, [art: string, text: string]> = {
  ok: ['ok', 'Laut Liste kompatibel'],
  pruefen: ['check', 'Vor Ort prüfen'],
  neu: ['soon', 'Kommt neu dazu'],
  fehlt: ['no', 'Fehlt'],
};

/** Was beim Kunden schon steht, in einer Zeile je Gerät. */
function bestand(z: KonfigZustand): [string, string][] {
  const zeilen: [string, string][] = [];
  if (z.pv !== 'nein') zeilen.push(['PV-Anlage', `${dezimal(z.kwp)} kWp${z.pv === 'plan' ? ', geplant' : ''}${z.geraete.pv.name ? ` · ${z.geraete.pv.name}` : ''}`]);
  if (z.speicher === 'ja') zeilen.push(['Heimspeicher', `${dezimal(z.speicherKwh)} kWh${z.geraete.speicher.name ? ` · ${z.geraete.speicher.name}` : ''}`]);
  if (z.auto !== 'nein') zeilen.push(['E-Auto', `${fahrzeugName(z)}${z.auto === 'bald' ? ', geplant' : ''}`]);
  if (z.wallbox === 'ja') zeilen.push(['Wallbox', 'Vorhanden, wird durch die ChargeLine BiDi ersetzt oder ergänzt']);
  if (z.hems === 'ja') zeilen.push(['Energiemanager', `Vorhanden${z.hemsHersteller.trim() ? ` · ${z.hemsHersteller.trim()}` : ''}, Übernahme oder Austausch klärst du vor Ort`]);
  if (z.wp === 'ja') zeilen.push(['Wärmepumpe', `${ganz(z.wpKwh)} kWh pro Jahr${z.geraete.wp.name ? ` · ${z.geraete.wp.name}` : ''}`]);
  return zeilen;
}

/** Empfohlenes Setup: was neu dazukommt (mit UVP aus lib/konditionen.ts) und was beim Kunden schon vorhanden ist. */
export default function Empfehlung({ z, e, aktion }: Props & { aktion?: ReactNode }) {
  const t = useTexte().druck;
  const vorhanden = bestand(z);
  return (
    <>
      <section className="r-hero">
        <div className="r-hero-kopf">
          <div className="r-hero-top">
            <span className="ux-result-tag">Empfehlung</span>
            <h1 tabIndex={-1}>Empfohlenes Setup für deinen Kunden</h1>
            <p>ChargeLine BiDi und eyond Energiemanager machen das Auto zum Stromspeicher fürs Haus. Darunter siehst du, was vorhanden ist und was du vor Ort prüfst.</p>
          </div>
          {aktion}
        </div>
      </section>
      <section className="r-sec kf-empfehlung">
        <div className="r-sec-h"><h2>Kommt neu dazu</h2><p>Unverbindliche Preisempfehlung ohne Installation.</p></div>
        <div className="ccards two">
          <div className="ccard">
            <img src={BILD.wallbox} alt="" />
            <h3>ChargeLine BiDi</h3>
            <p className="ccard-sub">{t.wallbox}</p>
            <p className="ccard-price"><b>{`${ganz(K.clPreis)} €`}</b><span>einmalig</span></p>
          </div>
          <div className="ccard">
            <img src={BILD.em} alt="" />
            <h3>eyond Energiemanager</h3>
            <p className="ccard-sub">Steuert PV-Anlage, Speicher, Auto und Wärmepumpe</p>
            <p className="ccard-price"><b>{`${ganz(K.emPreis)} €`}</b><span>{`einmalig, ${dezimal(K.hemsMonat)} € pro Monat`}</span></p>
          </div>
        </div>
        <p className="kf-summe"><span>Hardware-Richtwert gesamt, ohne Installation</span><b>{`${ganz(e.hardware)} €`}</b></p>
        {hinweise(z, e, t).map((h) => <p key={h} className="kf-hinweis">{h}</p>)}
      </section>
      <section className="r-sec">
        <div className="r-sec-h"><h2>Beim Kunden vorhanden</h2><p>Bindet der eyond Energiemanager ein, wenn die Geräte steuerbar sind.</p></div>
        {vorhanden.length ? (
          <dl className="kf-bestand">{vorhanden.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        ) : <p className="kf-hinweis">Noch keine Geräte angegeben.</p>}
      </section>
    </>
  );
}

/** Kompatibilität je Gerät mit Stand (laut Liste, vor Ort prüfen, neu, fehlt). */
export function Pruefliste({ e }: { e: Ergebnis }) {
  const t = useTexte().setup;
  return (
    <section className="r-sec" id="kf-pruefliste">
      <div className="r-sec-h"><h2>{t.pruefungen}</h2><p>Kompatibilität je Gerät nach unserer Geräteliste. Die Modellfreigabe bestätigst du beim Installationscheck.</p></div>
      <ul className="kf-pruefliste">
        {e.pruefungen.filter((p) => p.relevant).map((p) => {
          const [art, text] = STAND[p.stand];
          return <li key={p.label}><div><b>{p.label}</b><Tag art={art}>{text}</Tag></div><p>{p.text}</p></li>;
        })}
      </ul>
    </section>
  );
}

/** Ersparnis-Kennzahlen, nachrangig und als Richtwert mit Standardtarif gekennzeichnet. */
export function Richtwert({ e }: { e: Ergebnis }) {
  return (
    <section className="r-sec" id="kf-richtwert">
      <div className="r-sec-h"><h2>Richtwert mit Standardtarif</h2><p>{`Für das Kundengespräch, gerechnet mit ${standardtarifText()}. Die Tarifdaten deines Kunden fließen nicht ein.`}</p></div>
      <dl className="kf-richtwert">
        <div><dt>{e.ersparnisJahr >= 0 ? 'Ersparnis pro Jahr' : 'Mehrkosten pro Jahr'}</dt><dd>{`${ganz(Math.abs(e.ersparnisJahr))} €`}</dd></div>
        <div><dt>Im ersten Jahr</dt><dd>{geld(e.ersparnisErstesJahr)}</dd></div>
        <div><dt>Autarkie</dt><dd>{prozent(e.nachher.autarkie)}</dd><small>{`heute ${prozent(e.vorher.autarkie)}`}</small></div>
        <div><dt>Amortisation der Hardware</dt><dd>{e.amortisationJahre != null ? `rund ${dezimal(e.amortisationJahre)} Jahre` : '–'}</dd></div>
      </dl>
    </section>
  );
}
