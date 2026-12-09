/** Erkennt, ob seit dem Laden der Seite eine neue Version deployt wurde (public/version.json, beim Build geschrieben). */

/** Version dieses Builds. Lokal im Dev-Server „dev“: dort gibt es keinen Hinweis. */
export const BUILD_VERSION = process.env.NEXT_PUBLIC_VERSION ?? 'dev';
export const PRUEF_INTERVALL_MS = 60_000;

export function istNeuer(geladen: string, ausgeliefert: unknown): boolean {
  if (geladen === 'dev') return false;
  const v = (ausgeliefert as { version?: unknown } | null)?.version;
  return typeof v === 'string' && v.length > 0 && v !== geladen;
}
