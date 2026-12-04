/** Kleine Linien-Icons aus dem Offering Studio. */
const LINIE = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function IconGluehbirne() {
  return (
    <svg viewBox="0 0 32 32" stroke="#fff" strokeWidth={2} {...LINIE} aria-hidden="true">
      <path d="M11 29H21" /><path d="M16 25V18" /><path d="M12 14L16 18L20 14" />
      <path d="M9.84 20.88A10 10 0 1 1 22.18 20.86 3 3 0 0 0 21 23.25V24a1 1 0 0 1-1 1H12a1 1 0 0 1-1-1v-.75a3 3 0 0 0-1.16-2.37Z" />
    </svg>
  );
}

export function IconKurve() {
  return (
    <svg viewBox="0 0 32 32" stroke="#fff" strokeWidth={2} {...LINIE} aria-hidden="true">
      <path d="M28 26H4V6" /><path d="M26 8L16 18L12 14L4 22" /><path d="M26 13V8H21" />
    </svg>
  );
}

/** Münze mit Euro-Zeichen: monatlicher Bonus. */
export function IconBonus() {
  return (
    <svg viewBox="0 0 32 32" stroke="#fff" strokeWidth={2} {...LINIE} aria-hidden="true">
      <circle cx="16" cy="16" r="12" /><path d="M20.5 11.5a6 6 0 1 0 0 9" /><path d="M9.5 14.5H17" /><path d="M9.5 17.5H17" />
    </svg>
  );
}

export function IconOrt({ farbe = '#fff', groesse }: { farbe?: string; groesse?: number }) {
  return groesse ? (
    <svg width={groesse} height={groesse} viewBox="0 0 24 24" stroke={farbe} strokeWidth={2} {...LINIE} aria-hidden="true">
      <path d="M12 21s-7-5.9-7-11.5a7 7 0 0 1 14 0C19 15.1 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 32 32" stroke={farbe} strokeWidth={2} {...LINIE} aria-hidden="true">
      <path d="M16 29s-9-7.6-9-15a9 9 0 0 1 18 0c0 7.4-9 15-9 15Z" /><circle cx="16" cy="14" r="3.5" />
    </svg>
  );
}

export function PfeilRechts({ groesse = 18 }: { groesse?: number }) {
  return (
    <svg width={groesse} height={groesse} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} {...LINIE} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PfeilLinks({ groesse = 20 }: { groesse?: number }) {
  return (
    <svg width={groesse} height={groesse} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...LINIE} aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function Chevron({ richtung }: { richtung: 'links' | 'rechts' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} {...LINIE} aria-hidden="true">
      <path d={richtung === 'links' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  );
}

export function IconSchliessen() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} {...LINIE} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function LogoMercedes() {
  return (
    <svg role="img" aria-label="Mercedes-Benz" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12S0 18.623 0 12 5.377 0 12 0zM3.245 17.539A10.357 10.357 0 0012 22.36c3.681 0 6.917-1.924 8.755-4.821L12 14.203zm10.663-6.641l7.267 5.915A10.306 10.306 0 0022.36 12c0-5.577-4.417-10.131-9.94-10.352zm-2.328-9.25C6.057 1.869 1.64 6.423 1.64 12c0 1.737.428 3.374 1.185 4.813l7.267-5.915z" />
    </svg>
  );
}

export function LogoRenault() {
  return (
    <svg role="img" aria-label="Renault" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.463 11.99l-4.097-7.692-.924 1.707 3.213 5.985-5.483 10.283L4.69 11.99 11.096 0H9.27L2.882 11.99 9.269 24h1.807zm3.655 0L14.711 0h-1.807L6.517 11.99l4.117 7.712.904-1.707-3.193-6.005 5.463-10.263L19.29 11.99 12.904 24h1.807Z" />
    </svg>
  );
}

export function LogoVolkswagen() {
  return (
    <svg role="img" aria-label="Volkswagen" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.36 0 0 5.36 0 12S5.36 24 12 24 24 18.64 24 12 18.64 0 12 0M12 1.41C13.2 1.41 14.36 1.63 15.43 2L12.13 9.13C12.09 9.17 12.09 9.26 12 9.26S11.91 9.17 11.87 9.13L8.57 2C9.64 1.63 10.8 1.42 12 1.42M6.9 2.74L10.72 10.97C10.8 11.14 10.89 11.19 11 11.19H13C13.12 11.19 13.2 11.14 13.29 10.97L17.06 2.74C18.64 3.64 20 4.93 20.96 6.47L15.6 16.84C15.56 16.93 15.5 16.97 15.47 16.97C15.39 16.97 15.39 16.89 15.34 16.84L13.29 12.3C13.2 12.13 13.12 12.09 13 12.09H11C10.89 12.09 10.8 12.13 10.71 12.3L8.66 16.84C8.61 16.89 8.62 16.97 8.53 16.97C8.44 16.97 8.44 16.89 8.4 16.84L3 6.47C3.94 4.93 5.32 3.64 6.9 2.74M2.06 8.53L8.23 20.53C8.31 20.7 8.4 20.83 8.62 20.83C8.83 20.83 8.91 20.7 9 20.53L11.87 14.14C11.91 14.06 11.96 14 12 14C12.09 14 12.09 14.1 12.13 14.14L15.04 20.53C15.13 20.7 15.21 20.83 15.43 20.83C15.64 20.83 15.73 20.7 15.81 20.53L22 8.53C22.37 9.6 22.59 10.76 22.59 12C22.54 17.79 17.79 22.59 12 22.59C6.21 22.59 1.46 17.79 1.46 12C1.46 10.8 1.67 9.65 2.06 8.53Z" />
    </svg>
  );
}
