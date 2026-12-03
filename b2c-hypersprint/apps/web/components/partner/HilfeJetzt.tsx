import { ERSTPROJEKT } from '../../content/partner/onboarding';

/** Karte „Hilfe jetzt“ im Portal (Übersicht und „Hilfe“): Coach direkt erreichen. Im Prototyp sind nur die Telefonnummer und der Text echt gesetzt. */
export function HilfeJetzt({ melde }: { melde: (text: string) => void }) {
  const nichtAktiv = () => melde('Im Prototyp nicht aktiv');
  return (
    <section className="pa-hilfe" aria-label="Hilfe jetzt">
      <div className="pa-coach">
        <span className="pa-avatar" aria-hidden="true">{ERSTPROJEKT.coach.kuerzel}</span>
        <div><b>Hilfe jetzt</b><span className="pa-klein">{ERSTPROJEKT.coach.name} · {ERSTPROJEKT.coach.rolle}</span></div>
      </div>
      <div className="pa-aktionen">
        <a className="btn pa-btn pa-btn--hell pa-hilfe__btn" href="tel:+49800000000">Anrufen</a>
        <button type="button" className="btn pa-btn pa-btn--hell pa-hilfe__btn" onClick={nichtAktiv}>Sprachnachricht</button>
        <button type="button" className="btn pa-btn pa-btn--hell pa-hilfe__btn" onClick={nichtAktiv}>Chat</button>
      </div>
      <span className="pa-klein">0800 000 000 (Beispiel) · Mo–Fr 7–18 Uhr. Bei deinem ersten Projekt ist dein Coach direkt erreichbar.{' '}
        <a className="pa-link" href="/support/?rolle=installateur">Support kontaktieren</a>
      </span>
    </section>
  );
}
