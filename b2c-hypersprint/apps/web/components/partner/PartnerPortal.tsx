'use client';

import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { BETRIEB, SCREENS, VIDEOS } from '../../content/partner/onboarding';
import { LEISTE_SCHLUESSEL, NACH_REGISTRIERUNG, OFFEN, ausHash, bereichVon, hatLeiste, leisteEingeklappt, leisteWert, nachAnmeldung, sichtbarerScreen, type ScreenId } from '../../lib/partner';
import { Anmeldung, Einladung, Erstprojekt, Registriert, Videos } from './Onboarding';
import { Einwaende } from './Einwaende';
import { Kundentermin } from './Kundentermin';
import { KompatibilitaetScreen } from './KompatibilitaetScreen';
import { HilfeJetzt } from './HilfeJetzt';
import { Hilfe, Profil } from './Profil';
import { Uebersicht } from './Uebersicht';
import { ProzessAnsicht, ProzessUebersicht } from './Prozesse';
import { istProzess } from '../../lib/prozesse';
import Toast from '../ui/Toast';
import { KundeEinbringen, Leads } from './Bereich';
import { Inbetriebnahme } from './Inbetriebnahme';
import { leadsLaden } from '../../lib/leads';
import { hinweisSichtbar, hinweisText } from '../../lib/neue-anfragen';
import {
  PORTAL_START, VIDEOS_FERTIG, dokumentiert as dokumentierteProjekte, ibnProjekte as ibnProjekteVon, meldung, naechsteKundenId, offen as offeneVon,
  offeneHausLeads as offeneHausLeadsVon, portalReducer, schaltetVideosFrei, type PortalAktion,
} from '../../lib/portal-zustand';
import type { HausLaden } from './EyondHomeLeads';
import { NeueAnfragenHinweis } from './NeueAnfragenHinweis';
import { istTourHash, zielNachTour } from '../../lib/tour';
import { TOUR } from '../../content/partner/tour';
import Tour from './Tour';
import NavIcon from './NavIcon';
import { Nutzermenue } from './Nutzermenue';
import { PortalNavigation } from './PortalNavigation';
import { Schublade } from './Schublade';
import { lies as liesSpeicher, schreib } from '../../lib/speicher';
import './portal.css';

/**
 * Geschützter Bereich des Installateur-Portals (/partner/) als klickbarer Prototyp für Nutzertests.
 * Ohne Anmeldung sind nur Anmeldung, „Partner werden“ und die Bestätigung danach sichtbar. Kein Backend, alle Daten sind Beispiele.
 */
