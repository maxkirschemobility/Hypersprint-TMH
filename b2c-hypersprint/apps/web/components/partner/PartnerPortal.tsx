'use client';

import { useEffect, useRef, useState } from 'react';
import { BETRIEB, SCREENS, VIDEOS } from '../../content/partner/onboarding';
import { NACH_REGISTRIERUNG, OFFEN, ausHash, bereichVon, hatLeiste, nachAnmeldung, sichtbarerScreen, videoStand, type ScreenId } from '../../lib/partner';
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
import { KundeEinbringen, Leads, type EigenerKunde } from './Bereich';
import { IBN_START, Inbetriebnahme, type IbnProjekt, type IbnZustand } from './Inbetriebnahme';
import { IBN_ERSTPROJEKT, IBN_EYOND_LEAD, ibnKundeId } from '../../content/partner/inbetriebnahme';
import { leadIbnProjekt, leadName, type Lead } from '../../lib/leads';
import { istTourHash, zielNachTour } from '../../lib/tour';
import { TOUR } from '../../content/partner/tour';
import Tour from './Tour';
import NavIcon from './NavIcon';
import { Nutzermenue } from './Nutzermenue';
import { PortalNavigation } from './PortalNavigation';
import { Schublade } from './Schublade';
import './portal.css';

/**
 * Geschützter Bereich des Installateur-Portals (/partner/) als klickbarer Prototyp für Nutzertests.
 * Ohne Anmeldung sind nur Anmeldung, „Partner werden“ und die Bestätigung danach sichtbar. Kein Backend, alle Daten sind Beispiele.
 */
