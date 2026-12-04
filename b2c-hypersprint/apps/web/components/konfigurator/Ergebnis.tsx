'use client';

import type { ReactNode } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import {
  AUTO_KWH_JE_100KM, PV_ERTRAG_KWH_JE_KWP, dezimal, euro2, fahrzeugName, ganz, geld, monatLabel, prozent, setupStatus,
  type Ergebnis, type KonfigZustand, type SetupStatus,
} from '../../lib/konfigurator';
import { BILD, Hinweis, Icon } from './bausteine';
import type { Setze } from './Schritte';
import { useTexte } from './variante';
import './angaben-anpassen.css';

interface Props { z: KonfigZustand; e: Ergebnis; setze: Setze }

/** Grauer Hinweis statt Einspeisevergütung im Kunden-Ergebnis (Feedback 20261204T072439-7db441). */
export const EEG_HINWEIS = 'Deine EEG-Einspeisevergütung bekommst du weiter.';

const RADIUS = 54;
const UMFANG = 2 * Math.PI * RADIUS;
const anteil = (x: number) => Math.max(0, Math.min(1, x));

const STATUS_TEXT: Record<SetupStatus, string> = {
  kompatibel: 'Dein Setup ist kompatibel mit eyond Home',
  fahrzeugBald: 'Dein Setup passt zu eyond Home. Dein Fahrzeug wird in Kürze freigegeben',
  fahrzeugPruefen: 'Dein Setup passt zu eyond Home. Dein Fahrzeugmodell prüfen wir noch',
  geraetPruefen: 'Dein Setup passt zu eyond Home. Einzelne Geräte klärt dein Installateur',
};

/** Erster Indikator ganz oben im Kunden-Ergebnis: grünes Häkchen nur, wenn alles laut Liste passt. */
export function KompatibilitaetsStatus({ z }: { z: KonfigZustand }) {
  const status = setupStatus(z);
  const ok = status === 'kompatibel';
  return (
    <p className={`kf-kompatibel${ok ? ' ok' : ''}`} role="status">
      <span className="kf-kompatibel-ic" aria-hidden="true">{ok ? Icon.check : Icon.info}</span>{STATUS_TEXT[status]}
    </p>
  );
}

/** Vergleich für Kund:innen ohne Tarifwechsel (`vergleichMitWechsel`): dasselbe Setup mit eyond Stromtarif. */
export function WechselVergleich({ v, setze }: { v: Ergebnis; setze: Setze }) {
  const jahre = v.amortisationJahre != null ? <>Amortisation in rund <b>{`${dezimal(v.amortisationJahre)} Jahren`}</b>, </> : null;
  const geldText = v.ersparnisJahr >= 0 ? <><b>{geld(v.ersparnisJahr)}</b> Ersparnis pro Jahr</> : <><b>{geld(-v.ersparnisJahr)}</b> Mehrkosten pro Jahr</>;
  return (
    <div className="kf-wechsel-vergleich">
      <span>Den vollen Nutzen bringt eyond Home mit dem eyond Home Stromtarif. Mit Wechsel bis {monatLabel(v.tarifGrenze)}: {jahre}{geldText}</span>
      <button type="button" onClick={() => setze({ wechsel: 'ja' })}>Mit Tarifwechsel rechnen</button>
    </div>
  );
}

