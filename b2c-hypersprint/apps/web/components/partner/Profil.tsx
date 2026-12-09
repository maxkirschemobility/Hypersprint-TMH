import { BETRIEB, GEWERKE_START } from '../../content/partner/onboarding';
import { TOUR } from '../../content/partner/tour';
import { HilfeJetzt } from './HilfeJetzt';
import { Seitenkopf } from './Seitenkopf';

/** Bereich „Profil“: die Angaben des Betriebs aus der Anmeldung. */
export function Profil({ abmelden }: { abmelden: () => void }) {
  const daten: [string, string][] = [
    ['Betrieb', BETRIEB.name], ['Ansprechpartner', BETRIEB.person], ['Standort', BETRIEB.ort],
    ['Einsatzgebiet', `${BETRIEB.radiusKm} km`], ['Installiert schon', GEWERKE_START.join(', ')],
  ];
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="profil" titel="Mein Profil">Die Angaben deines Betriebs aus der Anmeldung.</Seitenkopf>
      <div className="pa-card pa-schmal">
        <h3>Dein Profil</h3>
        <dl className="pa-daten">{daten.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className="pa-klein">Beispieldaten aus der Anmeldung. Im Prototyp lassen sie sich hier nicht ändern.</p>
        <div className="pa-aktionen">
          <button type="button" className="btn pa-btn pa-btn--hell" onClick={abmelden}>Abmelden</button>
        </div>
      </div>
    </section>
  );
}

/** Bereich „Hilfe“: der direkte Draht zu eyond (Coach auf Wunsch) und die Tour durchs Portal. */
export function Hilfe({ melde, tour }: { melde: (text: string) => void; tour?: () => void }) {
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="hilfe" titel="Hilfe">Hakt es? Hier erreichst du unser Team, auf Wunsch auch einen Technik-Coach, und startest die Tour durchs Portal noch einmal.</Seitenkopf>
      <div className="pa-raster pa-raster--2">
        <HilfeJetzt melde={melde} />
        {tour ? (
          <div className="pa-card">
            <h3>Portal kennenlernen</h3>
            <p className="pa-klein">Die kurze Tour zeigt dir noch einmal, wo du was findest.</p>
            <div className="pa-aktionen"><button type="button" className="btn pa-btn pa-btn--hell" onClick={tour}>{TOUR.erneut}</button></div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
