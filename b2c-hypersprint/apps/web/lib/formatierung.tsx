import type { ReactNode } from 'react';

/** Zerlegt Text an **…**: ungerade Teile sind fett. Unpaarige ** werden entfernt. React escaped den Rest. */
export function fettTeile(text: string): { text: string; fett: boolean }[] {
  const teile = text.split('**');
  const gerade = teile.length % 2 === 1;
  return teile
    .map((t, i) => ({ text: t, fett: gerade && i % 2 === 1 }))
    .filter((t) => t.text !== '');
}

/** Stellt KI-Text mit einfachem Markdown-Fettdruck dar, ohne HTML zu interpretieren. */
export function Formatiert({ text }: { text: string }): ReactNode {
  return fettTeile(text).map((t, i) => (t.fett ? <strong key={i}>{t.text}</strong> : <span key={i}>{t.text}</span>));
}

/** Zeilen ohne Aufzählungszeichen (-, *, •, 1.) und ohne Überschriften-Rauten; leere Zeilen entfallen. */
export function zeilenOhneAufzaehlung(text: string): string[] {
  return text
    .split('\n')
    .map((z) => z.trim().replace(/^#{1,6}\s+/, '').replace(/^([-*•]|\d+[.)])\s+/, '').trim())
    .filter(Boolean);
}
