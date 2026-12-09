import type { NavIconName } from '../../lib/partner';

const PFADE: Record<NavIconName | 'menue' | 'schliessen' | 'pfeil' | 'glocke' | 'einklappen' | 'shop', string[]> = {
  uebersicht: ['M4 4h7v7H4Z', 'M13 4h7v4h-7Z', 'M13 10h7v10h-7Z', 'M4 13h7v7H4Z'],
  leads: ['M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z', 'M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  check: ['M9 12l2 2 4-4', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z'],
  termin: ['M4 6h16v14H4Z', 'M4 10h16', 'M8 3v5M16 3v5', 'M8 14h3'],
  inbetriebnahme: ['M6 3h8l4 4v14H6Z', 'M14 3v4h4', 'M9 14l2 2 4-4'],
  ablauf: ['M5 5h.01M5 12h.01M5 19h.01', 'M9 5h11M9 12h11M9 19h7', 'M5 7v3M5 14v3'],
  einwaende: ['M4 5h16v11H9l-5 4Z', 'M8 9h8M8 12h5'],
  hilfe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4', 'M12 17h.01'],
  profil: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M4 21v-1a8 8 0 0 1 16 0v1'],
  menue: ['M4 7h16M4 12h16M4 17h16'],
  schliessen: ['M6 6l12 12M18 6L6 18'],
  pfeil: ['M7 10l5 5 5-5'],
  einklappen: ['M4 4h16v16H4Z', 'M9 4v16', 'M15.5 10l-2 2 2 2'],
  shop: ['M4 5h2l2 10h10l2-7H7', 'M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z', 'M17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z'],
  glocke: ['M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z', 'M10 20a2 2 0 0 0 4 0'],
};

/** Strich-Icons der Portal-Navigation (24er-Raster, currentColor), im Stil von components/eyond-home-installateur/Icon.tsx. */
export default function NavIcon({ name, size = 20 }: { name: keyof typeof PFADE; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PFADE[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
