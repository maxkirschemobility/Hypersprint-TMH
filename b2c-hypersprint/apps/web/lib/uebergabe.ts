/**
 * Übergabe Handy → Desktop beim Typenschild-Foto: Der Desktop zeigt einen QR-Code mit einem zufälligen Code,
 * das Handy fotografiert und legt das Erkennungsergebnis unter dem Code ab, der Desktop holt es einmalig ab.
 * Übertragen wird nur das Ergebnis, nie das Bild. Code-Format gespiegelt aus apps/api/app/uebergabe.py.
 */
import type { Erkannt } from './typenschild';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export const CODE_MUSTER = /^[A-Za-z0-9_-]{16,64}$/;
export const SEITE = '/typenschild-foto/';
/** Der Desktop fragt alle 2 s nach und gibt nach 10 Minuten auf (die API hält Ergebnisse 15 Minuten). */
export const ABFRAGE_MS = 2000;
export const GUELTIG_MS = 10 * 60 * 1000;

export const codeGueltig = (code: string | null | undefined): code is string => typeof code === 'string' && CODE_MUSTER.test(code);

/** Zufälliger, nicht erratbarer Code (128 Bit, 22 Zeichen base64url). */
export function neuerCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * „Typenschild fotografieren“ führt am Computer (feiner Zeiger, z. B. Maus) zum QR-Code fürs Handy,
 * auf Handy und Tablet direkt zur Auswahl Kamera oder Galerie.
 */
export const amComputer = (): boolean =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;

export const uebergabeLink =(code: string, origin: string) => `${origin}${SEITE}?code=${encodeURIComponent(code)}`;

const url = (code: string) => `${API_BASE}/api/uebergabe/${encodeURIComponent(code)}`;

/** Handy: legt das Ergebnis für den Desktop ab. Wirft einen Error mit freundlicher deutscher Meldung. */
export async function ablegen(code: string, erkannt: Erkannt, fetcher: typeof fetch = fetch): Promise<void> {
  const { hersteller, modell, kategorie, sicherheit } = erkannt;
  let res: Response;
  try {
    res = await fetcher(url(code), {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hersteller, modell, kategorie, sicherheit }),
    });
  } catch {
    throw new Error('Keine Verbindung. Prüf dein Netz und versuch es noch einmal.');
  }
  if (!res.ok) throw new Error('Das Ergebnis konnte nicht an deinen Computer geschickt werden. Bitte versuch es noch einmal.');
}

/** Desktop: holt das Ergebnis ab (einmalig). null = noch nichts da; Netz- und Serverfehler zählen als „noch nichts“. */
export async function abholen(code: string, fetcher: typeof fetch = fetch): Promise<Erkannt | null> {
  try {
    const res = await fetcher(url(code), { cache: 'no-store' });
    if (!res.ok) return null;
    const body = (await res.json()) as { ergebnis?: Erkannt | null };
    return body.ergebnis ?? null;
  } catch {
    return null;
  }
}

/**
 * Fragt regelmäßig nach, bis ein Ergebnis da ist (onErgebnis) oder die Zeit um ist (onAbgelaufen).
 * Gibt die Funktion zum Abbrechen zurück; danach wird kein Callback mehr aufgerufen.
 */
export function beobachte(code: string, opt: {
  onErgebnis: (e: Erkannt) => void; onAbgelaufen: () => void;
  fetcher?: typeof fetch; intervallMs?: number; maxMs?: number;
}): () => void {
  const { intervallMs = ABFRAGE_MS, maxMs = GUELTIG_MS } = opt;
  const start = Date.now();
  let aktiv = true;
  let unterwegs = false;
  const stopp = () => { aktiv = false; clearInterval(id); };
  const id = setInterval(() => {
    if (Date.now() - start >= maxMs) { stopp(); opt.onAbgelaufen(); return; }
    if (unterwegs) return;
    unterwegs = true;
    void abholen(code, opt.fetcher).then((e) => {
      unterwegs = false;
      if (e && aktiv) { stopp(); opt.onErgebnis(e); }
    });
  }, intervallMs);
  return stopp;
}
