
/**
 * Inhalte der Installateur-Landingpage /eyond-home/installateur/ im Offering-Design.
 * Behalten aus der alten Partner-Landingpage (public/eyondhome-partner/): Vorteile, Portal, vier Schritte, Partnershop, Partner werden.
 * Ergänzt aus der Installateur-Ansicht des Offering Studio: Hero und „Bewährte Technik von Solar Manager.“
 */

export type IconName = 'bindung' | 'video' | 'coach' | 'leads' | 'marge' | 'check' | 'rechner' | 'zeitraffer' | 'liste' | 'erklaerung' | 'dokument';

export interface Karte {
  icon: IconName;
  titel: string;
  text: string;
  /** Aufklappbare Schritte unter dem Text, z. B. ein Ablauf. */
  ablauf?: { titel: string; schritte: readonly string[] };
  /** Karte über die ganze Rasterbreite. */
  breit?: boolean;
}

export interface Schritt {
  titel: string;
  text: string;
}

/** Ziel aller „Partner werden“-Links, wie auf der alten Seite (Anmeldung im Installateur-Portal). */
export const PARTNER_WERDEN_HREF = '/partner/#anmeldung';
export const PORTAL_HREF = '/partner/';
export const PARTNER_SHOP_HREF = 'https://www.mobilityhouse.com/de_de/partners';

/** Kopfzeile der Landingpage: Logo-Lockup „eyond by The Mobility House Energy“, Sprungmarken zu den Abschnitten, Portal und CTA. */
export const KOPF = {
  logoLabel: 'eyond by The Mobility House Energy – zum Seitenanfang',
  nav: [
    ['#vorteile', 'Vorteile'],
    ['#system', 'System'],
    ['#portal', 'Portal'],
    ['#schritte', 'So startest du'],
  ] as [href: string, text: string][],
  portal: 'Zum Portal',
  cta: 'Partner werden',
};

export const HERO = {
  titel: 'Wir machen dich zum BiDi-Partner.',
  text: 'eyond Home verbindet PV-Anlage, Haus und E-Auto: mit ChargeLine BiDi, eyond Energiemanager und eyond Stromtarif. Du installierst, wir begleiten dich vom ersten Projekt an.',
  karteTitel: 'Partnerschaft auf Augenhöhe',
  karteText: 'Wir machen dich Bidi-ready, und auf Wunsch machen wir das erste Projekt gemeinsam. Du hast ein starkes Backup im Rücken.',
  cta: 'Jetzt Partner werden',
  portal: 'Zum Installateur-Portal',
  bild: '/eyond-home/installateur-hero-wallbox.jpg',
  bildAlt: 'Installateur hält eine Karte an die ChargeLine BiDi an einer Hauswand',
} as const;

export const VORTEILE = {
  kicker: 'Warum mit eyond',
  titel: 'Was du von der Partnerschaft hast',
  karten: [
    {
      icon: 'bindung',
      titel: 'Mehrwert für deine Kunden, Bindung für dich',
      text: 'Mit eyond Home bietest du mehr als eine Wallbox: Dein Kunde spart Jahr für Jahr mit Laden in beide Richtungen, eyond Energiemanager und Stromtarif. Wer so einen Mehrwert bekommt, bleibt bei dir, auch für PV, Speicher und Wärmepumpe.',
    },
    {
      icon: 'check',
      titel: 'Erfahrener Partner mit starker Marke',
      text: 'The Mobility House Energy bringt langjährige Erfahrung im Support und in der Betreuung von Installationspartnern mit. Du hast feste Ansprechpartner und eine Marke im Rücken, der deine Kunden vertrauen.',
    },
    { icon: 'video', titel: 'Bidi-ready in wenigen Tagen', text: 'Kurze Erklärvideos statt Schulungstag. Du lernst, wann es dir passt.' },
    { icon: 'coach', titel: 'Das erste Projekt auf Wunsch zusammen', text: 'Auf Wunsch ist ein Technik-Coach als starkes Backup im Rücken dabei, von der Planung bis zur Inbetriebnahme.' },
    { icon: 'leads', titel: 'Leads von beiden Seiten', text: 'eyond bringt Anfragen aus deiner Region, du bringst deine Kunden ein.' },
    {
      icon: 'marge',
      titel: 'Attraktive Konditionen, Vertrieb nur über Partner',
      text: 'Du kaufst zu attraktiven Reseller-Konditionen im Partnershop. eyond Home gibt es nur über Installationspartner wie dich, und die Leads sind für dich kostenlos.',
    },
  ] satisfies Karte[],
} as const;

