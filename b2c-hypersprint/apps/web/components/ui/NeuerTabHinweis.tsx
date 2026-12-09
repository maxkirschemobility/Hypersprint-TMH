/** Attribute für Links, die einen neuen Tab öffnen (z. B. aus dem Installateur-Portal heraus, dessen Zustand nur im Tab lebt). */
export const NEUER_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Unsichtbarer Hinweis für Screenreader hinter einem Link mit `NEUER_TAB`. */
export function NeuerTabHinweis() {
  return <span className="sr-only"> (öffnet in neuem Tab)</span>;
}
