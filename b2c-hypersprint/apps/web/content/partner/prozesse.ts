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
      { wer: 'kunde', titel: 'Kunde macht den Home-Check', text: 'Auf eyond Home gibt er seine Anlage ein und klickt „Installateur finden“.' },
      { wer: 'eyond', titel: 'Du wirst informiert', text: 'Du bekommst eine E-Mail, und unter „Leads“ erscheint der neue Lead mit einer Zahl.', meldung: true },
      { wer: 'du', titel: 'Lead ansehen', text: 'Du siehst Ort, Anlage und unsere Empfehlung. Name und Kontaktdaten noch nicht.', ziel: { label: 'Zu den Leads', screen: 'leads' } },
      { wer: 'du', titel: 'Annehmen oder abgeben', text: 'Nimmst du an, siehst du die Kontaktdaten. Passt er nicht, geht der Lead an einen anderen Partner.' },
      { wer: 'du', titel: 'Kunden anrufen und Termin machen', text: 'Öffne den Home-Check des Kunden: seine Angaben sind schon eingetragen.' },
      { wer: 'du', titel: 'Angebot schreiben', text: 'Speichere den Home-Check als PDF und nimm ihn als Grundlage für dein Angebot.' },
    ],
    knopf: { label: 'Zu den Leads', screen: 'leads' },
  },
  {
    id: 'prozess-kunde',
    titel: 'Eigenen Kunden einbringen',
    satz: 'Du hast selbst einen Kunden für eyond Home? Leg ihn an, mach den Home-Check und schreib dein Angebot.',
    info: { soll: 'Keine Benachrichtigung nötig: Du legst den Kunden selbst an, er steht danach in deinen Leads.' },
    schritte: [
      { wer: 'du', titel: 'Kunden anlegen', text: 'Klick oben auf das runde Plus oder unter „Leads“ auf „Kunde einbringen“.', ziel: { label: 'Kunde einbringen', screen: 'kunde' } },
      { wer: 'du', titel: 'Stammdaten eintragen', text: 'Name, Ort und was der Kunde schon hat, zum Beispiel PV oder E-Auto.' },
      { wer: 'du', titel: 'Home-Check machen', text: 'Geh die Anlage in fünf Schritten durch. Keine Zeit? Das geht auch später beim Kunden.' },
      { wer: 'du', titel: 'PDF fürs Angebot', text: 'Du bekommst eine Hardware-Empfehlung und speicherst alles als PDF.' },
      { wer: 'eyond', titel: 'Kunde steht in deinen Leads', text: 'Er erscheint unter „Leads“ als „Von dir“. Von dort dokumentierst du später auch die Inbetriebnahme.', meldung: true, ziel: { label: 'Zu den Leads', screen: 'leads' } },
    ],
    knopf: { label: 'Kunde einbringen', screen: 'kunde' },
  },
  {
    id: 'prozess-auftrag',
    titel: 'Vom Angebot zur Inbetriebnahme',
    satz: 'Vom Check der Anlage bis zum eingewiesenen Kunden: was du wann erledigst und was eyond übernimmt.',
    info: { soll: 'Bestellung und Smart Meter: Bestätigung per E-Mail. Was du als Nächstes tust, siehst du unter „Leads“ beim Kunden.', prototyp: 'keine E-Mails, die Schritte erreichst du über die Knöpfe hier.' },
    schritte: [
      { wer: 'du', titel: 'Kompatibilität prüfen', text: 'Passen Wechselrichter, Speicher und Auto? Du bekommst eine Empfehlung und ein PDF.', ziel: { label: 'Kompatibilität prüfen', screen: 'kompatibilitaet' } },
      { wer: 'du', titel: 'Kundentermin', text: 'Zeig dem Kunden mit dem Zeitraffer, was Bidi ihm bringt. Für Fragen hilft dir die Kommunikationshilfe.', ziel: { label: 'Zeitraffer öffnen', screen: 'kundentermin' } },
      { wer: 'du', titel: 'Material bestellen', text: 'ChargeLine BiDi, Energiemanager und Zubehör bestellst du im Partner-Shop, vorkonfiguriert auf die Baustelle oder in deinen Betrieb.', ziel: { label: 'Zum Partner-Shop', href: PARTNER_SHOP_HREF, extern: true } },
      { wer: 'du', titel: 'Wallbox beim Netzbetreiber anmelden', text: 'Die Anmeldung der Wallbox machst du wie gewohnt mit Kundenvollmacht.' },
      { wer: 'eyond', titel: 'Smart Meter über metrify', text: 'Hat der Kunde keinen Smart Meter, kümmert sich metrify um Antrag und Einbau.', meldung: true },
      { wer: 'du', titel: 'Installation', text: 'Wallbox und Energiemanager einbauen und anschließen. Beim ersten Projekt ist dein Coach dabei.' },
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
      { wer: 'eyond', titel: 'Hilfe vom Coach', text: 'Hakt es auf der Baustelle, ruf deinen Coach an.', ziel: { label: 'Zur Hilfe', screen: 'hilfe' } },
    ],
    knopf: { label: 'Support kontaktieren', href: '/support/?rolle=installateur' },
  },
  {
    id: 'prozess-lernen',
    titel: 'Lernen und Erstprojekt',
    satz: 'Drei kurze Erklärvideos machen dich Bidi-ready. Dein erstes Projekt machst du auf Wunsch mit einem Coach.',
    info: { soll: 'Nach der Freischaltung bekommst du eine E-Mail. Deinen Termin für den Kennenlern-Call bestätigt der Coach per E-Mail.', prototyp: 'Freischaltung und Termin siehst du in der Übersicht unter „Stand Erstprojekt“.' },
    schritte: [
      { wer: 'du', titel: 'Erklärvideos ansehen', text: 'Drei Videos, zusammen unter 10 Minuten, wann und wo es dir passt.', ziel: { label: 'Erklärvideos ansehen', screen: 'videos' } },
      { wer: 'eyond', titel: 'Leads freigeschaltet', text: 'Hast du alle Videos gesehen, bekommst du deine ersten Leads.', meldung: true },
      { wer: 'du', titel: 'Kennenlern-Call wählen', text: 'Such dir einen Termin aus. Dein Coach ruft dich an.', ziel: { label: 'Zum Erstprojekt', screen: 'projekt' } },
      { wer: 'eyond', titel: 'Erstprojekt mit Coach', text: 'Der Coach plant mit dir und ist bei der Inbetriebnahme per Videocall dabei.' },
    ],
    knopf: { label: 'Erklärvideos ansehen', screen: 'videos' },
  },
];
