/**
 * Inhalte der sechs E-Mailings und Landingpages aus dem Umsetzungspaket
 * „Endkunden Wärme-Segmente“ (Customer Journey, Entwurf vom 02.12.2026, Confluence 6887964774).
 * Preise sind UVP laut Vorgabe Customer Journey. „Annahme“ markiert Aussagen ohne belegte Quelle.
 */

export type SegmentId = "hot" | "medium" | "cold";
export type SmartMeter = "mit" | "ohne";

export interface Vorteil {
  icon: string;
  titel: string;
  text: string;
}

export interface Segment {
  id: SegmentId;
  name: string;
  infrastruktur: string;
  kontakte: Record<SmartMeter, number>;
  mail: {
    betreffA: string;
    betreffB: string;
    preheader: string;
    headline: string;
    absaetze: string[];
  };
  lp: {
    headline: string;
    lead: string;
    status: string;
    vorteileTitel: string;
    vorteileLead: string;
    vorteile: Vorteil[];
  };
}

export const PREIS = {
  bidi: "2.990 €",
  hems: "799 €",
  paket: "3.789 €",
  hinweis:
    "UVP. Der Endpreis kann je Installateur abweichen. Installationskosten sind nicht enthalten.",
} as const;

export const SMART_METER = {
  einbau: "0 €",
  messkosten: "ca. 99 € pro Jahr",
  dauer: "6 bis 8 Wochen",
  mailAbsatz:
    "Für das System brauchst du einen Smart Meter. Unser Partner Metrify baut ihn für dich ein.",
} as const;

export const CTA = "Angebot für mein Haus prüfen";

// Mails nennen keine Preise (Feedback 03.12.): Preise stehen erst auf der Landingpage mit Konfigurator.
const ANGEBOT_ABSATZ = "Was das Paket aus Wallbox und Energiemanager bei dir bringt und kostet, rechnest du in zwei Minuten selbst aus. Ein Installateur in deiner Nähe prüft dann, was zu deinem Haus passt, und macht dir ein Angebot.";

