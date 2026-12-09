/**
 * Texte des Konfigurators je Variante: `kunde` (Endkunden-Journey auf /eyond-home/) und `installateur` (Installateurportal,
 * der Installateur gibt die Daten seines Kunden ein). Alles, was beide Varianten zeigen, steht hier nebeneinander.
 * Bausteine, die es nur in einer Variante gibt (Tarif-Schritt, Kostenaufstellung, Übergabe an den Installateur bzw.
 * die Hardware-Empfehlung), behalten ihre Texte in der eigenen Komponente.
 */
export type Variante = 'kunde' | 'installateur';

type Frage = [titel: string, text: string];
type Option = [titel: string, text: string];
type GeraetFeld = 'pv' | 'speicher' | 'wp';

export interface KonfiguratorTexte {
  kopf: { titel: string; fuss: string };
  /** Tarif-Frage nur in der Kunden-Variante, mit dem spätesten Wechseltermin (z. B. „Juni 2027“). */
  fragen: Record<'house' | 'pv' | 'speicher' | 'wp' | 'auto' | 'hems', Frage> & { tarif?: (bis: string) => Frage };
  /** Überschrift der Tagessimulation im Ergebnis; nur die Installateur-Variante zeigt sie. */
  simulation?: Frage;
  zuhause: { plzHinweis: string; verbrauch: string; verbrauchHinweis: string; ohneStellplatz: string };
  pv: { optionen: Record<'ja' | 'plan' | 'nein', Option>; leistung: string; ohne: string };
  speicher: { optionen: Record<'ja' | 'nein', Option>; kapazitaet: string };
  wp: { optionen: Record<'ja' | 'nein', Option>; verbrauch: string };
  auto: {
    optionen: Record<'ja' | 'bald' | 'nein', Option>;
    /** Text vor und nach der fett gesetzten Lademenge. */
    ladung: [vor: string, nach: string];
    wallboxFrage: string;
    ohne: string;
  };
  hems: {
    optionen: Record<'ja' | 'nein', Option>;
    /** Pflichtfeld „Hersteller“ beim vorhandenen Energiemanager; `fehlt` steht nach „Weiter“ am leeren Feld. */
    titel: string; hinweis: string; label: string; fehlt: string;
    vorhanden: string;
  };
  geraet: {
    felder: Record<GeraetFeld, { titel: string; dein: string; label: string }>;
    /** Hinweis beim vorhandenen Gerät (Hersteller ist Pflicht). */
    hinweis: (dein: string) => string;
    /** Hinweis bei geplanter PV (Hersteller freiwillig). */
    hinweisGeplant: (dein: string) => string;
    /** Meldung am Feld nach „Weiter“ ohne Hersteller. */
    fehlt: string;
    kompatibel: (dein: string) => string;
    nichtKompatibel: string;
    unbekanntTitel: (name: string) => string;
    unbekannt: string;
  };
  fahrzeug: {
    hinweis: string; modellWaehlen: string; unterstuetzt: string; modellBald: string; modellPruefen: string; markeBald: (name: string) => string; markeNein: (name: string) => string;
  };
  /** „Sag mir Bescheid“ per E-Mail bei (noch) nicht unterstützten Fahrzeugen und Geräten. */
  benachrichtigung: boolean;
  vorschau: { titel: string; text: string; leer: string; fuss: string };
  setup: { titel: string; text: string; pruefungen: string };
  /** Dialog „Angaben anpassen“ im Ergebnis (components/konfigurator/AngabenAnpassen.tsx). */
  anpassen: { knopf: string; titel: string; text: string; passtNicht: string };
  alternativ: { tag: string; titel: string; text: string };
  /** `einspeisung`: Zeile zur Einspeisevergütung, mit dem Satz in ct/kWh. */
  annahmen: { titel: string; mitHems: string; einspeisung: (ct: string) => string; zusatz: string[] };
  druck: {
    titel: string; angaben: string; ergebnis: string; passtNicht: string; wallbox: string; tarifOptional: string;
    bald: (fahrzeug: string, status: string) => string; modellPruefen: string;
    pruefungen: string; recht: string; freifeld: string; qrLabel: string; qrText: string; aktion: string;
  };
  /** Texte der Prüfliste aus lib/konfigurator.ts (`pruefungen`). */
  pruefung: {
    stellplatzJa: string; pvOk: (name: string) => string; pvOffen: string; speicherOk: string; speicherOffen: string;
    wallbox: string; smartMeterJa: string; smartMeterMetrify: string; smartMeterSelbst: string;
    /** Nur Kunde ohne Tarifwechsel: kein Smart Meter nötig. */
    smartMeterOhneTarif?: string; hemsJa: (hersteller: string) => string; wpOk: string; wpOffen: string;
  };
}

