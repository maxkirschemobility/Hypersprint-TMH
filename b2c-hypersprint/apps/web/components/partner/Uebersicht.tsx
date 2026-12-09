import type { ReactNode } from 'react';
import { BETRIEB, ERSTPROJEKT, VIDEOS } from '../../content/partner/onboarding';
import { IBN_ERSTPROJEKT } from '../../content/partner/inbetriebnahme';
import { PROZESSE, SO_LAEUFTS } from '../../content/partner/prozesse';
import { anzahlText } from '../../lib/neue-anfragen';
import { videoStand, type ScreenId } from '../../lib/partner';
import Badge from '../ui/Badge';
import NavIcon from './NavIcon';
import { Seitenkopf } from './Seitenkopf';
import './neue-anfragen.css';

/** Start nach der Anmeldung: Begrüßung, die wichtigsten Einstiege als Karten und der Stand des Erstprojekts. */
export function Uebersicht({ gesehen, termin, neueAnfragen, dokumentiert, zeige, children }: {
  gesehen: readonly string[]; termin: string | null;
  /** Anzahl der Leads, die noch auf Annehmen oder Abgeben warten: dann steht die Leads-Karte vorn und ist hervorgehoben. */
  neueAnfragen: number;
  /** Projekt-IDs mit gespeichertem Inbetriebnahmeprotokoll. */
  dokumentiert: readonly string[]; zeige: (id: ScreenId) => void;
  /** Platz neben dem Erstprojekt, z. B. „Hilfe jetzt“. */
  children?: ReactNode;
}) {
  const videos = videoStand(gesehen, VIDEOS.map((v) => v.id));
  const ibnFertig = dokumentiert.includes(IBN_ERSTPROJEKT.id);
  const leads = neueAnfragen
    ? { id: 'leads' as const, titel: 'Leads', text: 'Neue Anfragen warten auf deine Antwort. Bitte innerhalb von 48 Stunden annehmen oder abgeben.', stand: anzahlText(neueAnfragen), knopf: 'Jetzt reagieren', neu: true }
    : { id: 'leads' as const, titel: 'Leads', text: 'Anfragen aus deiner Region und deine eigenen Kunden an einem Ort.', stand: 'Kein offener Lead', knopf: 'Zu den Leads', neu: false };
  const einstiege: { id: ScreenId; titel: string; text: string; stand: string; knopf: string; neu?: boolean }[] = [
    ...(leads.neu ? [leads] : []),
    { id: 'kompatibilitaet', titel: 'Kompatibilitäts-Check', text: 'Prüf vor dem Angebot, ob Wechselrichter, Speicher, Wärmepumpe und Auto deines Kunden zu eyond Home passen.', stand: 'Vor dem Angebot', knopf: 'Kompatibilität prüfen' },
    ...(leads.neu ? [] : [leads]),
    { id: 'inbetriebnahme', titel: 'Inbetriebnahme', text: 'Seriennummern, Montageort und Protokoll dokumentieren. Der Support sieht die Daten danach sofort.', stand: `${dokumentiert.length} dokumentiert`, knopf: 'Jetzt dokumentieren' },
    { id: 'prozesse', titel: SO_LAEUFTS.titel, text: 'Schritt für Schritt: wie du von neuen Leads und Support-Anfragen erfährst und was du dann tust.', stand: `${PROZESSE.length} Abläufe`, knopf: 'Abläufe ansehen' },
  ];
  const schritte: [string, string, boolean][] = [
    ['Erklärvideos', `${videos.gesehen} von ${videos.gesamt} gesehen`, videos.freigeschaltet],
        ['Inbetriebnahme', ibnFertig ? 'Dokumentiert' : 'Noch offen', ibnFertig],
  ];
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="uebersicht" titel={`Hallo ${BETRIEB.vorname}, das steht an`}>
        Dein Partnerbereich für {BETRIEB.name}: alles für Angebot, Installation und Kundentermin an einem Ort.
      </Seitenkopf>
      <ul className="pa-raster pa-raster--4 pa-einstiege">
        {einstiege.map((e) => (
          <li key={e.id} className={`pa-card${e.neu ? ' na-karte' : ''}`}>
            {e.neu ? (
              <Badge ton="info" className="na-karte__stand"><NavIcon name="glocke" size={16} />{e.stand}</Badge>
            ) : <span className="pa-pill">{e.stand}</span>}
            <h3>{e.titel}</h3>
            <p className="pa-klein">{e.text}</p>
            <button type="button" className="btn pa-btn pa-btn--voll" onClick={() => zeige(e.id)}>{e.knopf}</button>
          </li>
        ))}
      </ul>
      <div className="pa-raster pa-raster--2">
        <div className="pa-card">
          <div className="pa-zeile"><div><h3>Stand Erstprojekt</h3><span className="pa-klein">{ERSTPROJEKT.kunde} · {ERSTPROJEKT.herkunft}</span></div><span className="pa-pill pa-pill--gelb">Erstprojekt</span></div>
          <ul className="pa-stand">
            {schritte.map(([titel, stand, fertig]) => (
              <li key={titel} className={fertig ? 'is-fertig' : undefined}><span aria-hidden="true">{fertig ? '✓' : '○'}</span><b>{titel}</b><span>{stand}</span></li>
            ))}
          </ul>
          <p className="pa-klein">Optional: Kennenlern-Call mit Coach · {termin ? `${termin} Uhr` : 'Auf Wunsch, kein Termin gewählt'}</p>
          <button type="button" className="btn pa-btn pa-btn--hell" onClick={() => zeige('projekt')}>Zum Erstprojekt</button>
        </div>
        {children}
      </div>
    </section>
  );
}
