import type { ProzessId } from '../../lib/partner';
import type { Akteur, SchrittZiel } from '../../lib/prozesse';
import { PARTNER_SHOP_HREF } from '../eyond-home-installateur';

/**
 * Inhalte von „So läuft’s“ im Installateur-Portal (/partner/#prozesse): die wichtigsten Abläufe Schritt für Schritt,
 * jeweils mit „Wer macht was, wann wirst du informiert, wo klickst du“ (Logik: `lib/prozesse.ts`).
 * Benachrichtigungen per E-Mail/SMS gibt es im Prototyp nicht: `info.soll` beschreibt das Ziel, `info.prototyp` den Stand im Portal.
 */

export interface ProzessSchritt {
  wer: Akteur;
  titel: string;
  text: string;
  /** In diesem Schritt wirst du informiert (Glocke an der Timeline). */
  meldung?: boolean;
  ziel?: SchrittZiel;
}

export interface Prozess {
  id: ProzessId;
  titel: string;
  /** Ein Satz für die Karte in der Übersicht. */
  satz: string;
  info: { soll: string; prototyp?: string };
  schritte: readonly ProzessSchritt[];
  /** Hauptknopf unter der Schrittfolge. */
  knopf: SchrittZiel;
}

export const SO_LAEUFTS = {
  titel: 'So läuft’s',
  satz: 'Die wichtigsten Abläufe Schritt für Schritt: wer was macht, wie du informiert wirst und wo du klickst.',
  info: 'Wie wirst du informiert?',
  prototyp: 'Im Prototyp',
  oeffnen: 'Ablauf ansehen',
  schritte: (n: number) => `${n} Schritte`,
  zurueck: 'Alle Abläufe',
  vorher: 'Vorheriger Ablauf',
  naechster: 'Nächster Ablauf',
  legende: 'Glocke: Hier wirst du informiert.',
};

