'use client';

import type { ReactNode } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import {
  AUTO_KWH_JE_100KM, PV_ERTRAG_KWH_JE_KWP, dezimal, euro2, fahrzeugName, ganz, geld, monatLabel, prozent, smartMeterOk,
  type Ergebnis, type KonfigZustand,
} from '../../lib/konfigurator';
import { BILD, Hinweis, Icon, Seg } from './bausteine';
import type { Setze } from './Schritte';
import { useTexte } from './variante';
import './angaben-anpassen.css';

interface Props { z: KonfigZustand; e: Ergebnis; setze: Setze }

const RADIUS = 54;
const UMFANG = 2 * Math.PI * RADIUS;
const anteil = (x: number) => Math.max(0, Math.min(1, x));

/** Vergleich für Kund:innen ohne Tarifwechsel (`vergleichMitWechsel`): dasselbe Setup mit eyond Stromtarif. */
export function WechselVergleich({ v, setze }: { v: Ergebnis; setze: Setze }) {
  const jahre = v.amortisationJahre != null ? <>Amortisation in rund <b>{`${dezimal(v.amortisationJahre)} Jahren`}</b>, </> : null;
  const geldText = v.ersparnisJahr >= 0 ? <><b>{geld(v.ersparnisJahr)}</b> Ersparnis pro Jahr</> : <><b>{geld(-v.ersparnisJahr)}</b> Mehrkosten pro Jahr</>;
  return (
    <div className="kf-wechsel-vergleich">
      <span>Mit Wechsel in den eyond Stromtarif: {jahre}{geldText}</span>
      <button type="button" onClick={() => setze({ wechsel: 'ja' })}>Mit Tarifwechsel rechnen</button>
    </div>
  );
}