export default function PartnerPortal({ start }: {
  /** Startzustand für Render-Tests. Die Seite selbst startet immer abgemeldet. */
  start?: { angemeldet: boolean; screen: ScreenId; tour?: boolean };
}) {
  /** Ziel aus Navigation oder Hash. Gezeigt wird `sicht` (siehe unten). */
  const [screen, setScreen] = useState<ScreenId>(start?.screen ?? 'anmeldung');
  /** Anmeldung abgeschickt. Bewusst nur im Speicher der Seite: nach dem Neuladen meldet man sich wieder an. */
  const [angemeldet, setAngemeldet] = useState(start?.angemeldet ?? false);
  /** Fachzustand (Leads, Kunden, Checks, Videos, Inbetriebnahme), nur im Seitenzustand wie die Anmeldung: lib/portal-zustand.ts. */
  const [z, dispatch] = useReducer(portalReducer, PORTAL_START);
  const { gesehen, termin, lead, kunden, hausLeads, ibn, checks, gewerbescheinNachreichen } = z;
  /** Leads aus GET /api/leads, geladen nach der Anmeldung (für Bereich, Zähler und Hinweis). */
  const [hausLaden, setHausLaden] = useState<HausLaden>({ art: 'ok', leads: [] });
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Laufende Onboarding-Tour mit dem Ziel danach. Bewusst nicht gespeichert: sie kommt bei jeder Anmeldung. */
  const [tour, setTour] = useState<{ ziel: ScreenId } | null>(start?.tour ? { ziel: 'uebersicht' } : null);
  /** Direktlink /partner/#tour: öffnet die Tour (ohne Anmeldung erst nach der Anmeldung, die startet sie ohnehin). */
  const [tourWunsch, setTourWunsch] = useState(false);
  /** Navigation als Schublade (Tablet/Handy). */
  const [menueOffen, setMenueOffen] = useState(false);
  /** Gespeicherter Zustand der Seitenleiste (localStorage), erst nach dem Laden gelesen; `leisteBereit` schaltet danach die Animation ein. */
  const [leisteGespeichert, setLeisteGespeichert] = useState<string | null>(null);
  const [leisteBereit, setLeisteBereit] = useState(false);
  useEffect(() => { setLeisteGespeichert(liesSpeicher(LEISTE_SCHLUESSEL)); setLeisteBereit(true); }, []);

  const zeige = (id: ScreenId) => {
    setScreen(id);
    if (window.location.hash.slice(1) !== id) window.history.replaceState(null, '', `#${id}`);
    window.scrollTo?.({ top: 0 });
  };

  useEffect(() => {
    const lies = () => { setScreen(ausHash(window.location.hash)); if (istTourHash(window.location.hash)) setTourWunsch(true); };
    lies();
    const onHash = lies;
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Wird das Fenster breit genug für die Seitenleiste, schließt die Schublade.
  useEffect(() => {
    if (!menueOffen) return;
    const breite = () => { if (hatLeiste(window.innerWidth)) setMenueOffen(false); };
    window.addEventListener('resize', breite);
    return () => window.removeEventListener('resize', breite);
  }, [menueOffen]);

  const hausAktualisieren = useCallback(async () => {
    setHausLaden({ art: 'laedt' });
    const r = await leadsLaden();
    setHausLaden(r.art === 'ok' ? { art: 'ok', leads: r.leads } : { art: 'fehler' });
  }, []);
  useEffect(() => { if (angemeldet) void hausAktualisieren(); }, [angemeldet, hausAktualisieren]);

  const melde = (text: string) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };
  /** Aktion ausführen und ihre Meldung zeigen. */
  const tue = (a: PortalAktion) => {
    dispatch(a);
    const text = meldung(a);
    if (text) melde(text);
  };

  /** Tour starten: im Hintergrund die Übersicht, das Ziel (Hash) öffnet sich nach Ende oder „Überspringen“. */
  const tourStarten = (ziel: ScreenId) => { setAngemeldet(true); setTourWunsch(false); setTour({ ziel: zielNachTour(ziel) }); setScreen('uebersicht'); window.scrollTo?.({ top: 0 }); };
  const tourBeenden = () => { if (tour) zeige(tour.ziel); setTour(null); };

  useEffect(() => {
    if (tourWunsch && angemeldet) tourStarten('uebersicht');
  }, [tourWunsch, angemeldet]); // eslint-disable-line react-hooks/exhaustive-deps

  const anmelden = () => tourStarten(nachAnmeldung(screen));
  /** Im Prototyp sperrt die Wartezeit auf die Freischaltung nichts: nach der Tour geht es angemeldet zu den Trainingsvideos. */
  const nachRegistrierung = () => tourStarten(NACH_REGISTRIERUNG);
  const abmelden = () => { setAngemeldet(false); setTour(null); setMenueOffen(false); zeige('anmeldung'); };

  const zuruecksetzen = () => {
    setAngemeldet(false); dispatch({ typ: 'zuruecksetzen' }); setTour(null);
    zeige('anmeldung');
  };

  /** Moderation: Anmeldung und „Partner werden“ gibt es nur abgemeldet, also meldet der Sprung dorthin ab. */
  const moderiere = (id: ScreenId) => {
    if (OFFEN.includes(id)) setAngemeldet(false);
    zeige(id);
  };

  /** `screen` ist das Ziel (auch im Hash), `sicht` das, was gezeigt wird: ohne Anmeldung statt eines Bereichs die Anmeldung. */
  const sicht = sichtbarerScreen(screen, angemeldet);
  const bereich = bereichVon(sicht);
  const dokumentiert = dokumentierteProjekte(z);
  const ibnProjekte = ibnProjekteVon(z);
  const aktuell = SCREENS.find((s) => s.id === sicht)!;

  const apiLeads = hausLaden.art === 'ok' ? hausLaden.leads : [];
  const offen = offeneVon(z, apiLeads);
  const offeneHausLeads = offeneHausLeadsVon(z, apiLeads);
  const hinweis = hinweisSichtbar({ anzahl: offen.length, sicht, tourLaeuft: Boolean(tour), geschlossen: z.hinweisZu }) ? hinweisText(offen) : null;
  /** Zähler an „Leads“: alle offenen Anfragen. */
  const neu = { leads: offen.length };
  const waehle = (id: ScreenId) => { setMenueOffen(false); zeige(id); };
  const eingeklappt = leisteEingeklappt(leisteGespeichert, Boolean(tour));
  const leisteUmschalten = () => {
    const wert = leisteWert(!eingeklappt);
    setLeisteGespeichert(wert);
    schreib(LEISTE_SCHLUESSEL, wert);
  };
  const leisteText = eingeklappt ? 'Menü ausklappen' : 'Menü einklappen';
  /** Nach der Breiten-Animation neu messen lassen (die Tour hört auf resize). */
  const leisteFertig = () => window.dispatchEvent(new Event('resize'));
  const rahmenKlasse = bereich
    ? `pa-rahmen pa-rahmen--nav${eingeklappt ? ' is-eingeklappt' : ''}${leisteBereit ? ' is-animiert' : ''}`
    : 'pa-wrap pa-rahmen';

  return (
    <>
      <div className="pa-kopf">
        <div className="pa-kopf__zeile">
          {bereich ? (
            <button type="button" className="pa-iconknopf pa-menueknopf" aria-label="Menü öffnen" aria-haspopup="dialog"
              aria-expanded={menueOffen} aria-controls="pa-schublade" onClick={() => setMenueOffen(true)}>
              <NavIcon name="menue" size={22} />
            </button>
          ) : null}
          <div className="pa-kopf__marke"><b>Installateur-Portal</b><span>{angemeldet ? 'Partnerbereich' : 'Geschützter Bereich'}</span></div>
          {angemeldet ? (
            <button type="button" className="pa-neu" onClick={() => zeige('kunde')}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              <span>Kunden einbringen</span>
            </button>
          ) : null}
          {angemeldet ? (
            <Nutzermenue person={BETRIEB.person} betrieb={BETRIEB.name}
              status="Partner"
              eintraege={[
                { id: 'profil', label: 'Mein Profil', aktion: () => zeige('profil') },
                { id: 'tour', label: TOUR.erneut, aktion: () => tourStarten(sicht) },
                { id: 'hilfe', label: 'Hilfe', aktion: () => zeige('hilfe') },
                { id: 'abmelden', label: 'Abmelden', aktion: abmelden, trenner: true },
              ]} />
          ) : <span className="pa-pill">Prototyp · Inhalte sind Beispiele</span>}
        </div>
      </div>

      <div className={rahmenKlasse} onTransitionEnd={(e) => { if (e.target === e.currentTarget) leisteFertig(); }}>
        {bereich ? (
          <aside className="pa-leiste">
            <div className="pa-leiste__innen">
              <div id="pa-leiste-nav" className="pa-leiste__nav">
                <PortalNavigation sicht={sicht} zeige={zeige} neu={neu} schmal={eingeklappt} />
              </div>
              <button type="button" className="pa-leiste__knopf" aria-label={leisteText} title={leisteText}
                aria-expanded={!eingeklappt} aria-controls="pa-leiste-nav" onClick={leisteUmschalten}>
                <NavIcon name="einklappen" />
                <span className="pa-leiste__knopftext" aria-hidden="true">{leisteText}</span>
              </button>
            </div>
          </aside>
        ) : null}
        <div className="pa-inhalt">
        {hinweis ? (
          <NeueAnfragenHinweis text={hinweis} schliessen={() => dispatch({ typ: 'hinweisSchliessen' })}
            ansehen={() => { if (sicht === 'leads') document.getElementById('neue-anfragen')?.scrollIntoView({ behavior: 'smooth' }); else zeige('leads'); }} />
        ) : null}
        {sicht === 'anmeldung' && <Anmeldung weiter={anmelden} registrieren={() => zeige('einladung')} />}
        {sicht === 'einladung' && <Einladung weiter={(r) => { dispatch({ typ: 'registriert', gewerbescheinNachreichen: r.gewerbescheinNachreichen }); zeige('registriert'); }} anmelden={() => zeige('anmeldung')} />}
        {sicht === 'registriert' && <Registriert weiter={nachRegistrierung} gewerbescheinNachreichen={gewerbescheinNachreichen} />}
        {sicht === 'uebersicht' && (
          <Uebersicht gesehen={gesehen} termin={termin} neueAnfragen={offen.length} dokumentiert={dokumentiert} zeige={zeige}>
            <HilfeJetzt melde={melde} />
          </Uebersicht>
        )}
        {sicht === 'prozesse' && <ProzessUebersicht zeige={zeige} />}
        {istProzess(sicht) && <ProzessAnsicht id={sicht} zeige={zeige} />}
        {sicht === 'videos' && (
          <Videos
            gesehen={gesehen}
            ansehen={(id) => {
              if (schaltetVideosFrei(z, id, VIDEOS.map((v) => v.id))) melde(VIDEOS_FERTIG);
              dispatch({ typ: 'videoGesehen', id });
            }}
            weiter={() => zeige('projekt')}
          />
        )}
        {sicht === 'projekt' && <Erstprojekt termin={termin} waehle={(t) => dispatch({ typ: 'terminWaehlen', termin: t })} weiter={() => zeige('leads')} />}
        {sicht === 'leads' && (
          <Leads
            lead={lead}
            kunden={kunden}
            annehmen={() => tue({ typ: 'leadAnnehmen' })}
            abgeben={() => tue({ typ: 'leadAbgeben' })}
            einbringen={() => zeige('kunde')}
            pruefen={() => zeige('kompatibilitaet')}
            dokumentiert={dokumentiert}
            dokumentieren={(projektId) => { dispatch({ typ: 'inbetriebnahmeOeffnen', projektId }); zeige('inbetriebnahme'); }}
            hausLaden={hausLaden}
            aktualisieren={() => void hausAktualisieren()}
            hausLeads={hausLeads}
            offeneHausLeads={offeneHausLeads}
            checks={checks}
            checkSpeichern={(id, check) => dispatch({ typ: 'checkSpeichern', id, check })}
            kundentermin={() => zeige('kundentermin')}
            leadAnnehmen={(l) => tue({ typ: 'anfrageAnnehmen', lead: l })}
            leadAbgeben={(l) => tue({ typ: 'anfrageAbgeben', id: l.id })}
          />
        )}
        {sicht === 'kunde' && (
          <KundeEinbringen
            anlegen={(kunde) => { const id = naechsteKundenId(z); tue({ typ: 'kundeAnlegen', kunde }); return id; }}
            checkSpeichern={(id, check) => dispatch({ typ: 'checkSpeichern', id, check })}
            kundentermin={() => zeige('kundentermin')}
            hinweis={melde}
            zuLeads={() => zeige('leads')}
          />
        )}
        {sicht === 'inbetriebnahme' && <Inbetriebnahme projekte={ibnProjekte} zustand={ibn} aendere={(zustand) => dispatch({ typ: 'inbetriebnahmeAendern', zustand })} melde={melde} zuLeads={() => zeige('leads')} />}
        {sicht === 'einwaende' && <Einwaende />}
        {sicht === 'kundentermin' && <Kundentermin />}
        {sicht === 'profil' && <Profil abmelden={abmelden} />}
        {sicht === 'hilfe' && <Hilfe melde={melde} tour={() => tourStarten('hilfe')} />}
        {sicht === 'kompatibilitaet' && <KompatibilitaetScreen kundentermin={() => zeige('kundentermin')} zuLeads={() => zeige('leads')} />}
        </div>
      </div>

      {/* Hilfe für die Moderation im Nutzertest: kein Teil des Portals, deshalb eingeklappt am Seitenende. */}
      <details className="pa-wrap pa-mod">
        <summary>Moderation (nur im Prototyp)</summary>
        <div className="pa-mod__inhalt">
          <div>
            <h2>Testfrage zu dieser Ansicht</h2>
            <p className="pa-mod__q">{aktuell.testfrage}</p>
            <p className="pa-mod__hint">{aktuell.hinweis}</p>
            <div className="pa-aktionen">
              <button type="button" className="pa-ghost" onClick={zuruecksetzen}>Prototyp zurücksetzen</button>
              <button type="button" className="pa-ghost" onClick={() => tourStarten(sicht)}>{TOUR.erneut}</button>
            </div>
            <p className="pa-mod__note"><a href="/#zuruecksetzen">Daten für neues Interview zurücksetzen</a> (Test-Hub: Leads, Angebote, Support-Anfragen und Browser-Speicher)</p>
            <p className="pa-mod__note">Prototyp für Nutzertests mit Installateuren. Namen, Orte und Zahlen sind Beispiele, die Konditionen sind Hypothesen aus dem Installer-Vorschlag. Jede Ansicht hat einen Direktlink, z. B. /partner/#kompatibilitaet; /partner/#tour öffnet die Onboarding-Tour. Ohne Anmeldung erscheint statt eines Bereichs zuerst die Anmeldung, danach die Tour (bei jeder Anmeldung) und nach Ende oder „Überspringen“ der Zielbereich.</p>
          </div>
          <div>
            <h2>Ansichten</h2>
            <ol>
              {SCREENS.map((s, i) => (
                <li key={s.id}>
                  <button type="button" aria-current={s.id === sicht ? 'step' : undefined} onClick={() => moderiere(s.id)}>
                    <span>{i + 1}</span>{s.name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </details>
      {bereich && menueOffen ? (
        <Schublade id="pa-schublade" schliessen={() => setMenueOffen(false)}>
          <PortalNavigation sicht={sicht} zeige={waehle} neu={neu} kennung="schublade" />
        </Schublade>
      ) : null}
      {tour ? <Tour beenden={tourBeenden} /> : null}
      {toast ? <Toast>{toast}</Toast> : null}
    </>
  );
}
