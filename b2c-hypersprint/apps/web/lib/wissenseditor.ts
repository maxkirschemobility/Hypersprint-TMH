/**
 * Reine Logik für den Wissensbasis-Editor auf /service/: Formular ↔ Eintrag, Zeichenzähler, Kanäle, Texte und Orte.
 * API-Zugriffe laufen ausschließlich über lib/wissensbasis.ts.
 */
import { CHAT_AKTIV } from './chatKontext';
import { KANAELE, type Kanal, type WissensStatus, type Wissenseintrag } from './wissensbasis';

export type Formular = Pick<Wissenseintrag, 'thema' | 'frage' | 'antwort_kunde' | 'hinweis_installateur' | 'kanaele' | 'status' | 'geaendert_von'>;

/** Formular aus einem Eintrag; „Dein Name“ kommt aus dem Gerät, nicht vom letzten Bearbeiter. */
export function ausEintrag(e: Wissenseintrag, name: string): Formular {
  const { thema, frage, antwort_kunde, hinweis_installateur, kanaele, status } = e;
  return { thema, frage, antwort_kunde, hinweis_installateur, kanaele: [...kanaele], status, geaendert_von: name };
}

/** Eintrag zum Speichern: Formularwerte getrimmt, id und version vom Ausgangseintrag (für die Versionsprüfung). */
export function alsEintrag(basis: Wissenseintrag, f: Formular): Wissenseintrag {
  return {
    ...basis,
    thema: f.thema.trim(),
    frage: f.frage.trim(),
    antwort_kunde: f.antwort_kunde.trim(),
    hinweis_installateur: f.hinweis_installateur.trim(),
    kanaele: [...f.kanaele],
    status: f.status,
    geaendert_von: f.geaendert_von.trim(),
  };
}

/** Zeichenzähler „n/max“, zuLang ab max+1 (wie pruefe, nach trim). */
export function zaehler(text: string, max: number): { text: string; zuLang: boolean } {
  const n = text.trim().length;
  return { text: `${n}/${max}`, zuLang: n > max };
}

/** Schaltet einen Kanal um; Ergebnis in der Reihenfolge von KANAELE. */
export function kanalUmschalten(kanaele: readonly Kanal[], k: Kanal): Kanal[] {
  return KANAELE.filter((x) => (x === k ? !kanaele.includes(x) : kanaele.includes(x)));
}

/** Ersetzt den Eintrag mit gleicher id, Reihenfolge bleibt. */
export function ersetze(eintraege: readonly Wissenseintrag[], e: Wissenseintrag): Wissenseintrag[] {
  return eintraege.map((x) => (x.id === e.id ? e : x));
}

export function gespeichertText(status: WissensStatus): string {
  return status === 'freigegeben'
    ? 'Gespeichert. Ab jetzt sehen es Kund:innen und Installateure.'
    : 'Gespeichert als Entwurf, noch nicht sichtbar für Kund:innen und Installateure.';
}

export function konfliktText(aktuell: Wissenseintrag): string {
  return `Inzwischen hat ${aktuell.geaendert_von} gespeichert. Übernimm den aktuellen Stand und trage deine Änderung danach erneut ein.`;
}

/** „zuletzt geändert von X am 3. Dezember 2026, 09:00 Uhr“ (deutsche Zeit). */
export function geaendertText(e: Pick<Wissenseintrag, 'geaendert_von' | 'geaendert_am'>): string {
  const d = new Date(e.geaendert_am);
  if (Number.isNaN(d.getTime())) return `zuletzt geändert von ${e.geaendert_von}`;
  const am = d.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return `zuletzt geändert von ${e.geaendert_von} am ${am} Uhr`;
}

/** Wo ein Kanal sichtbar wird: Link oder (Briefing) nur Hinweis. */
export const KANAL_ORT: Record<Kanal, { text: string; href?: string }> = {
  faq: { text: 'FAQ auf der Landingpage', href: '/eyond-home/#fragen' },
  assistent: CHAT_AKTIV
    ? { text: '„Frag den Energy Manager“ unten rechts auf der Landingpage', href: '/eyond-home/' }
    : { text: '„Frag den Energy Manager“ (KI-Chat, im Nutzertest ausgeblendet)' },
  einwand: { text: 'Einwände im Installateur-Portal', href: '/partner/#einwaende' },
  briefing: { text: 'im Briefing an den Installateur nach der Anfrage im Konfigurator (Ausblick)' },
};


export const NAME_KEY = 'wissen-name';