export const TECHNIK = {
  titel: 'Zwei Apps. Ein System. Weniger Aufwand für dich.',
  text: 'Der eyond Energiemanager basiert auf einer bewährten Lösung von Solar Manager. Dein Kunde bekommt eine App, die er gern nutzt. Du bekommst eine App, die dir Arbeit abnimmt.',
  installer: {
    app: 'eyond Installer App',
    label: 'Für dich',
    titel: 'Alle Kunden im Blick. Auch aus der Ferne.',
    punkte: [
      { stichwort: 'Kundenübersicht', text: 'Alle Anlagen und Kunden in einer Liste.' },
      { stichwort: 'Status auf einen Blick', text: 'Du siehst sofort, wo alles läuft und wo etwas Aufmerksamkeit braucht.' },
      { stichwort: 'Remote-Zugriff', text: 'Einstellungen prüfen und anpassen, ohne zum Kunden zu fahren.' },
      { stichwort: 'Geführte Inbetriebnahme', text: 'Schritt für Schritt durch die aktuelle Installation und Inbetriebnahme von eyond Energiemanager und Ladestation, inklusive Seriennummern für spätere Supportprozesse.' },
    ],
    /** Platzhalter-Mockup, bis ein Screenshot der Installer App vorliegt. */
    mockup: [
      { kunde: 'Familie Neumann', ort: 'Weiterstadt', status: 'ok', text: 'Läuft' },
      { kunde: 'Herr Yilmaz', ort: 'Darmstadt', status: 'ok', text: 'Läuft' },
      { kunde: 'Familie Brandt', ort: 'Griesheim', status: 'achtung', text: 'Prüfen' },
      { kunde: 'Frau Okafor', ort: 'Pfungstadt', status: 'neu', text: 'Inbetriebnahme' },
    ],
  },
  kunde: {
    app: 'eyond home App',
    label: 'Für deinen Kunden',
    titel: 'Einfach zu bedienen. Auch ohne Technikwissen.',
    text: 'Dein Kunde sieht auf einen Blick, wie PV-Anlage, Haus und Auto zusammenspielen. Das bedeutet weniger Rückfragen bei dir und mehr Begeisterung beim Kunden.',
    bild: '/eyond-home/installateur-energiemanager-app.png',
    bildAlt: 'eyond home App mit Energiefluss und Tagesverlauf',
  },
  /** Führt zum Einstieg des Portals: Anmeldung für Partner, daneben „Noch kein Partner? Partner werden“. */
  link: { text: 'Zum Partnerbereich: anmelden oder Partner werden', href: PARTNER_WERDEN_HREF },
} as const;

/** „Kompatibilität mit deinem Kunden prüfen.“ aus der Installateur-Ansicht des Offering Studio, mit Live-Check statt Mock. */
export const KOMPATIBILITAET = {
  titel: 'Kompatibilität mit deinem Kunden prüfen.',
  text: 'Dein Kunde gibt sein Haus und Fahrzeug ein. Der Konfigurator zeigt vorläufig, ob Wechselrichter, Speicher und Wärmepumpe zusammenpassen. Die konkrete Modellfreigabe bestätigst du.',
  punkte: ['Wechselrichter, Speicher und Wärmepumpe', 'Richtwerte für Kosten und Ersparnis', 'Ergebnis direkt an deinen Betrieb übergeben'],
  /** Der Check selbst liegt hinter der Anmeldung im Partnerbereich; der Button führt zum Einstieg (Anmeldung oder „Partner werden“), nicht direkt in den Check. */
  partner: { hinweis: 'Den Kompatibilitäts-Check nutzt du nach der Anmeldung im Partnerbereich.', text: 'Anmelden oder Partner werden', href: PARTNER_WERDEN_HREF },
  /** Beispiel wie im Offering Studio (kein Live-Check auf der öffentlichen Seite). */
  beispiel: [
    { geraet: 'Wechselrichter', wert: 'SMA', status: 'Kompatibel', ok: true },
    { geraet: 'Heimspeicher', wert: 'sonnenBatterie', status: 'Kompatibel', ok: true },
    { geraet: 'Wärmepumpe', wert: 'Andere Marke', status: 'Prüfst du vor Ort', ok: false },
    { geraet: 'E-Auto', wert: 'Mercedes-Benz GLC', status: 'Freigegeben', ok: true },
  ],
} as const;

/** „Stromspeicher fürs Haus“: die Komponenten mit den Bildern aus dem Offering Studio. */
export const SYSTEM = {
  kicker: 'Das System',
  titel: 'Stromspeicher fürs Haus',
  text: 'Ein System aus Wallbox und Energiemanagement, das du installierst und in Betrieb nimmst.',
  karten: [
    { bild: '/eyond-home/icon-wallbox.png', titel: 'ChargeLine BiDi', text: 'Die bidirektionale Wallbox: Sie lädt das Auto und holt abends Strom zurück ins Haus (Vehicle-to-Home).' },
    { bild: '/eyond-home/icon-energiemanager.png', titel: 'eyond Energiemanager', text: 'Steuert PV-Anlage, Speicher, Wärmepumpe und Auto gemeinsam. Du installierst ihn und nimmst ihn in Betrieb.' },
    { bild: '/eyond-home/icon-stromtarif.png', titel: 'eyond Stromtarif', text: 'Der passende Tarif für deinen Kunden. Später auch Vehicle-to-Grid: Das Auto gibt Strom ins Netz zurück. In Vorbereitung.' },
  ],
} as const;