export function Hero({ z, e, setze, aktion, vergleich }: Props & { aktion?: ReactNode; vergleich?: Ergebnis | null }) {
  const a = e.nachher;
  const b = e.vorher;
  const gesamt = Math.max(1, a.last);
  const breite = (x: number) => `${Math.max(0, (x / gesamt) * 100).toFixed(2)}%`;
  return (
    <section className="r-hero">
      <div className="r-hero-kopf">
        <div className="r-hero-top">
          <span className="ux-result-tag">Vorläufige Einschätzung</span>
          <h1 tabIndex={-1}>{e.fahrzeugStatus === 'ok' ? 'Dein Zuhause wird deutlich unabhängiger.' : 'So viel steckt in deinem Zuhause.'}</h1>
        </div>
        {aktion}
      </div>
      <div className="r-hero-grid">
        <div className="r-aut">
          <div className="ring-wrap">
            <svg className="ring" viewBox="0 0 128 128" aria-hidden="true">
              <circle cx="64" cy="64" r={RADIUS} className="ring-bg" />
              <circle cx="64" cy="64" r={RADIUS} className="ring-b" strokeDasharray={`${UMFANG * anteil(b.autarkie)} ${UMFANG}`} />
              <circle cx="64" cy="64" r={RADIUS} className="ring-a" strokeDasharray={`${UMFANG * anteil(a.autarkie)} ${UMFANG}`} />
            </svg>
            <div className="ring-val"><b>{prozent(a.autarkie)}</b><span>Autarkie</span></div>
          </div>
          <div className="r-aut-txt">
            <b>So viel deines Strombedarfs deckst du künftig selbst.</b>
            <span>Heute: {prozent(b.autarkie)}. Der Rest kommt aus dem Netz.</span>
            <small>{Icon.info}Vorläufige Modellrechnung. Wie wir genau rechnen, steht unten unter „So haben wir gerechnet“.</small>
          </div>
        </div>
        <div className="r-kwh">
          <span className="r-kwh-l">Bezahlte Kilowattstunden pro Jahr</span>
          <div className="r-kwh-big">
            <s>{ganz(e.bezahltVorher)} kWh</s><b>{ganz(e.bezahltNachher)} kWh</b>
            {e.bezahltMinus > 0.005 ? <em>−{Math.round(e.bezahltMinus * 100)} %</em> : null}
          </div>
          <div className="kbar-row"><span>Heute</span><div className="kbar"><i className="own" style={{ width: breite(b.eigen) }} /><i className="paid" style={{ width: breite(e.bezahltVorher) }} /></div></div>
          <div className="kbar-row"><span>Mit eyond Home</span><div className="kbar">
            <i className="own" style={{ width: breite(a.eigen) }} /><i className="bonus" style={{ width: breite(a.bonusKwh) }} /><i className="paid" style={{ width: breite(e.bezahltNachher) }} />
          </div></div>
          <ul className="klegend">
            <li className="own"><b>{ganz(a.eigen)} kWh</b>eigener PV-Strom, auch über dein Auto</li>
            {a.bonusKwh > 0.5 ? <li className="bonus"><b>{ganz(a.bonusKwh)} kWh</b>Bonus als Gutschrift</li> : null}
            <li className="paid"><b>{ganz(e.bezahltNachher)} kWh</b>bezahlst du noch</li>
          </ul>
          <p className="r-kwh-note">
            Gesamtverbrauch {ganz(a.last)} kWh: Haushalt{a.wp ? ', Wärmepumpe' : ''}{a.ev ? ' und E-Auto' : ''}.{' '}
            {a.bonusKwh > 0.5
              ? 'Der Bonus ist kein Strom, sondern eine Gutschrift auf deiner Rechnung. Wir rechnen sie in Kilowattstunden um, damit du siehst, wie viel weniger du bezahlst.'
              : `Mit dem eyond Stromtarif und Smart Meter käme noch ein Bonus als Gutschrift dazu, umgerechnet rund ${ganz(e.mitTarif.bonusKwh)} kWh pro Jahr.`}
          </p>
        </div>
      </div>
      <div className="r-money">
        <span>{e.ersparnisJahr >= 0 ? <>Rund <b>{ganz(e.ersparnisJahr)} €</b> weniger Stromkosten pro Jahr</> : <>Mit diesen Angaben rund <b>{ganz(-e.ersparnisJahr)} €</b> Mehrkosten pro Jahr</>}</span>
        <small>inklusive Energiemanager-Gebühr{z.smartMeter === 'metrify' ? ' und Smart Meter' : ''}, ohne einmalige Kosten</small>
        <a href="#kf-details">Aufschlüsselung ansehen</a>
      </div>
      <dl className="kf-kennzahlen">
        <div><dt>Ersparnis pro Jahr</dt><dd>{geld(e.ersparnisJahr)}</dd></div>
        <div><dt>Im ersten Jahr</dt><dd>{geld(e.ersparnisErstesJahr)}</dd></div>
        <div><dt>Amortisation der Hardware</dt><dd>{e.amortisationJahre != null ? `rund ${dezimal(e.amortisationJahre)} Jahre` : '–'}</dd></div>
      </dl>
      {vergleich ? <WechselVergleich v={vergleich} setze={setze} /> : null}
    </section>
  );
}

export function Banner({ z, e }: Props) {
  const teile: ReactNode[] = [];
  if (e.fahrzeugStatus === 'soon') {
    teile.push(<Hinweis key="soon" art="soon"><b>{fahrzeugName(z)}: bald verfügbar.</b> Die Rückgabe von Strom ans Haus wird für dein Fahrzeug in Kürze freigegeben. Bis dahin lädt die ChargeLine BiDi dein Auto gesteuert mit PV-Strom. Die Werte zeigen dein Potenzial ab Freigabe.</Hinweis>);
  }
  if (e.fahrzeugStatus === 'check') teile.push(<Hinweis key="check" art="soft"><b>Dein Modell prüfen wir noch.</b> Die Werte zeigen das Potenzial eines freigegebenen Modells.</Hinweis>);
  if (z.pv === 'plan' || z.auto === 'bald') {
    const beide = z.pv === 'plan' && z.auto === 'bald';
    teile.push(<Hinweis key="plan" art="soft">Die Rechnung gilt, sobald {beide ? 'PV-Anlage und E-Auto' : z.pv === 'plan' ? 'deine PV-Anlage' : 'dein E-Auto'} in Betrieb {beide ? 'sind' : 'ist'}. Die Anschaffung von PV-Anlage oder Fahrzeug ist in den Kosten nicht enthalten.</Hinweis>);
  }
  return teile.length ? <div className="r-banners">{teile}</div> : null;
}

