import type { ReactNode } from 'react';
import '../offering/offering.css';
import '../offering/offering-bruecke.css';
import { Fuss } from '../eyond-home/Abschluss';
import Kopf from '../offering/Kopf';
import OfferingSeite from '../offering/OfferingSeite';

/** Seitenrahmen der Werkzeug-Seiten: Offering-Kopf (schlicht), Inhalt, Offering-Fuß. */
export function Seite({ children }: { children: ReactNode }) {
  return <OfferingSeite schlicht>{children}</OfferingSeite>;
}

/** Seitenanfang mit Überschrift, Einleitung und optionaler Aktion (ersetzt den alten dunklen Hero). */
export function Seitenkopf({ titel, children }: { titel: string; children?: ReactNode }) {
  return (
    <section className="os-intro">
      <div className="wrap">
        <h1>{titel}</h1>
        {children}
      </div>
    </section>
  );
}

/** Abschnitt im Offering-Look; `grey` wechselt auf den grauen Hintergrund. */
export function Section({ id, grey, title, children }: { id?: string; grey?: boolean; title?: string; children: ReactNode }) {
  return (
    <section id={id} className={`section${grey ? ' section--grey' : ''}`}>
      <div className="wrap">
        {title ? <h2>{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

/** @deprecated Nur noch für Seiten, die Kopf und Fuß einzeln setzen. Neue Seiten nutzen `Seite`. */
export function Nav() {
  return <div className="of os os--teil"><Kopf start="/" startLabel="eyond Home – zum Test-Hub" /></div>;
}

/** @deprecated Siehe `Nav`. */
export function Footer() {
  return <div className="of os os--teil"><Fuss /></div>;
}
