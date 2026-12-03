import type { ReactNode } from 'react';
import { brotkrumen, type ScreenId } from '../../lib/partner';
import './rahmen.css';

/** Einheitlicher Kopf jeder Portal-Ansicht: Brotkrumen (Gruppe › Bereich), H1 und ein Satz Beschreibung. */
export function Seitenkopf({ screen, titel, children }: { screen: ScreenId; titel: ReactNode; children?: ReactNode }) {
  const pfad = brotkrumen(screen);
  return (
    <header className="pa-seitenkopf">
      {pfad.length ? (
        <p className="pa-eyebrow pa-seitenkopf__pfad">
          {pfad.map((t, i) => <span key={t}>{i > 0 ? <span className="pa-seitenkopf__trenner" aria-hidden="true">›</span> : null}{t}</span>)}
        </p>
      ) : null}
      <h1>{titel}</h1>
      {children ? <p className="pa-lead pa-seitenkopf__text">{children}</p> : null}
    </header>
  );
}