export function Kosten({ z, e, setze }: Props) {
  const m = e.tarifAktiv;
  const bonusJahr = e.mitTarif.bonusEuro;
  return (
    <section className="r-sec" id="kf-kosten">
      <div className="r-sec-h"><h2>Was eyond Home kostet</h2><p>Drei Bausteine, transparent nebeneinander.</p></div>
      <div className="ccards">
        <article className="ccard"><img src={BILD.wallbox} alt="" /><h3>ChargeLine BiDi</h3><p className="ccard-sub">Lädt dein Auto und holt Strom zurück ins Haus</p>
          <div className="ccard-price"><b>{ganz(K.clPreis)} €</b><span>einmalig</span></div>
          <ul><li>Unverbindliche Preisempfehlung</li><li className="plus">plus Installation durch deinen Installateur</li></ul></article>
        <article className="ccard"><img src={BILD.em} alt="" /><h3>eyond Energiemanager</h3><p className="ccard-sub">Steuert PV-Anlage, Speicher, Auto und Wärmepumpe</p>
          <div className="ccard-price"><b>{ganz(K.emPreis)} €</b><span>einmalig</span></div>
          <div className="ccard-price sm"><b>{dezimal(K.hemsMonat)} €</b><span>pro Monat</span></div>
          <ul><li>Unverbindliche Preisempfehlung</li><li>{m ? 'Monatsgebühr läuft über den eyond Stromtarif, bis zum Lieferbeginn kostenfrei' : 'Monatsgebühr wird separat abgerechnet'}</li></ul></article>
        <article className={`ccard${m ? '' : ' later'}`}><img src={BILD.tarif} alt="" /><h3>eyond Stromtarif</h3>
          <p className="ccard-sub">{m ? `Wechsel bis ${monatLabel(e.tarifGrenze)}, 100 % Ökostrom` : 'Optional, wechselbar sobald dein Vertrag endet'}</p>
          <div className="ccard-price"><b>{dezimal(K.eyondCt)} ct</b><span>pro kWh</span></div>
          <div className="ccard-price sm"><b>{dezimal(K.grundpreis)} €</b><span>Grundpreis pro Monat</span></div>
          <ul><li className="bonus">{bonusJahr > 0 ? `Bonus rund ${ganz(bonusJahr)} € pro Jahr${m ? '' : ' mit Wechsel'}` : 'Bonus mit Smart Meter möglich'}</li><li>Beispielpreise, regional abhängig</li></ul></article>
      </div>
      <div className="cmeter">
        <span className="cmeter-ic">{Icon.meter}</span>
        <div><b>Smart Meter über Metrify</b><small>Einbau kostenfrei innerhalb von 6 bis 8 Wochen, {ganz(K.meterJahr)} € pro Jahr. Er misst deinen Verbrauch viertelstündlich, das ist Voraussetzung für den vollen Bonus.</small></div>
        <Seg cls="seg-sm" label="Smart Meter" aktiv={z.smartMeter} onWahl={(w) => setze({ smartMeter: w })}
          optionen={[{ wert: 'metrify', text: 'Einbauen' }, { wert: 'ja', text: 'Habe ich' }, { wert: 'nein', text: 'Ohne' }]} />
      </div>
      <p className="r-fine">Alle Preise sind unverbindliche Preisempfehlungen. Hinzu kommen die Installation der Wallbox und mögliche Umbauten am Zählerschrank. Den verbindlichen Preis nennt dein Installateur nach dem Installationscheck. Hardware-Richtwert gesamt: {ganz(e.hardware)} €.</p>
    </section>
  );
}

function Zeile({ l, v, cls, sub }: { l: string; v: string; cls?: string; sub?: string }) {
  return <div className={`br${cls ? ` ${cls}` : ''}`}><span>{l}{sub ? <small>{sub}</small> : null}</span><span>{v}</span></div>;
}