export function Hero({ z, e, setze, aktion, vergleich }: Props & { aktion?: ReactNode; vergleich?: Ergebnis | null }) {
  const a = e.nachher;
  const b = e.vorher;
  // Balken relativ zu den heute bezahlten kWh: was wegfällt, ist eigener Strom oder als Bonus gutgeschrieben.
  const gesamt = Math.max(1, e.bezahltVorher, e.bezahltNachher);
  const weniger = Math.max(0, e.bezahltVorher - e.bezahltNachher);
  const breite = (x: number) => `${Math.max(0, (x / gesamt) * 100).toFixed(2)}%`;
  return (
    <section className="r-hero">
      <div className="r-hero-kopf">
        <div className="r-hero-top">
          <span className="ux-result-tag">Vorläufige Einschätzung</span>
          <h1 tabIndex={-1}>{e.fahrzeugStatus === 'ok' ? 'Mit bidirektionalem Laden wird dein Zuhause deutlich unabhängiger.' : 'So viel bringt bidirektionales Laden in deinem Zuhause.'}</h1>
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
            <b>So viel Strom deckst du selbst.</b>
            <span>Heute: {prozent(b.autarkie)}</span>
          </div>
        </div>
        <div className="r-kwh">
          <span className="r-kwh-l">Bezahlte Kilowattstunden pro Jahr</span>
          <div className="r-kwh-big">
            <s>{ganz(e.bezahltVorher)} kWh</s><b>{ganz(e.bezahltNachher)} kWh</b>
            {e.bezahltMinus > 0.005 ? <em>−{Math.round(e.bezahltMinus * 100)} %</em> : null}
          </div>
          {/* Grün = kWh, die du noch bezahlst; grau = kWh, die du nicht mehr bezahlst (Feedback 20261203T203315-d01132). */}
          <div className="kbar-row"><span>Heute</span><div className="kbar"><i className="own" style={{ width: breite(e.bezahltVorher) }} /></div></div>
          <div className="kbar-row"><span>Mit eyond Home</span><div className="kbar">
            <i className="own" style={{ width: breite(e.bezahltNachher) }} /><i className="paid" style={{ width: breite(weniger) }} />
          </div></div>
          <ul className="klegend">
            <li className="own"><b>{ganz(e.bezahltNachher)} kWh</b>bezahlst du noch</li>
            {weniger > 0.5 ? <li className="paid"><b>{ganz(weniger)} kWh</b>weniger als heute</li> : null}
          </ul>
        </div>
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

export function Kosten({ e }: Pick<Props, 'e'>) {
  const m = e.tarifAktiv;
  const bonusJahr = e.mitTarif.bonusEuro;
  const wallboxText = useTexte().druck.wallbox;
  return (
    <section className="r-sec" id="kf-kosten">
      <div className="r-sec-h"><h2>Was eyond Home kostet</h2><p>Drei Bausteine, transparent nebeneinander.</p></div>
      <div className="ccards">
        <article className="ccard"><img src={BILD.wallbox} alt="" /><h3>ChargeLine BiDi</h3><p className="ccard-sub">{wallboxText}</p>
          <div className="ccard-price"><b>{ganz(K.clPreis)} €</b><span>einmalig</span></div>
          <ul><li>Unverbindliche Preisempfehlung</li><li className="plus">plus Installation durch deinen Installateur</li></ul></article>
        <article className="ccard"><img src={BILD.em} alt="" /><h3>eyond Energiemanager</h3><p className="ccard-sub">Steuert PV-Anlage, Speicher, Auto und Wärmepumpe</p>
          <div className="ccard-price"><b>{ganz(K.emPreis)} €</b><span>einmalig</span></div>
          <div className="ccard-price sm"><b>{`${ganz(K.hemsMonat * 12)} €`}</b><span>pro Jahr</span></div>
          <ul><li>Unverbindliche Preisempfehlung</li><li>{m ? 'Die Gebühr läuft über den eyond Stromtarif, bis zum Lieferbeginn kostenfrei' : 'Die Gebühr wird separat abgerechnet'}</li></ul></article>
        <article className={`ccard${m ? '' : ' later'}`}><img src={BILD.tarif} alt="" /><h3>eyond Home Stromtarif</h3>
          <p className="ccard-sub">{m ? `Wechsel bis ${monatLabel(e.tarifGrenze)}, 100 % Ökostrom` : `Für den vollen Nutzen von eyond Home, Wechsel bis ${monatLabel(e.tarifGrenze)}`}</p>
          <div className="ccard-price"><b>{dezimal(K.eyondCt)} ct</b><span>pro kWh</span></div>
          <div className="ccard-price sm"><b>{`${ganz(K.grundpreis * 12)} €`}</b><span>Grundpreis pro Jahr</span></div>
          <ul><li className="bonus">{bonusJahr > 0 ? `Bonus rund ${ganz(bonusJahr)} € pro Jahr${m ? '' : ' mit Wechsel'}` : 'Bonus für steuerbare Geräte'}</li><li>Beispielpreise, regional abhängig</li></ul></article>
      </div>
      <p className="r-fine">Alle Preise sind unverbindliche Preisempfehlungen. Hinzu kommen die Installation der Wallbox und mögliche Umbauten am Zählerschrank. Den verbindlichen Preis nennt dein Installateur nach dem Installationscheck. Hardware-Richtwert gesamt: {ganz(e.hardware)} €.</p>
    </section>
  );
}

function Zeile({ l, v, cls, sub }: { l: string; v: string; cls?: string; sub?: string }) {
  return <div className={`br${cls ? ` ${cls}` : ''}`}><span>{l}{sub ? <small>{sub}</small> : null}</span><span>{v}</span></div>;
}

function Gruppe({ titel }: { titel: string }) {
  return <h4 className="bgrp">{titel}</h4>;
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

export function Details({ z, e }: Props) {
  const a = e.nachher;
  const wt = e.mitTarif;
  const m = e.tarifAktiv;
  const pr = a.preisCt;
  // Alles pro Jahr, kein Umschalter auf Monate (Feedback 20261204T072536-cf6934).
  const kw = (n: number) => `${ganz(n)} kWh`;
  const nurTarif = m ? '' : ', nur mit eyond Stromtarif';

  const hausPreis = (a.netzHaushalt * pr) / 100 + a.grundpreisMonat * 12;
  const wpPreis = (a.netzWp * pr) / 100;
  const wpBonus = m ? a.bonusTeile.wp : wt.bonusTeile.wp;
  const evPreis = (a.netzEv * pr) / 100;
  const evBonus = m ? a.bonusTeile.auto : wt.bonusTeile.auto;
  const spBonus = m ? a.bonusTeile.speicher : wt.bonusTeile.speicher;
  const bonusCls = m ? 'bonus' : 'bonus off';
  // Ohne Einspeisevergütung: die EEG-Vergütung bekommen Kund:innen weiter (Feedback 20261204T072439-7db441).
  const hausSumme = hausPreis + wpPreis - (m ? wpBonus + spBonus : 0) + a.gebuehrHems + a.smartMeterJahr;

  return (
    <section className="r-sec" id="kf-details">
      <div className="r-sec-h row">
        <div><h2>Deine Stromkosten im Detail</h2>
          <p>{`Pro Jahr, ${m ? `mit eyond Stromtarif, ${dezimal(K.eyondCt)} ct/kWh` : `mit deinem heutigen Tarif, ${dezimal(e.ct)} ct/kWh${e.ctEigen ? '' : ' (Beispielwert)'}`}`}</p></div>
      </div>
      <div className="bgrid">
        {/* Alles im Haus in einer Karte: Haushalt, Wärmepumpe, Heimspeicher, Energiemanager (Feedback 20261203T203114-377726). */}
        <Karte icon={<img src={BILD.haus} alt="" />} titel="Dein Haus" summeL="Kosten fürs Haus" summe={euro2(hausSumme)}>
          <Gruppe titel="Haushalt" />
          <Zeile l="Stromverbrauch" v={kw(a.haushalt)} />
          <Zeile l="davon eigener PV-Strom" v={`− ${kw(a.eigenHaushalt)}`} cls="neg" />
          <Zeile l="aus dem Netz" v={kw(a.netzHaushalt)} cls="strong" />
          <Zeile l="× Arbeitspreis" v={`${dezimal(pr)} ct/kWh`} />
          <Zeile l="+ Grundpreis" v={euro2(a.grundpreisMonat * 12)} />
          <Zeile l="Preis Hausstrom" v={euro2(hausPreis)} cls="strong" />
          {a.wp ? (
            <>
              <Gruppe titel="Wärmepumpe" />
              <Zeile l="Strom aus dem Netz" v={euro2(wpPreis)} sub={`${kw(a.netzWp)} von ${kw(a.wp)}`} />
              <Zeile l="Bonus Wärmepumpe" v={wpBonus > 0 ? `− ${euro2(wpBonus)}` : '–'} cls={bonusCls}
                sub={e.wpSteuerbar ? `${ganz(K.bonusWp * 12)} € pro Jahr${nurTarif}` : `Nach Kompatibilitätsprüfung bis zu ${ganz(K.bonusWp * 12)} € pro Jahr`} />
            </>
          ) : null}
          {z.speicher === 'ja' ? (
            <>
              <Gruppe titel={`Heimspeicher, ${dezimal(z.speicherKwh)} kWh`} />
              <Zeile l="Bonus Heimspeicher" v={spBonus > 0 ? `− ${euro2(spBonus)}` : '–'} cls={bonusCls}
                sub={e.speicherSteuerbar ? `${ganz(K.bonusSpeicher * 12)} € pro Jahr${nurTarif}` : `Nach Kompatibilitätsprüfung bis zu ${ganz(K.bonusSpeicher * 12)} € pro Jahr`} />
            </>
          ) : null}
          <Gruppe titel="eyond Energiemanager" />
          <Zeile l="eyond Energiemanager" v={euro2(a.gebuehrHems)} sub={`${ganz(K.hemsMonat * 12)} € pro Jahr${m && e.wartemonate > 0 ? ', bis zum Lieferbeginn kostenfrei' : ''}`} />
          {a.smartMeterJahr ? <Zeile l="Smart Meter über Metrify" v={euro2(a.smartMeterJahr)} /> : null}
          {/* Keine Vergütung für eingespeisten Strom ausweisen, nur grauer Hinweis (Feedback 20261204T091542-ad063a). */}
          <p className="r-fine kf-eeg">{EEG_HINWEIS}</p>
        </Karte>
        {a.ev ? (
          <Karte icon={<img src={BILD.auto} alt="" />} titel="Dein Elektrofahrzeug" summeL="Preis Fahrzeugstrom" summe={euro2(evPreis - (m ? evBonus : 0) - a.par14a)} summeSub="inklusive Bonus und Netzentgelt-Ersparnis">
            <Zeile l="Ladestrom zu Hause" v={kw(a.ev)} />
            <Zeile l="davon eigener PV-Strom" v={`− ${kw(a.eigenEv)}`} cls="neg" />
            <Zeile l="aus dem Netz" v={kw(a.netzEv)} cls="strong" />
            <Zeile l="× Arbeitspreis" v={`${dezimal(pr)} ct/kWh`} />
            <Zeile l="Gesamtpreis ohne Bonus" v={euro2(evPreis)} cls="strong" />
            <Zeile l="Bonus je geladener Kilowattstunde" v={evBonus > 0 ? `− ${euro2(evBonus)}` : '–'} cls={bonusCls}
              sub={`${dezimal(K.bonusAutoCt)} ct für jede kWh, die dein Auto zu Hause lädt, auch PV-Strom${m ? '' : '. Nur mit eyond Stromtarif'}`} />
            <Zeile l="Netzdienliche Steuerung nach § 14a Energiewirtschaftsgesetz" v={`− ${euro2(a.par14a)}`} cls="bonus"
              sub="Dein Netzbetreiber darf die Wallbox bei Engpässen kurz drosseln. Dafür zahlst du weniger Netzentgelt. Beispielwert, abhängig vom Netzbetreiber." />
          </Karte>
        ) : null}
      </div>
      {a.gedeckelt ? <p className="r-fine">Vorsichtig gerechnet: Der Bonus ist hier auf deine jährlichen Arbeitspreiskosten begrenzt.</p> : null}
      {!m ? (
        <Hinweis art="soft">eyond Home ist auf den eyond Home Stromtarif ausgelegt. Mit ihm kämen rund <b>{ganz(wt.bonusEuro)} € Bonus pro Jahr</b> dazu. Wechseln kannst du bis {monatLabel(e.tarifGrenze)}. Dafür brauchst du einen Smart Meter.</Hinweis>
      ) : null}
      {m && z.smartMeter !== 'ja' ? <p className="r-fine">Den vollen Bonus gibt es, sobald dein Smart Meter eingebaut und aktiviert ist, in der Regel nach 6 bis 8 Wochen.</p> : null}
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
    t.einspeisung(dezimal(K.einspeiseCt)),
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
