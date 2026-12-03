/**
 * Support-Agent „Anfrage bearbeiten“ (API: POST /api/support/vorschlag).
 * Der Agent liest eine Kundenanfrage und schlägt vor, was der Support tun und antworten kann – nur aus freigegebenem Wissen.
 * Nichts wird automatisch gesendet: ein Mensch prüft den Vorschlag.
 */

export const KANAELE = ['mail', 'chat', 'telefon'] as const;
export type AnfrageKanal = (typeof KANAELE)[number];
export const KANAL_LABEL: Record<AnfrageKanal, string> = { mail: 'Mail', chat: 'Chat', telefon: 'Telefon' };

export type Kategorie = 'produkt' | 'installation' | 'tarif' | 'technik' | 'bestellung' | 'beschwerde' | 'sonstiges';
export type Dringlichkeit = 'niedrig' | 'normal' | 'hoch';
export type Sicherheit = 'hoch' | 'mittel' | 'niedrig';
export type Thema = 'energie_tarif' | 'hems' | 'bidi' | 'allgemein';
export type Absender = 'endkunde' | 'installateur' | 'unbekannt';
export type WeiterleitungZiel = 'first_level' | 'tmh_tech' | 'solarmanager' | 'tarif';
export type FehlendeAngabe = 'seriennummer' | 'standort' | 'fehlercode' | 'kontakt';

export interface Vorschlag {
  zusammenfassung: string;
  kategorie: Kategorie;
  dringlichkeit: Dringlichkeit;
  quellen: { id: string; thema: string }[];
  handlungsschritte: string[];
  antwort: string;
  wissensluecke: string | null;
  sicherheit: Sicherheit;
  quelle: 'ki' | 'regeln';
  /** Neue Felder (Vertrag v2). Optional, damit eine ältere API nichts kaputt macht. */
  thema?: Thema;
  absender?: Absender;
  stoerung?: boolean;
  weiterleitung?: { an: WeiterleitungZiel; grund: string };
  fehlende_angaben?: FehlendeAngabe[];
}

/** Gesammelte Wissenslücke (GET /api/support/luecken). */
export interface Luecke {
  id: string;
  frage: string;
  anzahl: number;
  thema: string;
  absender: string;
  zuerst: string;
  zuletzt: string;
}

export type LueckenErgebnis = { art: 'ok'; luecken: Luecke[] } | { art: 'fehler' };

/** Event im selben Tab: ein neuer Vorschlag ist da, die offenen Themen können sich neu laden. */
export const VORSCHLAG_EVENT = 'supportagent:vorschlag';

export type VorschlagErgebnis = { art: 'ok'; vorschlag: Vorschlag } | { art: 'fehler'; meldung: string };

/** Grenze wie in apps/api. */
export const ANFRAGE_MAX = 3000;

export const KATEGORIE_LABEL: Record<Kategorie, string> = {
  produkt: 'Produkt', installation: 'Installation', tarif: 'Tarif', technik: 'Technik',
  bestellung: 'Bestellung', beschwerde: 'Beschwerde', sonstiges: 'Sonstiges',
};
export const DRINGLICHKEIT_LABEL: Record<Dringlichkeit, string> = { niedrig: 'Dringlichkeit niedrig', normal: 'Dringlichkeit normal', hoch: 'Dringlichkeit hoch' };
export const SICHERHEIT_LABEL: Record<Sicherheit, string> = { hoch: 'Sicherheit hoch', mittel: 'Sicherheit mittel', niedrig: 'Sicherheit niedrig' };

export const THEMA_LABEL: Record<Thema, string> = {
  energie_tarif: 'Energie & Tarif', hems: 'Energy Manager (HEMS)', bidi: 'Bidi-Wallbox', allgemein: 'Allgemein',
};
export const ABSENDER_LABEL: Record<Absender, string> = { endkunde: 'Endkund:in', installateur: 'Installateur', unbekannt: 'Absender unbekannt' };
export const WEITERLEITUNG_LABEL: Record<WeiterleitungZiel, string> = {
  first_level: '1st Level Support', tmh_tech: 'TMH Tech Support (BiDi)', solarmanager: 'Solarmanager Support (HEMS)', tarif: 'Tarif-Team (GETEC/DAM)',
};
export const ANGABE_LABEL: Record<FehlendeAngabe, string> = {
  seriennummer: 'Seriennummer', standort: 'Standort/PLZ', fehlercode: 'Fehlercode', kontakt: 'Kontakt',
};

/** Label aus einer Tabelle; unbekannte Werte (neuere API) bleiben lesbar statt leer. */
export function label<K extends string>(tabelle: Record<K, string>, wert: string | undefined): string | null {
  if (!wert) return null;
  return (tabelle as Record<string, string>)[wert] ?? wert;
}