export const PROZESSE: readonly Prozess[] = [
  {
    id: 'prozess-lead',
    titel: 'Neuer Lead aus eyond Home',
    satz: 'Ein Kunde aus deiner Region sucht über eyond Home einen Installateur. Du entscheidest, ob du ihn übernimmst.',
    info: { soll: 'Per E-Mail und im Portal unter „Leads“ mit Zähler.', prototyp: 'nur im Portal unter „Leads“, die Zahl am Menüpunkt zeigt neue Leads.' },
    schritte: [
      { wer: 'kunde', titel: 'Kunde macht den Kompatibilitäts-Check', text: 'Auf eyond Home gibt er seine Anlage ein und klickt „Installateur finden“.' },
      { wer: 'eyond', titel: 'Du wirst informiert', text: 'Du bekommst eine E-Mail, und unter „Leads“ erscheint der neue Lead mit einer Zahl.', meldung: true },
      { wer: 'du', titel: 'Lead ansehen', text: 'Du siehst Ort, Anlage und unsere Empfehlung. Name und Kontaktdaten noch nicht.', ziel: { label: 'Zu den Leads', screen: 'leads' } },
      { wer: 'du', titel: 'Annehmen oder abgeben', text: 'Nimmst du an, siehst du die Kontaktdaten. Passt er nicht, geht der Lead an einen anderen Partner.' },
      { wer: 'du', titel: 'Kunden anrufen und Termin machen', text: 'Öffne den Kompatibilitäts-Check des Kunden: seine Angaben sind schon eingetragen.' },
      { wer: 'du', titel: 'Angebot schreiben', text: 'Speichere den Kompatibilitäts-Check als PDF und nimm ihn als Grundlage für dein Angebot.' },
    ],
    knopf: { label: 'Zu den Leads', screen: 'leads' },
  },
  {
    id: 'prozess-kunde',
    titel: 'Eigenen Kunden einbringen',
    satz: 'Du hast selbst einen Kunden für eyond Home? Leg ihn an, mach den Kompatibilitäts-Check und schreib dein Angebot.',
    info: { soll: 'Keine Benachrichtigung nötig: Du legst den Kunden selbst an, er steht danach in deinen Leads.' },
    schritte: [
      { wer: 'du', titel: 'Kunden einbringen', text: 'Klick oben auf „Kunden einbringen“ mit dem Plus oder im Menü unter „Leads“ auf „Kunden einbringen“.', ziel: { label: 'Kunden einbringen', screen: 'kunde' } },
      { wer: 'du', titel: 'Stammdaten eintragen', text: 'Name, Ort und was der Kunde schon hat, zum Beispiel PV oder E-Auto.' },
      { wer: 'du', titel: 'Kompatibilitäts-Check machen', text: 'Geh die Anlage in sechs Schritten durch. Keine Zeit? Das geht auch später beim Kunden.' },
      { wer: 'du', titel: 'PDF fürs Angebot', text: 'Du bekommst eine Hardware-Empfehlung und speicherst alles als PDF.' },
      { wer: 'eyond', titel: 'Kunde steht in deinen Leads', text: 'Er erscheint unter „Leads“ als „Von dir“. Von dort dokumentierst du später auch die Inbetriebnahme.', meldung: true, ziel: { label: 'Zu den Leads', screen: 'leads' } },
    ],
    knopf: { label: 'Kunden einbringen', screen: 'kunde' },
  },
  {
    id: 'prozess-auftrag',
    titel: 'Vom Angebot zur Inbetriebnahme',
    satz: 'Vom Check der Anlage bis zum eingewiesenen Kunden: was du wann erledigst und was eyond übernimmt.',
    info: { soll: 'Bestellung und Smart Meter: Bestätigung per E-Mail. Was du als Nächstes tust, siehst du unter „Leads“ beim Kunden.', prototyp: 'keine E-Mails, die Schritte erreichst du über die Knöpfe hier.' },
    schritte: [
      { wer: 'du', titel: 'Kompatibilität prüfen', text: 'Passen Wechselrichter, Speicher und Auto? Du bekommst eine Empfehlung und ein PDF.', ziel: { label: 'Kompatibilität prüfen', screen: 'kompatibilitaet' } },
      { wer: 'du', titel: 'Kundentermin', text: 'Zeig dem Kunden mit dem Zeitraffer, was Bidi ihm bringt. Für Fragen hilft dir die Kommunikationshilfe.', ziel: { label: 'Zeitraffer öffnen', screen: 'kundentermin' } },
      { wer: 'du', titel: 'Material bestellen', text: 'ChargeLine BiDi, eyond Energiemanager und Zubehör bestellst du im Partnershop, vorkonfiguriert auf die Baustelle oder in deinen Betrieb.', ziel: { label: 'Zum Partnershop', href: PARTNER_SHOP_HREF, extern: true } },
      { wer: 'du', titel: 'Wallbox beim Netzbetreiber anmelden', text: 'Die Anmeldung der Wallbox machst du wie gewohnt mit Kundenvollmacht.' },
      { wer: 'eyond', titel: 'Smart Meter über metrify', text: 'Hat der Kunde keinen Smart Meter, kümmert sich metrify um Antrag und Einbau.', meldung: true },
      { wer: 'du', titel: 'Installation', text: 'Wallbox und eyond Energiemanager einbauen und anschließen. Beim ersten Projekt begleitet dich auf Anfrage ein Technik-Coach.' },
      { wer: 'du', titel: 'Inbetriebnahme dokumentieren', text: 'Seriennummern, Montageort und Protokoll eintragen, Wallbox im Backend registrieren.', ziel: { label: 'Inbetriebnahme dokumentieren', screen: 'inbetriebnahme' } },
      { wer: 'kunde', titel: 'Kunde ist eingewiesen', text: 'Er kennt App und Ladestation. Der Support sieht ab jetzt alle Daten der Anlage.' },
    ],
    knopf: { label: 'Kompatibilität prüfen', screen: 'kompatibilitaet' },
  },
  {
    id: 'prozess-support',
    titel: 'Support-Anfrage oder Störung',
    satz: 'Beim Kunden hakt etwas? So erfährst du davon, und das braucht der Support von dir.',
    info: { soll: 'Meldet sich der Kunde beim Support, bekommst du eine E-Mail mit Ticketnummer.', prototyp: 'keine E-Mail, du meldest dich selbst über das Support-Formular oder die Hilfe.' },
    schritte: [
      { wer: 'kunde', titel: 'Kunde meldet sich', text: 'Über das Support-Formular von eyond oder direkt bei dir.' },
      { wer: 'eyond', titel: 'Du wirst informiert', text: 'Geht es um deine Installation, bekommst du eine E-Mail mit Ticketnummer.', meldung: true },
      { wer: 'du', titel: 'Angaben bereithalten', text: 'Seriennummer, Fehlercode und Fotos. Seriennummer und Montageort stehen schon im Inbetriebnahme-Protokoll.', ziel: { label: 'Zur Inbetriebnahme', screen: 'inbetriebnahme' } },
      { wer: 'du', titel: 'Selbst melden', text: 'Fällt dir selbst etwas auf, schreib dem Support. Wähl „Installateur“, dann geht es schneller.', ziel: { label: 'Support kontaktieren', href: '/support/?rolle=installateur' } },
      { wer: 'eyond', titel: 'Hilfe von eyond', text: 'Hakt es auf der Baustelle, ruf uns an. Auf Wunsch hilft dir ein Technik-Coach.', ziel: { label: 'Zur Hilfe', screen: 'hilfe' } },
    ],
    knopf: { label: 'Support kontaktieren', href: '/support/?rolle=installateur' },
  },
  {
    id: 'prozess-lernen',
    titel: 'Lernen und Erstprojekt',
    satz: 'Drei kurze Erklärvideos machen dich Bidi-ready. Dein erstes Projekt machst du auf Wunsch mit einem Coach.',
    info: { soll: 'Wählst du einen Kennenlern-Call, bestätigt der Coach den Termin per E-Mail.', prototyp: 'Videos und Termin siehst du in der Übersicht unter „Stand Erstprojekt“.' },
    schritte: [
      { wer: 'du', titel: 'Erklärvideos ansehen', text: 'Drei Videos, zusammen unter 10 Minuten, wann und wo es dir passt.', ziel: { label: 'Erklärvideos ansehen', screen: 'videos' } },
      { wer: 'eyond', titel: 'Leads sofort annehmen', text: 'Leads kannst du schon vor den Videos annehmen, sie kosten dich nichts.' },
      { wer: 'du', titel: 'Optional: Kennenlern-Call wählen', text: 'Möchtest du Unterstützung, such dir einen Termin aus. Der Coach ruft dich an.', ziel: { label: 'Zum Erstprojekt', screen: 'projekt' } },
      { wer: 'eyond', titel: 'Auf Wunsch: Erstprojekt mit Coach', text: 'Den Termin bestätigt er per E-Mail. Dann plant er mit dir und ist bei der Inbetriebnahme per Videocall dabei.', meldung: true },
    ],
    knopf: { label: 'Erklärvideos ansehen', screen: 'videos' },
  },
];