export const SEGMENTE: Segment[] = [
  {
    id: "hot",
    name: "Hot",
    infrastruktur: "PV-Anlage und Heimspeicher, mit oder ohne Wallbox",
    kontakte: { mit: 635, ohne: 227 },
    mail: {
      betreffA: "Dein E-Auto als zweiter Speicher für dein Haus",
      betreffB: "Mehr aus deiner PV-Anlage und deinem Speicher holen",
      preheader:
        "Mit bidirektionaler Wallbox und HEMS wird dein Auto Teil deines Heimsystems.",
      headline: "Dein Auto wird Teil deines Heimspeichers",
      absaetze: [
        "du hast schon eine PV-Anlage und einen Heimspeicher. Jetzt kann auch dein E-Auto mitspeichern: Mit der bidirektionalen Wallbox ChargeLine BiDi und dem eyond HEMS fließt Solarstrom ins Auto und bei Bedarf zurück ins Haus.",
        "Das macht dich unabhängiger, besonders im Winter und über Nacht. Fällt der Strom aus, versorgt dein Auto Licht und die wichtigsten Geräte.",
        ANGEBOT_ABSATZ,
      ],
    },
    lp: {
      headline: "Dein Auto wird Teil deines Heimspeichers",
      lead: "Du hast schon PV und Speicher. Mit der bidirektionalen Wallbox ChargeLine BiDi und dem eyond HEMS nutzt du zusätzlich die Batterie deines E-Autos. Das hilft besonders im Winter und über Nacht.",
      status: "plant Speicher, Auto und Haus gemeinsam",
      vorteileTitel: "Mehr aus deiner PV-Anlage und deinem Speicher",
      vorteileLead:
        "Wallbox, HEMS und Speicher arbeiten als ein System zusammen. Dein Auto wird dabei zum zusätzlichen Speicher für dein Haus.",
      vorteile: [
        {
          icon: "icon-pv",
          titel: "Eigenverbrauch steigern",
          text: "Deinen Solarstrom nutzt du selbst im Haus, statt ihn ins Netz zu verkaufen.",
        },
        {
          icon: "icon-haus",
          titel: "Unabhängiger werden",
          text: "Weniger abhängig von Strompreis und Netz, gerade in den Wintermonaten.",
        },
        {
          icon: "icon-haken",
          titel: "Sicher bei Stromausfall",
          text: "Dein Auto versorgt Licht und die wichtigsten Geräte, wenn der Strom ausfällt.",
        },
      ],
    },
  },
  {
    id: "medium",
    name: "Medium",
    infrastruktur: "PV-Anlage, mit oder ohne Wallbox, ohne Heimspeicher",
    kontakte: { mit: 312, ohne: 190 },
    mail: {
      betreffA: "Dein Solarstrom im Auto",
      betreffB: "Mach dein E-Auto zum Speicher für deine PV-Anlage",
      preheader: "Der nächste Schritt für deine PV-Anlage, ganz ohne Heimspeicher.",
      headline: "Dein Solarstrom im Auto und zurück ins Haus",
      absaetze: [
        "du hast schon eine PV-Anlage. Mit der bidirektionalen Wallbox ChargeLine BiDi und dem eyond HEMS wird dein E-Auto zum Speicher: Tagsüber lädst du Solarstrom, abends nutzt du ihn im Haus.",
        "Einen Heimspeicher brauchst du dafür nicht. Du startest mit dem, was du hast, und kannst später erweitern.",
        ANGEBOT_ABSATZ,
      ],
    },
    lp: {
      headline: "Dein Solarstrom im Auto und zurück ins Haus",
      lead: "Du hast schon eine PV-Anlage. Mit der ChargeLine BiDi und dem eyond HEMS wird dein E-Auto zum Speicher, auch ohne Heimspeicher.",
      status: "lenkt deinen Solarstrom ins Auto",
      vorteileTitel: "Der nächste Schritt für deine PV-Anlage",
      vorteileLead:
        "Du nutzt, was du schon hast. Dein Auto übernimmt die Rolle des Speichers.",
      vorteile: [
        {
          icon: "icon-pv",
          titel: "Solarstrom selbst nutzen",
          text: "Was deine PV-Anlage tagsüber erzeugt, lädst du ins Auto und nutzt es abends im Haus.",
        },
        {
          icon: "icon-haus",
          titel: "Einstieg ohne Speicher",
          text: "Dein Auto ist der Speicher. Du brauchst keinen zusätzlichen Heimspeicher.",
        },
        {
          icon: "icon-haken",
          titel: "Später ausbauen",
          text: "Wenn du willst, ergänzt du dein System später um einen Heimspeicher.",
        },
      ],
    },
  },
  {
    id: "cold",
    name: "Cold",
    infrastruktur: "Nur Wallbox oder noch nichts installiert",
    kontakte: { mit: 77, ohne: 104 },
    mail: {
      betreffA: "Deine Wallbox, bereit für morgen",
      betreffB: "Zu Hause laden und später mehr daraus machen",
      preheader: "Die bidirektionale Wallbox wächst mit deinem Zuhause.",
      headline: "Die Wallbox, die mit deinem Zuhause wächst",
      absaetze: [
        "du lädst dein E-Auto zu Hause oder planst es. Mit der bidirektionalen Wallbox ChargeLine BiDi bist du schon heute bereit, dein Auto später als Speicher zu nutzen.",
        "Mit dem eyond HEMS arbeiten Wallbox, Auto und Haus zusammen. Kommen später PV und Speicher dazu, ist dein System vorbereitet.",
        ANGEBOT_ABSATZ,
      ],
    },
    lp: {
      headline: "Die Wallbox, die mit deinem Zuhause wächst",
      lead: "Mit der bidirektionalen ChargeLine BiDi lädst du zu Hause und bist bereit, dein Auto später als Speicher zu nutzen. PV und Speicher kannst du jederzeit ergänzen.",
      status: "bereitet dein Zuhause auf bidirektionales Laden vor",
      vorteileTitel: "Ein guter Einstieg, der mitwächst",
      vorteileLead:
        "Du startest mit der Wallbox. Alles Weitere kommt, wenn es für dich passt.",
      vorteile: [
        {
          icon: "icon-haus",
          titel: "Einstieg mit der Wallbox",
          text: "Du lädst dein E-Auto bequem zu Hause, mit einem System statt Einzellösungen.",
        },
        {
          icon: "icon-haken",
          titel: "Bereit für bidirektionales Laden",
          text: "Die ChargeLine BiDi kann Strom aus dem Auto zurück ins Haus geben.",
        },
        {
          icon: "icon-pv",
          titel: "Erweiterbar",
          text: "PV-Anlage und Heimspeicher kannst du später ergänzen.",
        },
      ],
    },
  },
];

/** Folder Page: alle Screens liegen flach in pages/<ORDNER>/, verlinkt werden sie relativ. */
export const ORDNER = "eyondhome-waerme";
export const AUSWAHL = "index";
export const name = (s: SegmentId, sm: SmartMeter) => `${s}-${sm}-sm`;
export const datei = (n: string) => `${n}.html`;

/**
 * Ziel des Mail-CTA: Endkunden-Landingpage mit Konfigurator in der React-App (APP_URL).
 * Die 6 Landingpages dieses Ordners bleiben als Archiv erhalten.
 * `&amp;`, weil der Link direkt in ein href-Attribut geht.
 */
export const konfiguratorUrl = (app: string, s: SegmentId, sm: SmartMeter) =>
  `${app.replace(/\/+$/, "")}/eyond-home/?segment=${s}&amp;sm=${sm}`;
