import type { ReactNode } from 'react';
import './ui.css';

export type BadgeTon = 'erfolg' | 'neutral' | 'fehler' | 'info' | 'hinweis';

/** Kleine Status-Pille, z. B. „Kompatibel“, „Premium“, „Gemeinsam mit Coach“. */
export default function Badge({ ton = 'neutral', children, className = '' }: { ton?: BadgeTon; children: ReactNode; className?: string }) {
  return <span className={`ui-badge ui-badge--${ton} ${className}`.trim()}>{children}</span>;
}
