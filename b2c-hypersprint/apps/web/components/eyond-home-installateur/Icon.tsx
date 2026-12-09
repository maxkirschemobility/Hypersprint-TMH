import type { IconName } from '../../content/eyond-home-installateur';

const PFADE: Record<IconName | 'pfeil' | 'haken', string[]> = {
  bindung: ['M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z'],
  video: ['M3 6h12v12H3Z', 'M15 10l6-3v10l-6-3'],
  coach: ['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M2 21v-1a7 7 0 0 1 14 0v1', 'M17 11l2 2 4-4'],
  leads: ['M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z', 'M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  marge: ['M4 19V9', 'M10 19V5', 'M16 19v-7', 'M22 19H2'],
  check: ['M9 12l2 2 4-4', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z'],
  rechner: ['M5 3h14v18H5Z', 'M8 7h8', 'M8 12h2M14 12h2M8 16h2M14 16h2'],
  zeitraffer: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7v5l3 2'],
  liste: ['M9 6h12M9 12h12M9 18h12', 'M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2'],
  erklaerung: ['M4 5h16v11H9l-5 4Z', 'M8 9h8M8 12h5'],
  dokument: ['M6 3h8l4 4v14H6Z', 'M14 3v4h4', 'M9 13h6M9 17h6'],
  pfeil: ['M5 12h14M13 6l6 6-6 6'],
  haken: ['M5 12l5 5L20 7'],
};

/** Strich-Icons im Stil des Offering Studio (24er-Raster, currentColor). */
export default function Icon({ name, size }: { name: keyof typeof PFADE; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'pfeil' || name === 'haken' ? 2.4 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PFADE[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