export default function PartnerPortal({ start }: {
  /** Startzustand für Render-Tests. Die Seite selbst startet immer abgemeldet. */
  start?: { angemeldet: boolean; screen: ScreenId };
}) {
  /** Ziel aus Navigation oder Hash. Gezeigt wird `sicht` (siehe unten). */
  const [screen, setScreen] = useState<ScreenId>(start?.screen ?? 'anmeldung');
  /** Anmeldung abgeschickt. Bewusst nur im Speicher der Seite: nach dem Neuladen meldet man sich wieder an. */
  const [angemeldet, setAngemeldet] = useState(start?.angemeldet ?? false);
  const [gesehen, setGesehen] = useState<string[]>([]);
  const [termin, setTermin] = useState<string | null>(null);
  const [lead, setLead] = useState<'offen' | 'angenommen' | 'abgegeben'>('offen');
  const [kunden, setKunden] = useState<EigenerKunde[]>([]);
  /** Angenommene Leads aus „Installateur finden“ (nur im Seitenzustand, wie die Anmeldung). */
  const [hausLeads, setHausLeads] = useState<Lead[]>([]);
  const [ibn, setIbn] = useState<IbnZustand>(IBN_START);
  const [meldung, setMeldung] = useState<string | null>(null);
  /** Registrierung ohne Gewerbeschein abgeschickt („Reiche ich später nach“): die Bestätigung erinnert daran. */
  const [gewerbescheinNachreichen, setGewerbescheinNachreichen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Laufende Onboarding-Tour mit dem Ziel danach. Bewusst nicht gespeichert: sie kommt bei jeder Anmeldung. */
  const [tour, setTour] = useState<{ ziel: ScreenId } | null>(null);
  /** Direktlink /partner/#tour: öffnet die Tour (ohne Anmeldung erst nach der Anmeldung, die startet sie ohnehin). */
  const [tourWunsch, setTourWunsch] = useState(false);
  /** Navigation als Schublade (Tablet/Handy). */
  const [menueOffen, setMenueOffen] = useState(false);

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

  const melde = (text: string) => {
    setMeldung(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMeldung(null), 2600);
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
    setAngemeldet(false); setGesehen([]); setTermin(null); setLead('offen'); setKunden([]); setHausLeads([]); setIbn(IBN_START); setTour(null);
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
  const dokumentiert = Object.keys(ibn.protokolle);
  const ibnProjekte: IbnProjekt[] = [
    IBN_ERSTPROJEKT,
    ...(lead === 'angenommen' ? [IBN_EYOND_LEAD] : []),
    ...hausLeads.map(leadIbnProjekt),
    ...kunden.map((k, i) => ({ id: ibnKundeId(i), name: k.name, ort: k.ort || 'Ort fehlt noch' })),
  ];
  const aktuell = SCREENS.find((s) => s.id === sicht)!;

  /** Zähler an „Leads“: der neue eyond-Lead aus dem Seitenzustand (kein eigener API-Aufruf). */
  const neu = { leads: lead === 'offen' ? 1 : 0 };
  const waehle = (id: ScreenId) => { setMenueOffen(false); zeige(id); };

  return (
    <>
      <div className="pa-kopf">
        <div className="pa-wrap pa-kopf__zeile">
          {bereich ? (
            <button type="button" className="pa-iconknopf pa-menueknopf" aria-label="Menü öffnen" aria-haspopup="dialog"
              aria-expanded={menueOffen} aria-controls="pa-schublade" onClick={() => setMenueOffen(true)}>
              <NavIcon name="menue" size={22} />
            </button>
          ) : null}
          <div className="pa-kopf__marke"><b>Installateur-Portal</b><span>{angemeldet ? 'Partnerbereich' : 'Geschützter Bereich'}</span></div>
          {angemeldet ? (
            <button type="button" className="pa-neu" aria-label="Neuen Kunden anlegen" data-tipp="Neuen Kunden anlegen" onClick={() => zeige('kunde')}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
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

      <div className={`pa-wrap pa-rahmen${bereich ? ' pa-rahmen--nav' : ''}`}>
        {bereich ? (
          <aside className="pa-leiste">
            <PortalNavigation sicht={sicht} zeige={zeige} neu={neu} />
          </aside>
        ) : null}
        <div className="pa-inhalt">
        {sicht === 'anmeldung' && <Anmeldung weiter={anmelden} registrieren={() => zeige('einladung')} />}
        {sicht === 'einladung' && <Einladung weiter={(r) => { setGewerbescheinNachreichen(r.gewerbescheinNachreichen); zeige('registriert'); }} anmelden={() => zeige('anmeldung')} />}
        {sicht === 'registriert' && <Registriert weiter={nachRegistrierung} gewerbescheinNachreichen={gewerbescheinNachreichen} />}
        {sicht === 'uebersicht' && (
          <Uebersicht gesehen={gesehen} termin={termin} leadOffen={lead === 'offen'} dokumentiert={dokumentiert} zeige={zeige}>
            <HilfeJetzt melde={melde} />
          </Uebersicht>
        )}
        {sicht === 'prozesse' && <ProzessUebersicht zeige={zeige} />}
        {istProzess(sicht) && <ProzessAnsicht id={sicht} zeige={zeige} />}
        {sicht === 'videos' && (
          <Videos
            gesehen={gesehen}
            ansehen={(id) => {
              const neu = gesehen.includes(id) ? gesehen : [...gesehen, id];
              setGesehen(neu);
              const alle = VIDEOS.map((v) => v.id);
              if (videoStand(neu, alle).freigeschaltet && !videoStand(gesehen, alle).freigeschaltet) melde('Alle Videos gesehen. Deine Leads sind freigeschaltet.');
            }}
            weiter={() => zeige('projekt')}
          />
        )}
        {sicht === 'projekt' && <Erstprojekt termin={termin} waehle={setTermin} weiter={() => zeige('leads')} />}
        {sicht === 'leads' && (
          <Leads
            lead={lead}
            kunden={kunden}
            annehmen={() => { setLead('angenommen'); melde('Lead angenommen. Herr Yilmaz bekommt deinen Terminvorschlag.'); }}
            abgeben={() => { setLead('abgegeben'); melde('Lead abgegeben. Er geht an einen anderen Partner in der Nähe.'); }}
            einbringen={() => zeige('kunde')}
            pruefen={() => zeige('kompatibilitaet')}
            dokumentiert={dokumentiert}
            dokumentieren={(projektId) => { setIbn((z) => ({ ...z, projektId })); zeige('inbetriebnahme'); }}
            hausLeads={hausLeads}
            leadAnnehmen={(l) => { setHausLeads((alt) => (alt.some((a) => a.id === l.id) ? alt : [...alt, l])); melde(`Lead angenommen. Die Kontaktdaten von ${leadName(l, true)} sind freigeschaltet.`); }}
          />
        )}
        {sicht === 'kunde' && (
          <KundeEinbringen
            anlegen={(k) => { setKunden([...kunden, k]); melde('Kunde angelegt.'); }}
            hinweis={melde}
            zuLeads={() => zeige('leads')}
          />
        )}
        {sicht === 'inbetriebnahme' && <Inbetriebnahme projekte={ibnProjekte} zustand={ibn} aendere={setIbn} melde={melde} zuLeads={() => zeige('leads')} />}
        {sicht === 'einwaende' && <Einwaende />}
        {sicht === 'kundentermin' && <Kundentermin />}
        {sicht === 'profil' && <Profil abmelden={abmelden} />}
        {sicht === 'hilfe' && <Hilfe melde={melde} tour={() => tourStarten('hilfe')} />}
        {sicht === 'kompatibilitaet' && <KompatibilitaetScreen />}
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
      {meldung ? <Toast>{meldung}</Toast> : null}
    </>
  );
}
