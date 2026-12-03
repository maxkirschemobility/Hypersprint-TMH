/**
 * Eigene Seite des Home-Check-Rechners (Konfigurator) neben der Endkunden-Landingpage.
 * Statischer Export mit trailingSlash: Pfade enden immer auf „/“, Query-Parameter (Segment, Vorbelegung,
 * Kunden-Link) werden unverändert weitergereicht und auf der Seite per `vorbelegungAusUrl` gelesen.
 */
export const LANDINGPAGE_PFAD = '/eyond-home/';
export const HOME_CHECK_PFAD = '/eyond-home/home-check/';
/** Früherer Anker des eingebetteten Konfigurators auf der Landingpage. */
export const ALTER_ANKER = '#konfigurator';

const mitQuery = (pfad: string, search: string) => {
  const q = search.replace(/^\?/, '');
  return q ? `${pfad}?${q}` : pfad;
};

/** Link auf den Home-Check, mit dem Query-String der aktuellen Seite (z. B. „?segment=hot&sm=mit“). */
export const homeCheckLink = (search = ''): string => mitQuery(HOME_CHECK_PFAD, search);

/** Link zurück zur Landingpage, mit Query-String (Segment-Hero bleibt erhalten). */
export const landingpageLink = (search = ''): string => mitQuery(LANDINGPAGE_PFAD, search);

/** Alte Links /eyond-home/#konfigurator: Ziel auf der neuen Seite inkl. Query; sonst null. */
export function umleitungAufHomeCheck(hash: string, search: string): string | null {
  return hash === ALTER_ANKER ? homeCheckLink(search) : null;
}
