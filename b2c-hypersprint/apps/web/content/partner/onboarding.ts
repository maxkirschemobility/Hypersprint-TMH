import type { ScreenId } from '../../lib/partner';

/**
 * Inhalte des Installateur-Portals (/partner/). Grundlage: Installer-Vorschlag und Entscheidungen der Gruppe vom 2026-12-01
 * (Leads von beiden Seiten, Erklärvideos statt Schulung, erstes Bidi-Projekt gemeinsam, keine Vergütung je Kunde).
 * Namen, Orte und Anlagen sind erfundene Beispiele für den Nutzertest.
 */

export interface Screen { id: ScreenId; name: string; testfrage: string; hinweis: string }

export const SCREENS: readonly Screen[] = [
  { id: 'anmeldung', name: 'Anmeldung', testfrage: 'Ist die Hürde zur Anmeldung niedrig genug?', hinweis: 'Start des Portals: Ohne Anmeldung ist kein Bereich sichtbar. Versteht er, was ihn hinter der Anmeldung erwartet? Fehlt etwas, das er erwartet?' },
  { id: 'einladung', name: 'Partner werden', testfrage: 'Versteht der Installateur das Angebot in 10 Sekunden? Findet er es attraktiv?', hinweis: 'Erst 10 Sekunden schauen lassen, dann fragen: „Was wird dir hier angeboten?“ Danach: „Was ist an Bidi für dich interessant, was für deine Kunden?“ Stört ihn eine Angabe bei der Registrierung?' },
  { id: 'registriert', name: 'Bestätigung der Registrierung', testfrage: 'Ist für ihn klar, dass er 48 Stunden auf die Freischaltung wartet und was er bis dahin tun kann?', hinweis: 'Fragen: „Was passiert jetzt?“ Würde er in der Wartezeit wirklich die Trainingsvideos schauen? Stört ihn die Wartezeit?' },
  { id: 'uebersicht', name: 'Übersicht', testfrage: 'Findet er von der Übersicht aus, was er als Nächstes tun würde?', hinweis: 'Womit würde er anfangen? Fehlt ihm ein Einstieg, den er im Alltag braucht?' },
  { id: 'kompatibilitaet', name: 'Kompatibilitäts-Check', testfrage: 'Passt das Ergebnis des Kompatibilitäts-Checks zu seiner Erfahrung mit echten Anlagen?', hinweis: 'Eine echte Anlage aus seinem Alltag prüfen lassen. Fehlt ihm ein Hersteller oder ein Modell?' },
  { id: 'leads', name: 'Leads', testfrage: 'Motivieren ihn eyond-Leads?', hinweis: 'Würde er den Lead annehmen? Was fehlt ihm für die Entscheidung? Wie würde er dem Kunden erklären, was Bidi ihm spart?' },
  { id: 'kunde', name: 'Kunden einbringen', testfrage: 'Würde er eigene Kunden einbringen und gleich den Kompatibilitäts-Check machen?', hinweis: 'Was hält ihn ab? Was wäre für ihn ein Anreiz? Macht er den Kompatibilitäts-Check sofort oder lieber später beim Kunden?' },
  { id: 'inbetriebnahme', name: 'Inbetriebnahme', testfrage: 'Würde er Seriennummern und Protokoll direkt nach der Installation im Portal dokumentieren?', hinweis: 'Wie dokumentiert er eine Inbetriebnahme heute? Welche Punkte fehlen im Protokoll, welche sind zu viel? Sieht er den Nutzen, wenn der Support später nicht mehr nachfragen muss?' },
  { id: 'prozesse', name: 'So läuft’s: Übersicht der Abläufe', testfrage: 'Findet er ohne Erklärung den Ablauf, der ihn gerade interessiert?', hinweis: 'Fragen: „Wo würdest du nachschauen, wie du von einem neuen Kunden erfährst?“ Liest er die Zeile „Wie wirst du informiert?“? Fehlt ihm ein Ablauf?' },
  { id: 'prozess-lead', name: 'Ablauf: Neuer Lead aus eyond Home', testfrage: 'Versteht er ohne Erklärung, wie er von einem neuen Lead erfährt und was er dann tut?', hinweis: 'Fragen: „Wie erfährst du, dass ein Kunde dich sucht?“ Reicht ihm E-Mail plus Zähler im Portal, oder will er eine SMS? Wann würde er den Lead annehmen?' },
  { id: 'prozess-kunde', name: 'Ablauf: Eigenen Kunden einbringen', testfrage: 'Weiß er, wie er einen eigenen Kunden anlegt und wo der Kunde danach steht?', hinweis: 'Fragen: „Wo legst du einen eigenen Kunden an?“ Findet er das Plus oben? Würde er den Kompatibilitäts-Check gleich machen?' },
  { id: 'prozess-auftrag', name: 'Ablauf: Vom Angebot zur Inbetriebnahme', testfrage: 'Passt die Reihenfolge vom Check bis zur Einweisung zu seinem Alltag?', hinweis: 'Was fehlt, was macht er anders? Ist klar, was er übernimmt (Wallbox beim Netzbetreiber) und was metrify (Smart Meter)?' },
  { id: 'prozess-support', name: 'Ablauf: Support-Anfrage oder Störung', testfrage: 'Versteht er, wie er von einer Support-Anfrage seines Kunden erfährt und was der Support von ihm braucht?', hinweis: 'Fragen: „Dein Kunde meldet eine Störung. Wie erfährst du davon?“ Hat er Seriennummer und Fehlercode zur Hand? Würde er sich selbst über das Formular melden oder lieber anrufen?' },
  { id: 'prozess-lernen', name: 'Ablauf: Lernen und Erstprojekt', testfrage: 'Ist klar, dass er Leads sofort annehmen kann und dass der Coach nur auf Wunsch dabei ist?', hinweis: 'Würde er die Videos vor dem ersten Lead schauen? Will er beim ersten Projekt einen Coach dabei haben?' },
  { id: 'videos', name: 'Erklärvideos', testfrage: 'Empfindet er die Videos als Hilfe oder als Hürde vor dem ersten Lead?', hinweis: 'Nachfragen: Wann und wo würde er sie schauen?' },
  { id: 'projekt', name: 'Erstes Bidi-Projekt', testfrage: 'Wirkt „das erste Bidi-Projekt machen wir gemeinsam“ glaubwürdig?', hinweis: 'Welche Unterstützung braucht er beim ersten Mal wirklich?' },
  { id: 'einwaende', name: 'Kommunikationshilfe', testfrage: 'Würde er die Einwand-Karte im Kundentermin oder davor nutzen?', hinweis: 'Welche Einwände hört er heute, die hier fehlen? Welche Antwort würde er so nicht sagen? Würde er den Antworten vertrauen, wenn er weiß, dass der Support sie pflegt?' },
  { id: 'kundentermin', name: 'Kundentermin (Zeitraffer)', testfrage: 'Würde er den Zeitraffer beim Kundentermin zeigen oder dem Kunden den Link schicken?', hinweis: 'Würde er ihn am Küchentisch auf dem Tablet zeigen? Versteht der Kunde in einer Minute, was Bidi ihm bringt? Würde er Zeiten mit dem Kunden anpassen?' },
  { id: 'profil', name: 'Profil', testfrage: 'Findet er seine Betriebsdaten und das Abmelden?', hinweis: 'Was würde er im Profil noch erwarten?' },
  { id: 'hilfe', name: 'Hilfe', testfrage: 'Weiß er, wen er erreicht, wenn auf der Baustelle etwas hakt?', hinweis: 'Welchen Weg würde er wählen: Anruf, Sprachnachricht, Chat? Zu welchen Zeiten braucht er Hilfe?' },
];

