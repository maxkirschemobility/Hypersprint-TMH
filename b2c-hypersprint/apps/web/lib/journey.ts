/**
 * Customer Journey „Ein Eintrag, drei Rollen“: zeigt, wo ein Wissenseintrag überall ankommt.
 * Reine Logik (testbar); die Seite /service/journey/ rendert nur, was hier entsteht.
 */
import type { Kanal, Wissenseintrag } from './wissensbasis';

export type Rolle = 'Support' | 'Endkund:in' | 'Installateur';

export interface Station {
  id: 'pflegen' | 'faq' | 'assistent' | 'einwand' | 'briefing' | 'ticket';
  rolle: Rolle;
  titel: string;
  text: string;
  /** Kleiner Zusatz unter dem Text, z. B. „die KI nutzt nur freigegebenes Wissen“. */
  hinweis?: string;
  link?: { href: string; label: string };
  aktiv: boolean;
  /** Warum die Station ausgegraut ist (nur bei aktiv=false). */
  grund?: string;
}

export const GRUND_KANAL = 'Nicht freigeschaltet für diesen Kanal';
export const GRUND_ENTWURF = 'Entwurf – erst nach Freigabe sichtbar';

const LINK_FAQ = { href: '/eyond-home/#fragen', label: 'Zur Landingpage' };
const LINK_KONFIGURATOR = { href: '/eyond-home/#konfigurator', label: 'Zum Konfigurator' };

/** Datum und Uhrzeit in deutscher Schreibweise (Europe/Berlin), z. B. „03.12.2026, 09:00“. */
export function formatDatum(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/** „zuletzt geändert von … am …, Version …“ */
export function standZeile(e: Wissenseintrag): string {
  return `Zuletzt geändert von ${e.geaendert_von} am ${formatDatum(e.geaendert_am)}, Version ${e.version}`;
}

/** Eintrag zur id; sonst der erste freigegebene mit den meisten Kanälen (bei Gleichstand der vordere). */
export function waehleEintrag(eintraege: readonly Wissenseintrag[], id?: string | null): Wissenseintrag | undefined {
  const treffer = id ? eintraege.find((e) => e.id === id) : undefined;
  if (treffer) return treffer;
  const freigegeben = eintraege.filter((e) => e.status === 'freigegeben');
  const kandidaten = freigegeben.length ? freigegeben : eintraege;
  return kandidaten.reduce<Wissenseintrag | undefined>((best, e) => (!best || e.kanaele.length > best.kanaele.length ? e : best), undefined);
}

/** Stationen der Journey in fester Reihenfolge: Support pflegt → Kund:in → KI → Installateur (Termin, Briefing) → Support-Ticket. */
export function stationen(e: Wissenseintrag): Station[] {
  const entwurf = e.status === 'entwurf';
  const sichtbar = (kanal: Kanal): Pick<Station, 'aktiv' | 'grund'> => {
    if (entwurf) return { aktiv: false, grund: GRUND_ENTWURF };
    if (!e.kanaele.includes(kanal)) return { aktiv: false, grund: GRUND_KANAL };
    return { aktiv: true };
  };
  return [
    {
      id: 'pflegen', rolle: 'Support', titel: 'Support pflegt den Eintrag',
      text: `${e.thema}: ${entwurf ? 'Entwurf' : 'freigegeben'}, Version ${e.version}, zuletzt von ${e.geaendert_von}.`,
      link: { href: '/service/', label: 'Zum Editor' }, aktiv: true,
    },
    {
      id: 'faq', rolle: 'Endkund:in', titel: `Kund:in fragt: „${e.frage}“`,
      text: e.antwort_kunde, hinweis: 'FAQ auf der Landingpage',
      link: LINK_FAQ, ...sichtbar('faq'),
    },
    {
      id: 'assistent', rolle: 'Endkund:in', titel: 'Der Energy Manager (KI) antwortet',
      text: e.antwort_kunde, hinweis: '„Frag den Energy Manager“ unten rechts auf der Landingpage. Die KI nutzt nur freigegebenes Wissen.',
      link: LINK_KONFIGURATOR, ...sichtbar('assistent'),
    },
    {
      id: 'einwand', rolle: 'Installateur', titel: 'Installateur im Kundentermin',
      text: e.hinweis_installateur, hinweis: `Einwand-Karte: „${e.frage}“`,
      link: { href: '/partner/#einwaende', label: 'Zum Installateur-Portal' }, ...sichtbar('einwand'),
    },
    {
      id: 'briefing', rolle: 'Installateur', titel: 'Installateur nach der Anfrage',
      text: `${e.thema}: ${e.hinweis_installateur}`, hinweis: 'Ausblick: Briefing an den Installateur nach der Anfrage im Konfigurator',
      ...sichtbar('briefing'),
    },
    {
      id: 'ticket', rolle: 'Support', titel: 'Support beantwortet ein Ticket',
      text: e.antwort_kunde, hinweis: 'Antwortvorschlag aus der Wissensbasis. Odoo-Anbindung in der Vision.',
      aktiv: true,
    },
  ];
}