const WALLBOX_HINWEIS = 'Zum Start klappt das mit ausgewählten Mercedes-Benz Modellen.';

export const TEXTE: Record<Variante, KonfiguratorTexte> = {
  kunde: {
    kopf: { titel: 'Dein Home-Check', fuss: 'Vorläufiger Check · Modellfreigaben und verbindliche Preise kommen von deinem Installateur' },
    fragen: {
      house: ['Wo steht dein Zuhause?', 'Postleitzahl, Stellplatz und Stromverbrauch: Daraus berechnen wir dein Potenzial und finden Partner in deiner Nähe.'],
      pv: ['Hast du eine PV-Anlage?', 'Sie liefert den Strom, den dein Auto tagsüber speichert und abends an dein Zuhause zurückgibt.'],
      speicher: ['Hast du einen Heimspeicher?', 'Ein vorhandener Speicher fließt in den Vergleich ein und kann einen zusätzlichen Bonus bringen.'],
      wp: ['Hast du eine Wärmepumpe?', 'Sie heizt mit Strom. Eine steuerbare Wärmepumpe bindet der eyond Energiemanager ein, dafür gibt es einen zusätzlichen Bonus.'],
      auto: ['Fährst du elektrisch?', 'Dein E-Auto speichert Sonnenstrom und versorgt damit abends dein Zuhause. So nutzt du mehr eigenen Strom.'],
      hems: ['Hast du schon einen Energiemanager?', 'Ein Energiemanager (HEMS) steuert PV-Anlage, Speicher und Geräte gemeinsam. Damit vergleichen wir fair mit deinem heutigen Setup.'],
      tarif: (bis) => [`Kannst du deinen Stromtarif bis ${bis} wechseln?`, 'eyond Home ist auf den eyond Home Stromtarif ausgelegt. Erst mit ihm bekommst du den Bonus und damit den vollen Nutzen. Wechseln kannst du innerhalb der nächsten sechs Monate.'],
    },
    zuhause: {
      plzHinweis: 'Für regionale Tarifpreise und Partnerbetriebe in deiner Nähe.',
      verbrauch: 'Stromverbrauch deines Haushalts ohne E-Auto und Wärmepumpe',
      verbrauchHinweis: 'Die Personenzahl setzt einen typischen Wert. Mit dem Regler passt du ihn an deine Jahresabrechnung an.',
      ohneStellplatz: 'Für eine Wallbox braucht es einen festen Stellplatz. Du kannst trotzdem weitermachen: Am Ende zeigen wir dir passende Alternativen.',
    },
    pv: {
      optionen: {
        ja: ['In Betrieb', 'Die Anlage erzeugt bereits Strom'],
        plan: ['In Planung', 'Wir rechnen ab Inbetriebnahme'],
        nein: ['Keine PV-Anlage', 'Wir zeigen dir Alternativen'],
      },
      leistung: 'Leistung deiner PV-Anlage',
      ohne: 'Ohne PV-Anlage fehlt der eigene Strom, den dein Auto speichern kann. Du kannst trotzdem weitermachen: Am Ende zeigen wir dir passende Alternativen.',
    },
    speicher: {
      optionen: { ja: ['Ja, vorhanden', 'Batterie für den Abend'], nein: ['Nein', 'Dein Auto kann diese Rolle übernehmen'] },
      kapazitaet: 'Kapazität deines Heimspeichers',
    },
    wp: {
      optionen: { ja: ['Ja, vorhanden', 'Heizt dein Zuhause mit Strom'], nein: ['Nein', 'Keine Wärmepumpe im Haus'] },
      verbrauch: 'Strombedarf deiner Wärmepumpe pro Jahr',
    },
    auto: {
      optionen: {
        ja: ['Ich fahre elektrisch', 'Mit deinem aktuellen Fahrzeug rechnen'],
        bald: ['E-Auto ist geplant', 'Mit deinem künftigen Fahrzeug rechnen'],
        nein: ['Kein E-Auto', 'Wir zeigen dir Alternativen'],
      },
      ladung: ['Dein Auto lädt rund ', ' pro Jahr zu Hause.'],
      wallboxFrage: 'Hast du schon eine Wallbox?',
      ohne: 'Ohne E-Auto fehlt der Speicher auf Rädern. Mach trotzdem weiter: Am Ende zeigen wir dir passende Alternativen.',
    },
    hems: {
      optionen: { ja: ['Ja, vorhanden', 'Ein System steuert schon PV, Speicher oder Geräte'], nein: ['Nein', 'Das übernimmt der eyond Energiemanager'] },
      titel: 'Hersteller deines Energiemanagers',
      hinweis: 'Du findest ihn in der App deines Energiemanagers oder auf dem Typenschild am Gerät.',
      label: 'Hersteller, dein Energiemanager',
      fehlt: 'Bitte gib den Hersteller deines Energiemanagers an.',
      vorhanden: 'Ein vorhandener Energiemanager optimiert vielleicht schon. Das berücksichtigen wir im Vergleich. Ob er ersetzt oder eingebunden wird, klärt dein Installateur.',
    },
    geraet: {
      felder: {
        pv: { titel: 'Hersteller deines Wechselrichters', dein: 'dein Wechselrichter', label: 'Hersteller, dein Wechselrichter' },
        speicher: { titel: 'Hersteller deines Heimspeichers', dein: 'dein Heimspeicher', label: 'Hersteller, dein Heimspeicher' },
        wp: { titel: 'Hersteller deiner Wärmepumpe', dein: 'deine Wärmepumpe', label: 'Hersteller, deine Wärmepumpe' },
      },
      hinweis: (dein) => `Wir prüfen, ob ${dein} mit dem eyond Energiemanager zusammenarbeitet. Den Hersteller findest du auf dem Typenschild am Gerät.`,
      hinweisGeplant: (dein) => `Steht der Hersteller schon fest? Dann prüfen wir, ob ${dein} mit dem eyond Energiemanager zusammenarbeitet.`,
      fehlt: 'Bitte gib den Hersteller an.',
      kompatibel: (dein) => `Laut Herstellerangaben arbeitet ${dein} mit dem eyond Energiemanager zusammen. Das genaue Modell bestätigt dein Installateur.`,
      nichtKompatibel: 'Dein Installateur zeigt dir beim Installationscheck, welche Möglichkeiten es gibt.',
      unbekanntTitel: (name) => `${name} prüfen wir für dich.`,
      unbekannt: 'Dieser Hersteller ist noch nicht in unserer Liste. Du kannst trotzdem weitermachen: Dein Installateur klärt die Kompatibilität beim Installationscheck.',
    },
    fahrzeug: {
      hinweis: `Dein Auto wird zum Stromspeicher für dein Zuhause, wenn es Strom zurückgeben kann. ${WALLBOX_HINWEIS}`,
      modellWaehlen: 'Wähle dein Modell aus der Liste.',
      unterstuetzt: 'Dein Auto kann Strom an dein Zuhause zurückgeben.',
      modellBald: 'Für dieses Modell folgt die Freigabe zum Laden in beide Richtungen in Kürze. Wir rechnen dein Potenzial schon jetzt.',
      modellPruefen: 'Ob dein Modell Strom ans Haus zurückgeben kann, prüfen wir mit dir. Wir rechnen vorerst mit den Werten der freigegebenen Modelle.',
      markeBald: (name) => `Für ${name} ist das Laden in beide Richtungen bald verfügbar. Wir zeigen dir schon jetzt, was mit deinem Auto möglich wird.`,
      markeNein: (name) => `Für ${name} können wir das Laden in beide Richtungen noch nicht anbieten. Mach trotzdem weiter: Am Ende zeigen wir dir passende Alternativen.`,
    },
    benachrichtigung: true,
    vorschau: { titel: 'Dein Zuhause', text: 'Deine Angaben, Schritt für Schritt.', leer: 'Mit deinen Antworten entsteht hier dein Setup.', fuss: 'Hersteller und Modelle bestätigt dein Installateur.' },
    setup: { titel: 'Dein Setup', text: 'Passe deine Angaben direkt hier an. Das Ergebnis rechnet sofort neu.', pruefungen: 'Was dein Installateur noch prüft' },
    anpassen: { knopf: 'Angaben anpassen', titel: 'Angaben anpassen', text: 'Ändere deine Angaben und sieh sofort, was sich an deinem Ergebnis ändert.', passtNicht: 'Mit diesen Angaben passt bidirektionales Laden noch nicht.' },
    alternativ: {
      tag: 'Dein Ergebnis',
      titel: 'Für dein Zuhause gibt es einen anderen Weg.',
      text: 'Dass dein Auto Strom ans Haus zurückgibt, klappt bei dir gerade noch nicht. Wir lassen dich damit nicht allein: Hier siehst du, was fehlt und welche Angebote zu dir passen.',
    },
    annahmen: {
      titel: 'So haben wir gerechnet', mitHems: ', inklusive deines Energiemanagers', zusatz: [],
      einspeisung: () => 'Deine EEG-Einspeisevergütung bekommst du weiter. In Stromkosten und Ersparnis ist sie nicht eingerechnet.',
    },
    druck: {
      titel: 'eyond Home – dein Home-Check',
      angaben: 'Deine Angaben',
      ergebnis: 'Dein Ergebnis',
      passtNicht: 'Dass dein Auto Strom ans Haus zurückgibt, klappt bei dir gerade noch nicht. Das fehlt:',
      wallbox: 'Lädt dein Auto bidirektional und holt Strom zurück ins Haus',
      tarifOptional: 'Für den vollen Nutzen von eyond Home, Wechsel in den nächsten sechs Monaten',
      bald: (fahrzeug, status) => `${fahrzeug}: ${status}. Die Rückgabe von Strom ans Haus wird für dein Fahrzeug in Kürze freigegeben. Die Werte zeigen dein Potenzial ab Freigabe.`,
      modellPruefen: 'Dein Modell prüfen wir noch. Die Werte zeigen das Potenzial eines freigegebenen Modells.',
      pruefungen: 'Was dein Installateur noch prüft',
      recht: 'Vorläufige Modellrechnung, kein Kauf- oder Ersparnisversprechen. Alle Preise sind unverbindliche Preisempfehlungen ohne Installation. Hinzu kommen die Installation der Wallbox und mögliche Umbauten am Zählerschrank. Modellfreigaben und den verbindlichen Preis nennt dein Installateur nach dem Installationscheck.',
      freifeld: 'Dein Installateur',
      qrLabel: 'QR-Code zu deiner Konfiguration',
      qrText: 'Code scannen und deine Konfiguration online öffnen',
      aktion: 'Zum Mitnehmen oder für das Angebot deines Installateurs. Mit QR-Code zu deiner Konfiguration.',
    },
    pruefung: {
      stellplatzJa: 'Eigener Stellplatz angegeben. Hausanschluss und Zählerschrank prüft dein Installateur vor Ort.',
      pvOk: (name) => `${name}: laut unserer Geräteliste kompatibel. Das Modell bestätigt dein Installateur.`,
      pvOffen: 'Wechselrichter noch offen. Dein Installateur prüft Modell und Anbindung.',
      speicherOk: 'Laut Geräteliste steuerbar. Modell und Bonusberechtigung bestätigt dein Installateur.',
      speicherOffen: 'Modell offen. Steuerbarkeit und Speicherbonus klärt dein Installateur.',
      wallbox: 'ChargeLine BiDi vorgesehen. Montageort und Leitungsweg prüft dein Installateur.',
      smartMeterJa: 'Vorhanden. Dein Installateur prüft, ob es deinen Verbrauch viertelstündlich misst. Das ist Voraussetzung für den vollen Bonus.',
      smartMeterMetrify: 'Einbau über Metrify geplant. Bis zur Aktivierung ist der Bonus noch offen.',
      smartMeterSelbst: 'Einbau organisierst du selbst. Bis der Smart Meter läuft, ist der Bonus noch offen.',
      smartMeterOhneTarif: 'Nicht nötig ohne Tarifwechsel. Erst der eyond Home Stromtarif braucht einen Smart Meter.',
      hemsJa: (hersteller) => `Vorhandener Energiemanager${hersteller ? ` (${hersteller})` : ''} im heutigen Vergleich berücksichtigt. Übernahme oder Austausch klärt dein Installateur.`,
      wpOk: 'Laut Geräteliste steuerbar. Bonusberechtigung bestätigt dein Installateur.',
      wpOffen: 'Modell offen. Steuerbarkeit und Bonus klärt dein Installateur.',
    },
  },

  installateur: {
    kopf: { titel: 'Kompatibilitäts-Check für deinen Kunden', fuss: 'Vorläufiger Check · Modellfreigabe und verbindliches Angebot kommen von dir' },
    fragen: {
      house: ['Wo steht das Haus deines Kunden?', 'Postleitzahl, Stellplatz und Stromverbrauch: Daraus rechnen wir das Potenzial.'],
      pv: ['Hat dein Kunde eine PV-Anlage?', 'Sie liefert den Strom, den das Auto tagsüber speichert und abends ans Haus zurückgibt.'],
      speicher: ['Hat dein Kunde einen Heimspeicher?', 'Ein vorhandener Speicher fließt in den Vergleich ein. Ist er steuerbar, bindet ihn der eyond Energiemanager ein.'],
      wp: ['Hat dein Kunde eine Wärmepumpe?', 'Ist sie steuerbar, bindet sie der eyond Energiemanager ein. Ihr Strombedarf fließt in den Vergleich ein.'],
      auto: ['Welches Fahrzeug fährt dein Kunde?', 'Das E-Auto speichert PV-Strom und versorgt abends das Haus. Vorhanden oder geplant, beides geht.'],
      hems: ['Hat dein Kunde schon einen Energiemanager?', 'Ein vorhandenes HEMS berücksichtigen wir im Vergleich. Mit dem Hersteller siehst du vorab, was du ersetzt oder einbindest.'],
    },
    simulation: ['Ein Tag mit eyond Home', 'So arbeiten PV-Anlage, Auto und Energiemanager an einem Tag bei deinem Kunden zusammen.'],
    zuhause: {
      plzHinweis: 'Postleitzahl des Kunden, für die regionale Zuordnung.',
      verbrauch: 'Stromverbrauch des Haushalts',
      verbrauchHinweis: 'Nur Haushaltsstrom, ohne E-Auto und Wärmepumpe. Die Personenzahl setzt einen typischen Wert. Mit dem Regler stellst du den Wert aus der Jahresabrechnung des Kunden ein.',
      ohneStellplatz: 'Für eine Wallbox braucht es einen festen Stellplatz. Du kannst trotzdem weitermachen: Am Ende siehst du, was dem Kunden fehlt.',
    },
    pv: {
      optionen: {
        ja: ['In Betrieb', 'Die Anlage erzeugt bereits Strom'],
        plan: ['In Planung', 'Wir rechnen ab Inbetriebnahme'],
        nein: ['Keine PV-Anlage', 'Am Ende siehst du, was fehlt'],
      },
      leistung: 'Leistung der PV-Anlage',
      ohne: 'Ohne PV-Anlage fehlt der eigene Strom, den das Auto speichern kann. Du kannst trotzdem weitermachen: Am Ende siehst du, was dem Kunden fehlt.',
    },
    speicher: {
      optionen: { ja: ['Ja, vorhanden', 'Batterie für den Abend'], nein: ['Nein', 'Das Auto kann diese Rolle übernehmen'] },
      kapazitaet: 'Kapazität des Heimspeichers',
    },
    wp: {
      optionen: { ja: ['Ja, vorhanden', 'Heizt das Haus mit Strom'], nein: ['Nein', 'Keine Wärmepumpe im Haus'] },
      verbrauch: 'Strombedarf der Wärmepumpe pro Jahr',
    },
    auto: {
      optionen: {
        ja: ['E-Auto vorhanden', 'Mit dem aktuellen Fahrzeug rechnen'],
        bald: ['E-Auto ist geplant', 'Mit dem künftigen Fahrzeug rechnen'],
        nein: ['Kein E-Auto', 'Am Ende siehst du, was fehlt'],
      },
      ladung: ['Das Auto lädt rund ', ' pro Jahr zu Hause.'],
      wallboxFrage: 'Hat dein Kunde schon eine Wallbox?',
      ohne: 'Ohne E-Auto fehlt der Speicher auf Rädern. Mach trotzdem weiter: Am Ende siehst du, was dem Kunden fehlt.',
    },
    hems: {
      optionen: { ja: ['Ja, vorhanden', 'Ein System steuert schon PV, Speicher oder Geräte'], nein: ['Nein', 'Der eyond Energiemanager kommt neu dazu'] },
      titel: 'Hersteller des Energiemanagers',
      hinweis: 'Den Hersteller findest du in der App des Systems oder auf dem Typenschild.',
      label: 'Hersteller des Energiemanagers',
      fehlt: 'Gib den Hersteller des Energiemanagers an.',
      vorhanden: 'Ein vorhandener Energiemanager optimiert vielleicht schon. Das berücksichtigen wir im Vergleich. Ob du ihn ersetzt oder einbindest, klärst du vor Ort.',
    },
    geraet: {
      felder: {
        pv: { titel: 'Hersteller des Wechselrichters', dein: 'der Wechselrichter deines Kunden', label: 'Hersteller des Wechselrichters' },
        speicher: { titel: 'Hersteller des Heimspeichers', dein: 'der Heimspeicher deines Kunden', label: 'Hersteller des Heimspeichers' },
        wp: { titel: 'Hersteller der Wärmepumpe', dein: 'die Wärmepumpe deines Kunden', label: 'Hersteller der Wärmepumpe' },
      },
      hinweis: (dein) => `Wir prüfen, ob ${dein} mit dem eyond Energiemanager zusammenarbeitet. Den Hersteller findest du auf dem Typenschild.`,
      hinweisGeplant: (dein) => `Steht der Hersteller schon fest? Dann prüfen wir, ob ${dein} mit dem eyond Energiemanager zusammenarbeitet.`,
      fehlt: 'Gib den Hersteller an.',
      kompatibel: (dein) => `Laut Herstellerangaben arbeitet ${dein} mit dem eyond Energiemanager zusammen. Die Modellfreigabe bestätigst du.`,
      nichtKompatibel: 'Klär beim Installationscheck, welche Alternativen es für deinen Kunden gibt.',
      unbekanntTitel: (name) => `${name} steht noch nicht in unserer Liste.`,
      unbekannt: 'Du kannst trotzdem weitermachen: Die Kompatibilität prüfst du vor Ort.',
    },
    fahrzeug: {
      hinweis: `Das Auto wird zum Stromspeicher fürs Haus, wenn es Strom zurückgeben kann. ${WALLBOX_HINWEIS}`,
      modellWaehlen: 'Wähle das Modell aus der Liste.',
      unterstuetzt: 'Das Auto kann Strom ans Haus zurückgeben.',
      modellBald: 'Für dieses Modell folgt die Freigabe zum Laden in beide Richtungen in Kürze. Wir rechnen das Potenzial schon jetzt.',
      modellPruefen: 'Ob dieses Modell Strom ans Haus zurückgeben kann, ist noch offen. Wir rechnen vorerst mit den Werten der freigegebenen Modelle.',
      markeBald: (name) => `Für ${name} ist das Laden in beide Richtungen bald verfügbar. Du siehst schon jetzt, was mit dem Auto möglich wird.`,
      markeNein: (name) => `Für ${name} können wir das Laden in beide Richtungen noch nicht anbieten. Mach trotzdem weiter: Am Ende siehst du, was dem Kunden fehlt.`,
    },
    benachrichtigung: false,
    vorschau: { titel: 'Haus deines Kunden', text: 'Die Angaben, Schritt für Schritt.', leer: 'Mit den Angaben entsteht hier das Setup.', fuss: 'Hersteller und Modelle bestätigst du vor Ort.' },
    setup: { titel: 'Angaben zum Kunden', text: 'Pass die Angaben direkt hier an. Die Empfehlung rechnet sofort neu.', pruefungen: 'Das prüfst du vor Ort' },
    anpassen: { knopf: 'Angaben anpassen', titel: 'Angaben zum Kunden anpassen', text: 'Ändere die Angaben und sieh sofort, was sich an den Richtwerten ändert.', passtNicht: 'Mit diesen Angaben passt bidirektionales Laden bei diesem Kunden noch nicht.' },
    alternativ: {
      tag: 'Ergebnis',
      titel: 'Bidirektionales Laden passt bei diesem Kunden noch nicht.',
      text: 'Mit diesen Angaben kann das Auto noch keinen Strom ans Haus zurückgeben. Hier siehst du, was fehlt.',
    },
    annahmen: {
      titel: 'So ist gerechnet',
      mitHems: ', inklusive des vorhandenen Energiemanagers',
      einspeisung: (ct) => `Vergütung für eingespeisten Strom: ${ct} ct/kWh.`,
      zusatz: ['Tarif: Standardwerte statt Kundendaten. Bisheriges Setup mit Grundversorgung als Annahme, Smart Meter über Metrify. Option 1 ohne Tarifwechsel, Option 2 zusätzlich mit eyond Stromtarif und Bonus ab dem spätesten Wechseltermin.'],
    },
    druck: {
      titel: 'eyond Home – Kompatibilitäts-Check für deinen Kunden',
      angaben: 'Angaben zum Kunden',
      ergebnis: 'Empfehlung',
      passtNicht: 'Mit diesen Angaben kann das Auto noch keinen Strom ans Haus zurückgeben. Das fehlt:',
      wallbox: 'Lädt das Auto und holt Strom zurück ins Haus',
      tarifOptional: 'Optional, nicht Teil der Empfehlung',
      bald: (fahrzeug, status) => `${fahrzeug}: ${status}. Die Rückgabe von Strom ans Haus wird für dieses Fahrzeug in Kürze freigegeben. Die Werte zeigen das Potenzial ab Freigabe.`,
      modellPruefen: 'Das Fahrzeugmodell ist noch nicht freigegeben. Die Werte zeigen das Potenzial eines freigegebenen Modells.',
      pruefungen: 'Das prüfst du vor Ort',
      recht: 'Vorläufige Modellrechnung gegenüber Grundversorgung als Annahme, kein Kauf- oder Ersparnisversprechen. Alle Preise sind unverbindliche Preisempfehlungen ohne Installation. Hinzu kommen die Installation der Wallbox und mögliche Umbauten am Zählerschrank. Modellfreigabe und verbindliches Angebot folgen nach dem Installationscheck.',
      freifeld: 'Betrieb / Stempel',
      qrLabel: 'QR-Code zur Konfiguration für den Kunden',
      qrText: 'Für den Kunden: Code scannen und die Konfiguration online öffnen',
      aktion: 'Eingaben und Empfehlung auf einer Seite, zum Mitgeben oder als Anlage zu deinem Angebot. Der QR-Code öffnet die Konfiguration für deinen Kunden.',
    },
    pruefung: {
      stellplatzJa: 'Eigener Stellplatz angegeben. Hausanschluss und Zählerschrank prüfst du vor Ort.',
      pvOk: (name) => `${name}: laut unserer Geräteliste kompatibel. Das Modell bestätigst du vor Ort.`,
      pvOffen: 'Wechselrichter noch offen. Modell und Anbindung prüfst du vor Ort.',
      speicherOk: 'Laut Geräteliste steuerbar. Modell und Bonusberechtigung bestätigst du vor Ort.',
      speicherOffen: 'Modell offen. Steuerbarkeit und Speicherbonus klärst du vor Ort.',
      wallbox: 'ChargeLine BiDi vorgesehen. Montageort und Leitungsweg prüfst du vor Ort.',
      smartMeterJa: 'Vorhanden. Prüf, ob es den Verbrauch viertelstündlich misst. Das ist Voraussetzung für den vollen Bonus.',
      smartMeterMetrify: 'Mit Einbau über Metrify gerechnet (Standardwert). Klär vor Ort, ob schon ein Smart Meter verbaut ist.',
      smartMeterSelbst: 'Einbau organisiert dein Kunde selbst. Klär vor Ort, wann der Smart Meter kommt.',
      hemsJa: (hersteller) => `Vorhandener Energiemanager${hersteller ? ` (${hersteller})` : ''} im heutigen Vergleich berücksichtigt. Übernahme oder Austausch klärst du vor Ort.`,
      wpOk: 'Laut Geräteliste steuerbar. Bonusberechtigung bestätigst du vor Ort.',
      wpOffen: 'Modell offen. Steuerbarkeit und Bonus klärst du vor Ort.',
    },
  },
};