function Karte({ icon, titel, summeL, summe, summeSub, children }: { icon: ReactNode; titel: string; summeL?: string; summe?: string; summeSub?: string; children: ReactNode }) {
  return (
    <article className="bcard2">
      <header><span className="bcard2-ic">{icon}</span><h3>{titel}</h3></header>
      <div className="brs">{children}</div>
      {summeL ? <div className="btot"><span>{summeL}{summeSub ? <small>{summeSub}</small> : null}</span><b>{summe}</b></div> : null}
    </article>
  );
}

export function Details({ z, e, setze }: Props) {
  const a = e.nachher;
  const wt = e.mitTarif;
  const m = e.tarifAktiv;
  const pr = a.preisCt;
  const faktor = z.zeitraum === 'monat' ? 1 / 12 : 1;
  const kw = (n: number) => `${ganz(n * faktor)} kWh`;
  const eu = (n: number) => euro2(n * faktor);
  const nurTarif = m ? '' : ', nur mit eyond Stromtarif';

  const hausPreis = (a.netzHaushalt * pr) / 100 + a.grundpreisMonat * 12;
  const wpPreis = (a.netzWp * pr) / 100;
  const wpBonus = m ? a.bonusTeile.wp : wt.bonusTeile.wp;
  const evPreis = (a.netzEv * pr) / 100;
  const evBonus = m ? a.bonusTeile.auto : wt.bonusTeile.auto;
  const spBonus = m ? a.bonusTeile.speicher : wt.bonusTeile.speicher;
  const bonusCls = m ? 'bonus' : 'bonus off';

  return (
    <section className="r-sec" id="kf-details">
      <div className="r-sec-h row">
        <div><h2>Deine Stromkosten im Detail</h2>
          <p>{m ? `Mit eyond Stromtarif, ${dezimal(K.eyondCt)} ct/kWh` : `Mit deinem heutigen Tarif, ${dezimal(e.ct)} ct/kWh${e.ctEigen ? '' : ' (Beispielwert)'}`}</p></div>
        <Seg cls="seg-period" label="Zeitraum" aktiv={z.zeitraum} onWahl={(w) => setze({ zeitraum: w })} optionen={[{ wert: 'monat', text: 'Monatlich' }, { wert: 'jahr', text: 'Jährlich' }]} />
      </div>
      <div className="bgrid">
        <Karte icon={<img src={BILD.haus} alt="" />} titel="Dein Haushalt" summeL="Preis Hausstrom" summe={eu(hausPreis)}>
          <Zeile l="Stromverbrauch" v={kw(a.haushalt)} />
          <Zeile l="davon eigener PV-Strom" v={`− ${kw(a.eigenHaushalt)}`} cls="neg" />
          <Zeile l="aus dem Netz" v={kw(a.netzHaushalt)} cls="strong" />
          <Zeile l="× Arbeitspreis" v={`${dezimal(pr)} ct/kWh`} />
          <Zeile l="+ Grundpreis" v={eu(a.grundpreisMonat * 12)} />
        </Karte>
        {a.wp ? (
          <Karte icon={Icon.heat} titel="Deine Wärmepumpe" summeL="Preis Wärmepumpenstrom" summe={eu(wpPreis - (m ? wpBonus : 0))} summeSub={m && wpBonus > 0 ? 'inklusive Bonus' : ''}>
            <Zeile l="Stromverbrauch" v={kw(a.wp)} />
            <Zeile l="davon eigener PV-Strom" v={`− ${kw(a.eigenWp)}`} cls="neg" />
            <Zeile l="aus dem Netz" v={kw(a.netzWp)} cls="strong" />
            <Zeile l="× Arbeitspreis" v={`${dezimal(pr)} ct/kWh`} />
            <Zeile l="Gesamtpreis ohne Bonus" v={eu(wpPreis)} cls="strong" />
            <Zeile l="Bonus Wärmepumpe" v={wpBonus > 0 ? `− ${eu(wpBonus)}` : '–'} cls={bonusCls}
              sub={e.wpSteuerbar ? `${dezimal(K.bonusWp)} € pro Monat für die Steuerbarkeit${nurTarif}` : `Nach Kompatibilitätsprüfung bis zu ${dezimal(K.bonusWp)} € pro Monat`} />
          </Karte>
        ) : null}
        {a.ev ? (
          <Karte icon={<img src={BILD.auto} alt="" />} titel="Dein Elektrofahrzeug" summeL="Preis Fahrzeugstrom" summe={eu(evPreis - (m ? evBonus : 0) - a.par14a)} summeSub="inklusive Bonus und Netzentgelt-Ersparnis">
            <Zeile l="Ladestrom zu Hause" v={kw(a.ev)} />
            <Zeile l="davon eigener PV-Strom" v={`− ${kw(a.eigenEv)}`} cls="neg" />
            <Zeile l="aus dem Netz" v={kw(a.netzEv)} cls="strong" />
            <Zeile l="× Arbeitspreis" v={`${dezimal(pr)} ct/kWh`} />
            <Zeile l="Gesamtpreis ohne Bonus" v={eu(evPreis)} cls="strong" />
            <Zeile l="Bonus je geladener Kilowattstunde" v={evBonus > 0 ? `− ${eu(evBonus)}` : '–'} cls={bonusCls}
              sub={`${dezimal(K.bonusAutoCt)} ct für jede kWh, die dein Auto zu Hause lädt, auch PV-Strom${m ? '' : '. Nur mit eyond Stromtarif'}${smartMeterOk(z.smartMeter) ? '' : '. Braucht ein Smart Meter'}`} />
            <Zeile l="Netzdienliche Steuerung nach § 14a Energiewirtschaftsgesetz" v={`− ${eu(a.par14a)}`} cls="bonus"
              sub="Dein Netzbetreiber darf die Wallbox bei Engpässen kurz drosseln. Dafür zahlst du weniger Netzentgelt. Beispielwert, abhängig vom Netzbetreiber." />
          </Karte>
        ) : null}
        {z.speicher === 'ja' ? (
          <Karte icon={<img src={BILD.speicher} alt="" />} titel="Dein Heimspeicher" summeL="Bonus Heimspeicher" summe={spBonus > 0 && m ? `− ${eu(spBonus)}` : '–'}>
            <Zeile l="Kapazität" v={`${dezimal(z.speicherKwh)} kWh`} />
            <Zeile l="Bonus Heimspeicher" v={spBonus > 0 ? `− ${eu(spBonus)}` : '–'} cls={bonusCls}
              sub={e.speicherSteuerbar ? `${dezimal(K.bonusSpeicher)} € pro Monat, weil der Energiemanager deinen Speicher mitsteuert${m ? '' : '. Nur mit eyond Stromtarif'}` : `Prüf dein Gerät über „Angaben anpassen“ oben. Nach Kompatibilitätsprüfung bis zu ${dezimal(K.bonusSpeicher)} € pro Monat`} />
          </Karte>
        ) : null}
        <Karte icon={<img src={BILD.em} alt="" />} titel="Laufende Kosten und Einnahmen">
          <Zeile l="eyond Energiemanager" v={eu(a.gebuehrHems)} sub={`${dezimal(K.hemsMonat)} € pro Monat${m && e.wartemonate > 0 ? ', bis zum Lieferbeginn kostenfrei' : ''}`} />
          {a.smartMeterJahr ? <Zeile l="Smart Meter über Metrify" v={eu(a.smartMeterJahr)} /> : null}
          <Zeile l="Vergütung für eingespeisten PV-Strom" v={`− ${eu(a.einspeiseErloes)}`} cls="bonus" sub={`${ganz(a.einspeisung)} kWh pro Jahr zu ${dezimal(K.einspeiseCt)} ct/kWh`} />
        </Karte>
      </div>
      {a.gedeckelt ? <p className="r-fine">Vorsichtig gerechnet: Der Bonus ist hier auf deine jährlichen Arbeitspreiskosten begrenzt.</p> : null}
      {!m ? (
        <Hinweis art="soft">{smartMeterOk(z.smartMeter)
          ? <>Mit dem eyond Stromtarif kämen rund <b>{ganz(wt.bonusEuro)} € Bonus pro Jahr</b> dazu. Den Wechsel kannst du jederzeit nachholen.</>
          : <>Ohne Smart Meter rechnen wir ohne Bonus. Mit Smart Meter und eyond Stromtarif kämen rund <b>{ganz(wt.bonusEuro)} € pro Jahr</b> dazu.</>}</Hinweis>
      ) : null}
      {m && z.smartMeter === 'metrify' ? <p className="r-fine">Den vollen Bonus gibt es, sobald dein Smart Meter eingebaut und aktiviert ist, in der Regel nach 6 bis 8 Wochen.</p> : null}
      <div className="rtotal"><div><span>Stromkosten mit eyond Home</span><small>{m ? 'eyond Stromtarif' : 'Dein heutiger Tarif'}, inklusive Bonus und laufender Kosten</small></div><b>{eu(a.netto)}</b></div>
      <div className="rtotal ghost"><div><span>Zum Vergleich: heute</span><small>Gleicher Verbrauch, ohne eyond Home</small></div><b>{eu(e.vorher.netto)}</b></div>
      {m && e.wartezeitAnteil > 0 ? (
        <details className="ux-disclosure">
          <summary>Erste zwölf Monate ab {monatLabel(e.tarifStart)}</summary>
          <div className="lines">
            <div className="line"><span><b>Ersparnis im ersten Jahr</b></span><span>{geld(e.ersparnisErstesJahr)}</span></div>
            <div className="line"><span><b>Bonus im ersten Jahr</b></span><span>{ganz(e.bonusErstesJahr)} €</span></div>
            <div className="line"><span><b>Energiemanager-Gebühr im ersten Jahr</b></span><span>{ganz(e.gebuehrErstesJahr)} €</span></div>
          </div>
          <p>Bis zum Lieferbeginn gilt dein bisheriger Tarif, ohne Bonus und ohne Energiemanager-Gebühr. Gleichmäßig über das Jahr verteilt gerechnet.</p>
        </details>
      ) : null}
    </section>
  );
}