export const PORTAL = {
  kicker: 'Installateur-Portal',
  titel: 'Alles für deine Projekte an einem Ort',
  text: 'Nach der Registrierung findest du im Portal alle Infos und Hilfen, mit denen du Fragen selbst klärst und deine Projekte direkt voranbringst.',
  karten: [
    {
      icon: 'check',
      titel: 'Kompatibilitäts-Check',
      text: 'Passen Wechselrichter, Energiemanager und Fahrzeug deines Kunden zur Wallbox? Du siehst es, bevor du losfährst.',
    },
    { icon: 'rechner', titel: 'Wirtschaftlichkeit je Kunde', text: 'Investition, Einsparung und Amortisation für deinen Kunden, als Grundlage fürs Angebot.' },
    {
      icon: 'zeitraffer',
      titel: 'Für deinen Kundentermin',
      text: 'Ein animierter Beispieltag zeigt deinem Kunden, wie Auto, Haus und Tarif zusammenarbeiten.',
    },
    { icon: 'video', titel: 'Weiterbildung', text: 'Mach dich fit für dein nächstes Projekt: Hier findest du Material, mit dem du dein Wissen auffrischst und erweiterst.' },
    { icon: 'liste', titel: 'Checklisten für die Praxis', text: 'Nichts vergessen, von der Planung bis zur Inbetriebnahme, mit kurzen Videos, wenn du es genauer sehen willst.' },
    { icon: 'dokument', titel: 'Dokumente und Material', text: 'Datenblätter, Infomaterial zum Bestellen und deine Projektunterlagen.' },
    {
      icon: 'erklaerung',
      titel: 'VNB- und Smart-Meter-Prozess',
      breit: true,
      text: 'Anmeldung beim Netzbetreiber und Smart Meter: wer was übernimmt und wie dein Kunde schnell zum iMSys kommt.',
      ablauf: {
        titel: 'So läuft es ab',
        schritte: [
          'Du als Installateur übernimmst die Anmeldung beim Netzbetreiber für die ChargeLine BiDi und den Smart Meter (2R-Zähler), mit Kundenvollmacht nach aktuellem Zählerkonzept (siehe MiSpeL).',
          'Für die Beantragung des Smart Meters (iMSys) empfehlen wir den Weg über unseren wMSB metrify. metrify garantiert die Installation innerhalb von 6 Wochen inklusive Steuerbox, bei voller Transparenz über den Fortschritt. Dein Kunde bekommt dafür von dir einen metrify-Link, der ihn durch eine einfache Antragsstrecke führt.',
          'In der Bidi-Launchphase sammeln wir mit dir und anderen Installateuren und Kunden Erfahrungen im VNB-Prozess, um die Customer Journey ständig zu verbessern. Bei Bedarf unterstützen wir auch beim Messkonzept.',
        ],
      },
    },
  ] satisfies Karte[],
} as const;

export const SCHRITTE = {
  kicker: 'So wirst du Partner',
  titel: 'In vier Schritten zum ersten Bidi-Projekt',
  schritte: [
    { titel: 'Registrieren', text: 'Betrieb, Einsatzgebiet und Gewerke angeben. Dauert etwa 2 Minuten.' },
    { titel: 'Videos ansehen', text: 'Drei kurze Erklärvideos, zusammen etwa 8 Minuten.' },
    { titel: 'Erstes Projekt', text: 'Du möchtest Unterstützung? Auf Anfrage begleitet dich ein Technik-Coach, bis das Auto ins Haus einspeist.' },
    { titel: 'Leads bekommen', text: 'Anfragen aus deiner Region kommen direkt zu dir.' },
  ] satisfies Schritt[],
} as const;

export const SHOP = {
  kicker: 'Partnershop',
  titel: 'Hardware zu Partnerpreisen',
  text: 'ChargeLine BiDi, eyond Energiemanager und Zubehör bestellst du im Partnershop, vorkonfiguriert auf die Baustelle oder in deinen Betrieb.',
  cta: 'Zum Partnershop',
} as const;

export const ABSCHLUSS = {
  titel: 'Werde einer der ersten Bidi-Partner',
  text: 'Die Registrierung dauert etwa 2 Minuten.',
  punkte: ['Keine Grundgebühr', 'Technik-Coach beim ersten Projekt auf Wunsch', 'Anfragen aus deiner Region'],
  cta: 'Jetzt Partner werden',
} as const;
