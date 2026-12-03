'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { TEXTE } from '../../content/konfigurator-texte';
import { setzeChatFokus } from '../../lib/chatKontext';
import {
  SCHRITT_LABEL, START_ZUSTAND, alsZeitrafferAnlage, berechne, chatFokus, mitStandardtarif, schritteFuer, vergleichMitWechsel, type KonfigZustand, type Schritt,
  type Variante, type ZeitrafferAnlage, type ZeitrafferEinstellungen,
} from '../../lib/konfigurator';
import { Icon } from './bausteine';
import Alternativ from './Alternativ';
import AngabenAnpassen, { AnpassenKnopf } from './AngabenAnpassen';
import DruckAktion from './Druckblatt';
import Empfehlung, { Pruefliste, Richtwert } from './Empfehlung';
import { Annahmen, Banner, Details, Hero, Kosten } from './Ergebnis';
import SchrittInhalt, { type Inhalt } from './Schritte';
import Setup from './Setup';
import { VarianteKontext } from './variante';
import Vorschau from './Vorschau';
import Weiter from './Weiter';
import '../bestellung/empfehlung.css';
import './konfigurator.css';

export interface KonfiguratorProps {
  vorbelegung?: Partial<KonfigZustand>;
  /** Tagessimulation (Zeitraffer) im Ergebnis direkt unter dem Hero. Ohne Prop entfällt der Abschnitt. */
  simulation?: (anlage: ZeitrafferAnlage, einstellungen: ZeitrafferEinstellungen) => ReactNode;
  /**
   * `installateur`: der Installateur gibt die Daten seines Kunden ein (ohne Tarif-Schritt, Hardware-Empfehlung).
   * Nur im Installateurportal hinter der Anmeldung einbinden, nie auf einer öffentlichen Seite.
   */
  variante?: Variante;
}

type FrageSchritt = Exclude<Schritt, 'result'>;

