import type { ReactNode } from 'react';
import './ui.css';

/** Kurze Meldung am Bildschirmrand, optional mit Aktion (z. B. „Neu laden“). Sichtbar, solange sie gerendert wird. */
export default function Toast({ children, ort = 'unten', rolle = 'status', aktion, className = '' }: {
  children: ReactNode; ort?: 'oben' | 'unten'; rolle?: 'status' | 'alert'; aktion?: ReactNode; className?: string;
}) {
  return (
    <div className={`ui-toast ui-toast--${ort}${aktion ? ' ui-toast--aktion' : ''} ${className}`.trim()} role={rolle}>
      <span>{children}</span>
      {aktion}
    </div>
  );
}