export interface BeispielAnfrage { titel: string; kanal: AnfrageKanal; text: string }

export const BEISPIEL_ANFRAGEN: readonly BeispielAnfrage[] = [
  {
    titel: 'Smart Meter',
    kanal: 'mail',
    text: 'Hallo, mein Installateur sagt, ich brauche einen Smart Meter. Muss ich mich beim Netzbetreiber anmelden? '
      + 'Oder macht das jemand für mich? Ich will nicht, dass sich die Installation der Wallbox deswegen verzögert.\n\nViele Grüße\nJana Krüger',
  },
  {
    titel: 'Ärger um den Akku',
    kanal: 'chat',
    text: 'Ich habe jetzt zum dritten Mal gelesen, dass bidirektionales Laden den Autoakku kaputtmacht. '
      + 'Mein Händler sagt, dann ist die Garantie weg. Ihr habt mir das Paket verkauft – also: Geht mein Akku kaputt oder nicht, '
      + 'und wer zahlt, wenn doch? Ich will eine klare Antwort und kein Marketing-Blabla.',
  },
  {
    titel: 'Rechnung und Umsatzsteuer',
    kanal: 'mail',
    text: 'Guten Tag, auf meiner Rechnung für die Wallbox steht 19 % Umsatzsteuer. Ich habe gehört, für Photovoltaik gilt 0 %. '
      + 'Gilt das nicht auch für die Wallbox, wenn sie mit der PV-Anlage zusammen installiert wird? Kann ich die Rechnung korrigieren lassen?',
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';
const FEHLER_ALLGEMEIN = 'Der Support-Agent ist gerade nicht erreichbar. Bitte versuch es gleich noch einmal.';

/** Holt einen Vorschlag vom Support-Agenten. Fehler kommen als freundliche Meldung zurück, nie als Exception. */
export async function vorschlagHolen(anfrage: string, kanal: AnfrageKanal): Promise<VorschlagErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/support/vorschlag`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ anfrage, kanal }),
    });
    if (res.status === 422) return { art: 'fehler', meldung: await meldung422(res) };
    if (!res.ok) return { art: 'fehler', meldung: FEHLER_ALLGEMEIN };
    return { art: 'ok', vorschlag: (await res.json()) as Vorschlag };
  } catch {
    return { art: 'fehler', meldung: FEHLER_ALLGEMEIN };
  }
}

/** Lädt die gesammelten Wissenslücken. Fehler kommen als {art:'fehler'} zurück, nie als Exception. */
export async function lueckenLaden(): Promise<LueckenErgebnis> {
  try {
    const res = await fetch(`${API_BASE}/api/support/luecken`, { cache: 'no-store' });
    if (!res.ok) return { art: 'fehler' };
    const { luecken } = (await res.json()) as { luecken?: unknown };
    return Array.isArray(luecken) ? { art: 'ok', luecken: luecken as Luecke[] } : { art: 'fehler' };
  } catch {
    return { art: 'fehler' };
  }
}

/** Datum für „zuletzt am …“, z. B. „3.12.2026“. */
export function datumKurz(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'numeric', year: 'numeric' });
}

async function meldung422(res: Response): Promise<string> {
  try {
    const { detail } = (await res.json()) as { detail?: unknown };
    if (typeof detail === 'string' && detail.trim()) return detail;
    // FastAPI/Pydantic: detail ist eine Liste von Fehlern mit msg „Value error, …“
    const msg = Array.isArray(detail) ? (detail[0] as { msg?: unknown } | undefined)?.msg : undefined;
    // Nur unsere eigenen deutschen Meldungen übernehmen, keine englischen Pydantic-Standardtexte.
    if (typeof msg === 'string' && /^Value error,\s*\S/.test(msg)) return msg.replace(/^Value error,\s*/, '');
  } catch { /* unlesbare Antwort: Standardtext */ }
  return 'Bitte prüf die Anfrage: Sie darf nicht leer sein und höchstens 3000 Zeichen haben.';
}

/** Antwortentwurf als Kopiertext: ohne überflüssige Leerzeilen am Rand, Zeilenumbrüche wie im Entwurf. */
export function alsKopiertext(vorschlag: Pick<Vorschlag, 'antwort'>): string {
  return vorschlag.antwort.replace(/\r\n/g, '\n').trim();
}

/** Zeichenzähler für das Anfragefeld (getrimmt). */
export function anfrageZaehler(text: string): { text: string; zuLang: boolean } {
  const n = text.trim().length;
  return { text: `${n}/${ANFRAGE_MAX}`, zuLang: n > ANFRAGE_MAX };
}

/** Link auf die Journey eines Wissenseintrags. */
export function quellenLink(id: string): string {
  return `/service/journey/?id=${encodeURIComponent(id)}`;
}