/** Schritt-für-Schritt-Konfigurator „Dein Home-Check“ im Offering-Design; Variante `kunde` (Standard) oder `installateur`. */
export default function Konfigurator({ vorbelegung, simulation, variante = 'kunde' }: KonfiguratorProps) {
  const [zustand, setZ] = useState<KonfigZustand>(() => ({ ...START_ZUSTAND, ...vorbelegung }));
  const [anpassen, setAnpassen] = useState(false);
  const wurzel = useRef<HTMLDivElement>(null);
  const erstesRendern = useRef(true);
  const vorbelegungKey = JSON.stringify(vorbelegung ?? {});
  const installateur = variante === 'installateur';
  const t = TEXTE[variante];
  const schritte = schritteFuer(variante);
  const ende = schritte.length - 1;
  const frageSchritte = schritte.slice(0, ende) as FrageSchritt[];
  // Installateur: keine Tarifdaten des Kunden, auch nicht aus einer Vorbelegung.
  const z = installateur ? mitStandardtarif(zustand) : zustand;

  // Die Seite liest den Link erst im Browser: spätere Vorbelegung übernehmen.
  useEffect(() => {
    if (vorbelegung) setZ((alt) => ({ ...alt, ...vorbelegung }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vorbelegungKey]);

  useEffect(() => {
    if (erstesRendern.current) { erstesRendern.current = false; return; }
    wurzel.current?.scrollIntoView({ block: 'start' });
    wurzel.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [z.schritt]);

  const heute = new Date();
  const e = berechne(z, heute, variante);
  const setze = (teil: Partial<KonfigZustand>) => setZ((alt) => ({ ...alt, ...teil }));
  const gehe = (i: number, teil: Partial<KonfigZustand> = {}) => {
    const ziel = Math.max(0, Math.min(ende, i));
    setZ((alt) => ({ ...alt, ...teil, schritt: ziel, weitester: Math.max(alt.weitester, ziel) }));
  };
  const istErgebnis = e.schritt === 'result';
  // Kunden-Ergebnis als Kontext für den schwebenden Chat auf /eyond-home/ (Installateur: nie).
  const fokus = istErgebnis && !installateur ? chatFokus(z, e) : null;
  useEffect(() => { setzeChatFokus(fokus); }, [fokus]);
  useEffect(() => () => setzeChatFokus(null), []);
  const knopf = <AnpassenKnopf onOeffnen={() => setAnpassen(true)} />;
  const frage = t.fragen[e.schritt as FrageSchritt] ?? ['', ''];
  const simulationsAbschnitt = simulation ? (
    <section className="r-sec kf-simulation" id="kf-simulation">
      <div className="r-sec-h"><h2>{t.simulation[0]}</h2><p>{t.simulation[1]}</p></div>
      {simulation(alsZeitrafferAnlage(z), z.zeitraffer)}
    </section>
  ) : null;

  return (
    <VarianteKontext.Provider value={variante}>
    <div id="cfg" className="kf" ref={wurzel}>
      <header className="c-hdr">
        <div className="wrap">
          <span className="ux-header-title">{t.kopf.titel}</span>
          {z.empfohlenVonInstallateur && !installateur ? <p className="bs-empfehlung">Empfohlen von deinem Installateur</p> : null}
        </div>
        <div className="c-prog" role="progressbar" aria-label="Fortschritt" aria-valuemin={0} aria-valuemax={100} aria-valuenow={e.fortschritt}>
          <div style={{ width: `${e.fortschritt}%` }} />
        </div>
      </header>
      <main className={`c-main${istErgebnis ? ' is-result' : ''}`}>
        {istErgebnis ? (
          <div className="r-wrap">
            {installateur ? (
              <>
                {e.passtNicht ? <Alternativ z={z} e={e} aktion={knopf} /> : <Empfehlung z={z} e={e} aktion={knopf} />}
                <Pruefliste e={e} />
                <Setup z={z} e={e} setze={setze} />
                {e.passtNicht ? null : <><Richtwert e={e} />{simulationsAbschnitt}</>}
                <DruckAktion z={z} e={e} />
                {e.passtNicht ? null : <Annahmen z={z} e={e} />}
              </>
            ) : (
              <>
                {e.passtNicht ? <Alternativ z={z} e={e} aktion={knopf} /> : (
                  <>
                    <Hero z={z} e={e} setze={setze} aktion={knopf} vergleich={vergleichMitWechsel(z, heute, variante)} />
                    {simulationsAbschnitt}
                    <Banner z={z} e={e} setze={setze} />
                    <Kosten z={z} e={e} setze={setze} />
                    <Details z={z} e={e} setze={setze} />
                  </>
                )}
                <Setup z={z} e={e} setze={setze} />
                <Weiter z={z} e={e} />
                <DruckAktion z={z} e={e} />
                {e.passtNicht ? null : <Annahmen z={z} e={e} />}
              </>
            )}
            <AngabenAnpassen z={z} e={e} setze={setze} offen={anpassen} onSchliessen={() => setAnpassen(false)} />
            <div className="c-nav kf-neu"><button type="button" className="back" onClick={() => { setAnpassen(false); gehe(0); }}>{Icon.back}Von vorn beginnen</button></div>
          </div>
        ) : (
          <>
            <nav className="ux-stages" aria-label="Schritte" style={{ ['--stufen' as string]: frageSchritte.length }}>
              {frageSchritte.map((s, i) => {
                const aktuell = i === z.schritt;
                const fertig = i < z.schritt;
                return (
                  <button key={s} type="button" disabled={i > Math.max(z.weitester, z.schritt)} aria-current={aktuell ? 'step' : undefined}
                    className={fertig ? 'is-done' : undefined} onClick={() => gehe(i)}>
                    <span>{fertig ? Icon.check : i + 1}</span><b>{SCHRITT_LABEL[s]}</b>
                  </button>
                );
              })}
            </nav>
            <div className="c-cols">
              <section className="c-q">
                <div className="qt">
                  <span className="eb">{`Schritt ${z.schritt + 1} von ${e.fragen}${e.schritt === 'tarif' ? ' · optional' : ''}`}</span>
                  <h1 tabIndex={-1}>{frage[0]}</h1>
                  <p>{frage[1]}</p>
                </div>
                <SchrittInhalt inhalt={e.schritt as Inhalt} z={z} e={e} setze={setze} />
                <div className="c-nav">
                  <button type="button" className="back" disabled={z.schritt === 0} onClick={() => gehe(z.schritt - 1)}>{Icon.back}Zurück</button>
                  <div className="ux-nav-actions">
                    {e.schritt === 'tarif' && !z.wechsel ? <button type="button" className="skip" onClick={() => gehe(ende)}>Überspringen</button> : null}
                    <button type="button" className="btn" disabled={!e.frageOk} onClick={() => gehe(z.schritt + 1)}>{z.schritt === ende - 1 ? 'Ergebnis ansehen' : 'Weiter'}</button>
                  </div>
                </div>
              </section>
              <Vorschau z={z} e={e} />
            </div>
          </>
        )}
        <p className="ux-page-footer">{t.kopf.fuss}</p>
      </main>
    </div>
    </VarianteKontext.Provider>
  );
}
