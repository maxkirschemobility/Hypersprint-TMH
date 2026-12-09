/**
 * Zusammenfassung des eigenständigen Kompatibilitäts-Checks (components/konfigurator/KompatibilitaetsCheck.tsx),
 * im Stil des Original-Mocks `i-kmock` der Installateur-Ansicht im Offering Studio – aber live aus den Eingaben.
 */
import {
  START_ZUSTAND, fahrzeugName, fahrzeugStatus, type Geraet, type GeraetFeld, type KonfigZustand,
} from '../konfigurator';

export type Zielgruppe = 'kunde' | 'installateur';
/** `ok`/`chk` sind die Klassen des Originals, `offen` ist neutral. */
export type ZeilenArt = 'ok' | 'chk' | 'offen';

export interface Fahrzeugwahl { marke: string | null; modell: string; markeAndere: string }

export interface CheckEingaben { geraete: Record<GeraetFeld, Geraet>; fahrzeug: Fahrzeugwahl }

export interface Zeile { geraet: string; wahl: string; status: string; art: ZeilenArt }

export const LEERE_FAHRZEUGWAHL: Fahrzeugwahl = { marke: null, modell: '', markeAndere: '' };

const GERAET_LABEL: Record<GeraetFeld, string> = { pv: 'Wechselrichter', speicher: 'Heimspeicher', wp: 'Wärmepumpe' };

export const TEXTE: Record<Zielgruppe, { pruefen: string; untertitel: string }> = {
  kunde: { pruefen: 'Prüft dein Installateur', untertitel: 'Live aus deinen Eingaben. Das genaue Modell bestätigt dein Installateur.' },
  installateur: { pruefen: 'Prüfst du vor Ort', untertitel: 'Live aus deinen Eingaben. Die konkrete Modellfreigabe bestätigst du.' },
};

const OFFEN = 'Noch offen';

/** Fahrzeug als Konfigurator-Zustand mit E-Auto, damit Name und Status aus derselben Logik kommen wie im Konfigurator. */
export const alsAutoZustand = (f: Fahrzeugwahl): KonfigZustand => ({ ...START_ZUSTAND, auto: 'ja', ...f });

function geraeteZeile(feld: GeraetFeld, g: Geraet, pruefen: string): Zeile {
  const geraet = GERAET_LABEL[feld];
  if (!g.name) return { geraet, wahl: '–', status: OFFEN, art: 'offen' };
  const wahl = [g.name, g.modell].filter(Boolean).join(' ');
  return g.klasse === 'kompatibel'
    ? { geraet, wahl, status: 'Kompatibel', art: 'ok' }
    : { geraet, wahl, status: pruefen, art: 'chk' };
}

function fahrzeugZeile(f: Fahrzeugwahl, pruefen: string): Zeile {
  const geraet = 'E-Auto';
  if (!f.marke) return { geraet, wahl: '–', status: OFFEN, art: 'offen' };
  const z = alsAutoZustand(f);
  const wahl = fahrzeugName(z);
  if (f.marke === 'mercedes' && !f.modell) return { geraet, wahl, status: 'Modell offen', art: 'offen' };
  switch (fahrzeugStatus(z)) {
    case 'ok': return { geraet, wahl, status: 'Freigegeben', art: 'ok' };
    case 'soon': return { geraet, wahl, status: 'Bald verfügbar', art: 'chk' };
    case 'no': return { geraet, wahl, status: 'Noch nicht unterstützt', art: 'chk' };
    default: return { geraet, wahl, status: pruefen, art: 'chk' };
  }
}

export function zusammenfassung(e: CheckEingaben, zielgruppe: Zielgruppe = 'kunde'): Zeile[] {
  const { pruefen } = TEXTE[zielgruppe];
  return [
    ...(['pv', 'speicher', 'wp'] as const).map((feld) => geraeteZeile(feld, e.geraete[feld], pruefen)),
    fahrzeugZeile(e.fahrzeug, pruefen),
  ];
}
