'use client';

import { useState, type ReactNode } from 'react';
import { mailOk, markenName, type Ergebnis, type Grund, type KonfigZustand } from '../../lib/konfigurator';
import { BILD, Tag } from './bausteine';
import { useTexte, useVariante } from './variante';

export function warum(z: KonfigZustand): Record<Grund, [string, string]> {
  return {
    stellplatz: ['Kein eigener Stellplatz', 'Eine Wallbox braucht einen festen Stellplatz am Haus.'],
    pv: ['Keine PV-Anlage', 'Ohne eigenen Sonnenstrom gibt es nichts zu speichern.'],
    auto: ['Kein E-Auto', 'Das Auto ist der Speicher, der Strom ins Haus zurückgibt.'],
    marke: [`${markenName(z)} noch nicht unterstützt`, 'Das Laden in beide Richtungen gibt es zum Start für ausgewählte Mercedes-Benz Modelle.'],
  };
}

/** Ergebnis, wenn bidirektionales Laden gerade nicht passt: Gründe, passende Angebote, „Wir melden uns“. */
export default function Alternativ({ z, e, aktion }: { z: KonfigZustand; e: Ergebnis; aktion?: ReactNode }) {
  const [email, setEmail] = useState('');
  const [vorgemerkt, setVorgemerkt] = useState(false);
  const texte = warum(z);
  const t = useTexte().alternativ;
  // Angebote und „Wir melden uns“ richten sich an Endkund:innen.
  const mitAngeboten = useVariante() === 'kunde';
  const angebote: [string, string, string, string][] = [
    [BILD.em, 'eyond Energiemanager', 'Steuert PV-Anlage, Speicher und Wärmepumpe gemeinsam und hebt deinen Eigenverbrauch.', 'Bald verfügbar'],
    [BILD.tarif, 'eyond Stromtarif', '100 % Ökostrom mit Bonus für steuerbare Geräte in deinem Zuhause.', 'Platzhalter'],
  ];
  if (z.pv === 'nein') angebote.push([BILD.pv, 'PV-Anlage planen', 'Ein Partnerbetrieb in deiner Nähe plant mit dir die passende Anlage.', 'Platzhalter']);
  return (
    <>
      <section className="r-hero alt">
        <div className="r-hero-kopf">
          <div className="r-hero-top">
            <span className="ux-result-tag">{t.tag}</span>
            <h1 tabIndex={-1}>{t.titel}</h1>
            <p>{t.text}</p>
          </div>
          {aktion}
        </div>
        <div className="why">{e.gruende.map((g) => <div key={g}><b>{texte[g][0]}</b><small>{texte[g][1]}</small></div>)}</div>
      </section>
      {mitAngeboten ? (
      <section className="r-sec">
        <div className="r-sec-h"><h2>Passende Angebote für dich</h2><p>Platzhalter: Die konkreten Angebote ergänzen wir in Kürze.</p></div>
        <div className={`ccards${angebote.length === 2 ? ' two' : ''}`}>
          {angebote.map(([bild, titel, text, tag]) => (
            <article key={titel} className="ccard offer"><img src={bild} alt="" /><h3>{titel}</h3><p className="ccard-sub">{text}</p><Tag art="soon">{tag}</Tag></article>
          ))}
        </div>
        <div className="notify">
          {vorgemerkt ? (
            <div className="done" role="status"><strong>Du bist vorgemerkt</strong><span>Wir melden uns, sobald ein passendes Angebot für dein Setup verfügbar ist. In diesem Prototyp wird nichts gesendet.</span></div>
          ) : (
            <>
              <label>Wir melden uns, sobald es passt
                <input id="kf-notify-email" type="email" autoComplete="email" placeholder="Deine E-Mail" value={email} onChange={(ev) => setEmail(ev.target.value)} />
              </label>
              <button className="btn" type="button" disabled={!mailOk(email)} onClick={() => setVorgemerkt(true)}>Benachrichtigen</button>
            </>
          )}
        </div>
      </section>
      ) : null}
    </>
  );
}
