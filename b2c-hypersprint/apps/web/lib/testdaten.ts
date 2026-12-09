/**
 * Testdaten vor jedem Interview zurücksetzen (Moderation, Knopf auf dem Test-Hub).
 * API: POST /api/testdaten/zuruecksetzen leert Leads, vorgemerkte Angebote, Support-Anfragen und Typenschild-Übergaben
 * (alles In-Memory). Feedback, Wissensbasis und Wissenslücken bleiben. Im Browser wird alles gelöscht außer `BEHALTEN`.
 */
import { FEEDBACK_NAME_KEY } from './feedback';
import { LEISTE_SCHLUESSEL } from './partner';
import { leereAusser } from './speicher';
import { NAME_KEY as WISSEN_NAME_KEY } from './wissenseditor';

/** Bestätigungswort gegen versehentliche Aufrufe, gespiegelt in apps/api/app/main.py. */
export const BESTAETIGUNG = 'ZURUECKSETZEN';

/**
 * Was Testpersonen im Browser hinterlassen (zur Übersicht; gelöscht wird alles außer `BEHALTEN`, damit neue Schlüssel
 * nicht vergessen werden). Konfigurator/Home-Check, Angebot vormerken und die Tour speichern bewusst nichts im Browser.
 */
export const BROWSER_SCHLUESSEL: readonly { schluessel: string; wozu: string }[] = [
  { schluessel: LEISTE_SCHLUESSEL, wozu: 'Seitenleiste im Installateur-Portal eingeklappt' },
];

/** Daten der Moderation: bleiben beim Zurücksetzen erhalten. */
export const BEHALTEN: readonly string[] = [FEEDBACK_NAME_KEY, WISSEN_NAME_KEY];

/** Löscht den Browser-Speicher (local und session) außer den Moderationsdaten; liefert die Anzahl gelöschter Einträge. */
export function browserZuruecksetzen(): number {
  return leereAusser(BEHALTEN);
}

export interface Geloescht { leads: number; angebote: number; support_anfragen: number; uebergaben: number }
export type ZuruecksetzenErgebnis = { art: 'ok'; geloescht: Geloescht } | { art: 'fehler'; meldung: string };

export const FEHLER_API = 'API nicht erreichbar: Leads, Angebote und Support-Anfragen sind nicht gelöscht. Der Browser ist zurückgesetzt. Bitte gleich noch einmal versuchen.';
export const HINWEIS_NEU_LADEN = 'Portal und Home-Check in allen offenen Tabs neu laden.';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export async function testdatenZuruecksetzen(): Promise<ZuruecksetzenErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/testdaten/zuruecksetzen`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ bestaetigung: BESTAETIGUNG }),
    });
    if (!res.ok) return { art: 'fehler', meldung: FEHLER_API };
    const daten = (await res.json()) as { geloescht: Geloescht };
    return { art: 'ok', geloescht: daten.geloescht };
  } catch {
    return { art: 'fehler', meldung: FEHLER_API };
  }
}

const WOERTER: [keyof Geloescht, string, string][] = [
  ['leads', 'Lead', 'Leads'], ['angebote', 'Angebot', 'Angebote'],
  ['support_anfragen', 'Support-Anfrage', 'Support-Anfragen'], ['uebergaben', 'Typenschild-Übergabe', 'Typenschild-Übergaben'],
];

/** z. B. „3 Leads, 1 Angebot, 2 Support-Anfragen gelöscht, Browser zurückgesetzt.“ */
export function ergebnisText(g: Geloescht): string {
  const teile = WOERTER.filter(([k]) => g[k] > 0).map(([k, eins, viele]) => `${g[k]} ${g[k] === 1 ? eins : viele}`);
  return teile.length ? `${teile.join(', ')} gelöscht, Browser zurückgesetzt.` : 'Keine Testdaten in der API, Browser zurückgesetzt.';
}