/** Anmeldung des Portals. Im Prototyp ohne Passwort: das Formular ist vorausgefüllt, „Anmelden“ genügt. */
export const ZUGANG = {
  titel: 'Installateur-Portal – Anmelden',
  dahinter: 'Im geschützten Bereich findest du den Kompatibilitäts-Check, deine Leads, die Inbetriebnahme, unter „So läuft’s“ alle Abläufe und die Erklärvideos sowie die Kommunikationshilfe und den Bidi-Zeitraffer für deinen Kundentermin.',
  prototyp: 'Prototyp: Die Angaben sind vorausgefüllt, ein Passwort brauchst du hier nicht.',
  bereitsPartner: 'Du bist bereits Partner? Hier anmelden',
  nochKeinPartner: 'Noch kein Partner?',
  registrieren: 'Hier registrieren',
  bereiche: ['Kompatibilitäts-Check für die Anlage deines Kunden', 'Leads aus deiner Region und eigene Kunden', 'Inbetriebnahme mit Seriennummern und Protokoll', 'So läuft’s: alle Abläufe auf einen Blick, Erklärvideos, Erstprojekt auf Wunsch mit Coach'],
};

export const EINLADUNG = {
  absender: 'Einladung von Jonas Weber, eyond Partnermanagement (Beispiel)',
  titel: 'Partnerschaft auf Augenhöhe',
  text: 'Wir machen dich Bidi-ready und stehen dir mit vollem Support zur Seite. Dein erstes Bidi-Projekt setzen wir gemeinsam um.',
  vorteile: [
    { titel: 'Bidi-ready in wenigen Tagen', text: 'Kurze Erklärvideos statt Schulungstag. Du lernst, wann es dir passt.' },
    { titel: 'Das erste Projekt machen wir zusammen', text: 'Auf Wunsch begleitet dich ein Technik-Coach von der Planung bis zur Inbetriebnahme.' },
    { titel: 'Leads von beiden Seiten', text: 'eyond bringt Anfragen aus deiner Region, du bringst deine Kunden ein. Beides landet bei dir an einem Ort.' },
  ],
};

