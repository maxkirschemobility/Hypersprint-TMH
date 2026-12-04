/** Zentrale Linklisten für Kopf und Fuß aller Offering-Seiten (components/rahmen/). */
import { KOPF, PARTNER_WERDEN_HREF, PORTAL_HREF } from '../../content/eyond-home-installateur';
import { HOME_CHECK_PFAD } from '../../lib/homeCheck';

export type KopfLink = readonly [href: string, text: string];
export interface KopfCta { href: string; text: string }

/**
 * Endkunden-Landingpage /eyond-home/: nur Anker auf Abschnitte derselben Seite, in Seitenreihenfolge
 * (Feedback 20261204T110148-bc8edc); CTA ist `HomeCheckLink`.
 */
export const EYOND_HOME_LINKS: KopfLink[] = [
  ['#system', 'eyond Home'],
  ['#so-funktionierts', "So funktioniert's"],
  ['#app-overview', 'App'],
  ['#installateure', 'Installateure'],
  ['#stimmen', 'Erfahrungen'],
  ['#fragen', 'Fragen'],
];

/** Unterseiten im Offering-Rahmen (`OfferingSeite`): zurück auf die Landingpage. */
export const MARKETING_LINKS: KopfLink[] = [
  ['/eyond-home/#system', 'eyond Home'],
  ['/eyond-home/#so-funktionierts', "So funktioniert's"],
  ['/kompatibilitaet/', 'Kompatibilität'],
  ['/eyond-home/installateur/', 'Installateure'],
];
export const MARKETING_CTA: KopfCta = { href: HOME_CHECK_PFAD, text: 'Jetzt berechnen' };

/** /kompatibilitaet/: wie die Unterseiten, statt „Kompatibilität“ der Sprung zur Geräteliste. */
export const KOMPATIBILITAET_LINKS: KopfLink[] = [
  ['/eyond-home/#system', 'eyond Home'],
  ['/eyond-home/#so-funktionierts', "So funktioniert's"],
  ['#alle-geraete', 'Alle Geräte'],
  ['/eyond-home/installateur/', 'Installateure'],
];

/** Werkzeug-Seiten (Test-Hub, Feedback, Changelog, Service). */
export const WERKZEUG_LINKS: KopfLink[] = [['/', 'Test-Hub'], ['/feedback/', 'Feedback'], ['/changelog/', 'Was ist neu']];
export const WERKZEUG_LOGO = { href: '/', label: 'eyond Home – zum Test-Hub' };

/** Installateur-Landingpage /eyond-home/installateur/: Anker, Portal-Link und „Partner werden“ (Texte in content/). */
export const INSTALLATEUR_LINKS: KopfLink[] = [...KOPF.nav, [PORTAL_HREF, KOPF.portal]];
export const INSTALLATEUR_CTA: KopfCta = { href: PARTNER_WERDEN_HREF, text: KOPF.cta };
export const INSTALLATEUR_LOGO = { href: '#top', label: KOPF.logoLabel };

/** Installateur-Portal /partner/: Links öffnen im neuen Tab, das Logo führt zur Portal-Übersicht. */
export const PORTAL_LINKS: KopfLink[] = [['/eyond-home/installateur/', 'Für Installateure'], ['/support/?rolle=installateur', 'Support']];
/** Ohne Anmeldung landet man über das Logo erst bei der Anmeldung. */
export const PORTAL_LOGO = { href: '/partner/#uebersicht', label: 'eyond by The Mobility House Energy – zur Portal-Übersicht' };

/** Fuß: Rechtliches und Service (öffnen im neuen Tab). */
export const RECHTLICHES: readonly KopfLink[] = [
  ['https://eyond.mobilityhouse.com/de_de/impressum', 'Impressum'],
  ['https://eyond.mobilityhouse.com/de_de/datenschutz', 'Datenschutz'],
  ['https://eyond.mobilityhouse.com/de_de/hilfe-und-kontakt', 'Kontakt'],
  ['https://eyond.mobilityhouse.com/de_de/hilfe-und-kontakt', 'Hilfe'],
];
