/**
 * Kunden-Link aus dem Kundentermin: Der Installateur gibt die im Zeitraffer eingestellten Werte als Link (und QR-Code)
 * mit. Der Kunde öffnet ihn auf dem Handy und sieht seinen Tag. Kein Backend: alles steckt in den Query-Parametern.
 *
 * Format: /zeitraffer/?fuer=kunde&saison=winter&auto=weg&ab=7&zu=17&ziel=80&min=30
 * Ungültige oder fehlende Werte fallen auf START zurück bzw. werden in die Grenzen der Regler geklemmt.
 */
import { homeCheckLink } from './homeCheck';
import { START, type Einstellungen, type Saison } from './zeitraffer';

/** Grenzen und Schrittweiten der Regler, gemeinsam für Regler und Link. */
export const GRENZEN = {
  abfahrt: { min: 4, max: 11, step: 1 },
  rueckkehr: { min: 12, max: 23, step: 1 },
  zielAkku: { min: 40, max: 100, step: 5 },
  minAkku: { min: 10, max: 80, step: 5 },
} as const;

type Grenze = { min: number; max: number; step: number };

const SAISONS: readonly Saison[] = ['winter', 'sommer'];

/** Quelle für die Bestellstrecke, damit sie „Empfohlen von deinem Installateur“ zeigen kann. */
export const QUELLE_INSTALLATEUR = 'installateur';

/** Zahl aus dem Link: auf die Schrittweite gerundet und in die Grenzen geklemmt, sonst der Standardwert. */
function zahl(roh: string | null, g: Grenze, standard: number): number {
  if (roh == null || roh.trim() === '') return standard;
  const n = Number(roh);
  if (!Number.isFinite(n)) return standard;
  const gerundet = Math.round(n / g.step) * g.step;
  return Math.min(g.max, Math.max(g.min, gerundet));
}

/** Query-String (ohne „?“) für die Kundenansicht mit den eingestellten Werten. */
export function zuParams(e: Einstellungen): string {
  const q = new URLSearchParams({
    fuer: 'kunde',
    saison: e.saison,
    auto: e.unterwegs ? 'weg' : 'da',
    ab: String(e.abfahrt),
    zu: String(e.rueckkehr),
    ziel: String(e.zielAkku),
    min: String(e.minAkku),
  });
  return q.toString();
}

/** Liest Ansicht und Werte aus dem Link. Robust gegen Tippfehler und manipulierte Links. */
export function ausParams(search: string): { kunde: boolean; einstellungen: Einstellungen } {
  const q = new URLSearchParams(search);
  const saison = q.get('saison');
  const auto = q.get('auto');
  const abfahrt = zahl(q.get('ab'), GRENZEN.abfahrt, START.abfahrt);
  const rueckkehr = zahl(q.get('zu'), { ...GRENZEN.rueckkehr, min: Math.max(GRENZEN.rueckkehr.min, abfahrt + 1) }, START.rueckkehr);
  return {
    kunde: q.get('fuer') === 'kunde',
    einstellungen: {
      saison: (SAISONS as readonly string[]).includes(saison ?? '') ? (saison as Saison) : START.saison,
      unterwegs: auto === 'da' ? false : auto === 'weg' ? true : START.unterwegs,
      abfahrt,
      rueckkehr,
      zielAkku: zahl(q.get('ziel'), GRENZEN.zielAkku, START.zielAkku),
      minAkku: zahl(q.get('min'), GRENZEN.minAkku, START.minAkku),
    },
  };
}

/** Vollständiger Link für den QR-Code. `origin` kommt aus window.location.origin (lokal localhost, sonst CloudFront). */
export function kundenLink(origin: string, e: Einstellungen): string {
  return `${origin.replace(/\/+$/, '')}/zeitraffer/?${zuParams(e)}`;
}

type Zeiten = Pick<Einstellungen, 'abfahrt' | 'rueckkehr' | 'zielAkku' | 'minAkku'>;

/**
 * Ziel des CTA in der Kundenansicht: Home-Check (Konfigurator, /eyond-home/home-check/), mit Hinweis auf die Empfehlung
 * durch den Installateur und den Zeiten aus dem Kunden-Link (gleiche Parameternamen wie in zuParams).
 */
export function anfrageLink(e?: Zeiten): string {
  const q = new URLSearchParams({ quelle: QUELLE_INSTALLATEUR });
  if (e) {
    q.set('ab', String(e.abfahrt));
    q.set('zu', String(e.rueckkehr));
    q.set('ziel', String(e.zielAkku));
    q.set('min', String(e.minAkku));
  }
  return homeCheckLink(q.toString());
}