/** Bestätigung nach dem Absenden der Registrierung („Partner werden“). */
export const REGISTRIERT = {
  titel: 'Fast geschafft',
  text: 'Danke für deine Anmeldedaten. Du erhältst innerhalb von 48 Stunden eine Bestätigung, dann kannst du das Portal nutzen. In der Zwischenzeit schau dir im nächsten Schritt die kurzen Trainingsvideos an.',
  knopf: 'Weiter zu den Trainingsvideos',
  /** Nur wenn bei der Registrierung „Reiche ich später nach“ gewählt wurde. */
  nachreichen: 'Denk daran, deinen Gewerbeschein nachzureichen, sonst können wir dich nicht freischalten.',
};

/** Pflichtkarte der Registrierung (Prüfung: `lib/partner-registrierung.ts`). */
export const GEWERBESCHEIN = {
  titel: 'Gewerbeschein',
  hinweis: 'Wir brauchen deinen Gewerbeschein, um deinen Betrieb freizuschalten.',
  formate: 'Eine Datei: PDF, JPG oder PNG, höchstens 10 MB.',
  prototyp: 'Im Prototyp wird die Datei nicht hochgeladen.',
  waehlen: 'Datei auswählen',
  ersetzen: 'Ersetzen',
  entfernen: 'Entfernen',
  spaeter: 'Reiche ich später nach',
};

export const BETRIEB = { name: 'Elektro Kranz GmbH', person: 'Markus Kranz', vorname: 'Markus', ort: '64283 Darmstadt', radiusKm: 40 };
export const GEWERKE = ['Wallboxen', 'PV-Anlagen', 'Heimspeicher', 'Wärmepumpen', 'Smart Meter'] as const;
export const GEWERKE_START = ['Wallboxen', 'PV-Anlagen'];
/** Zusatzfrage der Registrierung, beide Felder freiwillig (Prüfung: `lib/partner-registrierung.ts`). */
export const INSTALLATIONEN = {
  frage: 'Wie viele Installationen hast du letztes Jahr ca. umgesetzt?',
  hinweis: 'Freiwillig, eine Schätzung genügt.',
  felder: [{ id: 'pa-anzahl-wallboxen', label: 'Wallboxen' }, { id: 'pa-anzahl-pv', label: 'PV-Anlagen' }],
} as const;

export const VIDEOS = [
  { id: 'bidi', titel: 'Bidirektional laden: was Kunden davon haben', minuten: 3 },
  { id: 'wallbox', titel: 'ChargeLine BiDi installieren und anschließen', minuten: 3 },
  { id: 'hems', titel: 'eyond Energiemanager in Betrieb nehmen', minuten: 2 },
] as const;

export const ERSTPROJEKT = {
  kunde: 'Familie Neumann, Griesheim',
  herkunft: '12 km von dir · Anfrage über eyond',
  daten: [
    ['Haus', 'Einfamilienhaus, Baujahr 2009'],
    ['Vorhanden', 'PV 9,8 kWp, bidi-fähiges E-Auto'],
    ['Geplant', 'ChargeLine BiDi, eyond Energiemanager'],
    ['Smart Meter', 'beim Netzbetreiber beantragt'],
  ],
  ablauf: [
    { titel: 'Installationscheck vor Ort', text: 'Nach dem Kompatibilitäts-Check am Schreibtisch prüfst du beim Kunden: Du machst Fotos vom Zählerschrank, die App sagt dir, welche.', wir: false },
    { titel: 'Auf Wunsch: Wir planen mit dir', text: 'Möchtest du Unterstützung, bestätigt der Coach die Planung innerhalb von 24 Stunden.', wir: true },
    { titel: 'Material kommt vorkonfiguriert', text: 'Direkt auf die Baustelle oder in deinen Betrieb.', wir: false },
    { titel: 'Auf Wunsch: Inbetriebnahme mit Coach', text: 'Per Videocall dabei, bis das Auto ins Haus einspeist.', wir: true },
  ],
  coach: { name: 'Sabine Lorenz', kuerzel: 'SL', rolle: 'Dein Technik-Coach (Beispiel)' },
  termine: ['Do 08:00', 'Do 16:30', 'Fr 07:30'],
};

export const EYOND_LEAD = { name: 'Herr Yilmaz', ort: 'Weiterstadt · 9 km', tags: ['PV', 'Heimspeicher', 'Wallbox gewünscht'],
  gruende: ['PV und Heimspeicher vorhanden', '9 km entfernt', 'du installierst Wallboxen'] };
export const AUSSTATTUNG = ['PV', 'Heimspeicher', 'E-Auto', 'Wärmepumpe'] as const;
/** Beispielwerte (Platzhalter) für „Kunden einbringen“. */
export const KUNDE_BEISPIEL = {
  name: 'Familie Brandt', strasse: 'Rheinstraße 12', plz: '64331', ort: 'Weiterstadt',
  telefon: '06150 123456', email: 'brandt@example.de', tags: ['PV', 'E-Auto'],
};