export function Annahmen({ z, e }: { z: KonfigZustand; e: Ergebnis }) {
  const t = useTexte().annahmen;
  const punkte = [
    'Vereinfachtes Jahresmodell ohne Lastprofile. Kein Kauf- oder Ersparnisversprechen.',
    `PV-Ertrag: ${ganz(PV_ERTRAG_KWH_JE_KWP)} kWh pro kWp und Jahr.`,
    `E-Auto: ${AUTO_KWH_JE_100KM} kWh pro 100 km für alle Modelle, bis die Modellwerte bestätigt sind. Ladeverluste und Alterung der Batterie sind nicht berücksichtigt.`,
    `Heute: vorhandene PV-Anlage, Speicher und Wallbox bei gleichem Strombedarf${z.hems === 'ja' ? t.mitHems : ''}.`,
    `Vergütung für eingespeisten Strom: ${dezimal(K.einspeiseCt)} ct/kWh.`,
    'Bonus nur mit eyond Stromtarif, Smart Meter und steuerbaren Geräten. Für die PV-Anlage selbst gibt es keinen Bonus. Die Rechnung weist den Bonus in Euro aus.',
    `Ersparnis nach § 14a Energiewirtschaftsgesetz: Beispielwert ${ganz(K.par14aYear)} € pro Jahr, abhängig vom Netzbetreiber.`,
    `Grobe Amortisation der Hardware ohne Installation: ${e.amortisationJahre != null ? `${dezimal(e.amortisationJahre)} Jahre` : '–'}.`,
    ...t.zusatz,
  ];
  return (
    <section className="r-sec ux-assumptions">
      <details className="ux-disclosure"><summary>{t.titel}</summary><ul>{punkte.map((p) => <li key={p}>{p}</li>)}</ul></details>
    </section>
  );
}
