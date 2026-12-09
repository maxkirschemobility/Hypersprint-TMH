export type Gruppe = 'endkunde' | 'installateur';

export interface Station {
  id: string;
  titel: string;
  link: string;
  aufgabe: string;
  fragen: string[];
  dauerMin: number;
}

export interface Strecke {
  titel: string;
  einstieg: string;
  stationen: Station[];
}

/** Fragen prüft das Validation Lab bis Do 16:00. Änderungen nur hier. */
export const STRECKEN: Record<Gruppe, Strecke> = {
  endkunde: {
    titel: 'Endkunde',
    einstieg:
      'Ziel: 40 Minuten. Die Testperson denkt laut. Du greifst nicht ein und beantwortest Fragen zum Produkt erst am Ende.',
    stationen: [
      {
        id: 'segment',
        titel: 'Zielgruppe wählen',
        link: '/eyondhome-waerme/index.html',
        aufgabe: 'Wähle das Segment passend zum Haus der Testperson und öffne die Seite mit ihr gemeinsam.',
        fragen: ['Findest du dich in dieser Auswahl wieder?'],
        dauerMin: 3,
      },
      {
        id: 'newsletter',
        titel: 'Newsletter lesen',
        link: '/eyondhome-waerme/index.html',
        aufgabe: 'Bitte die Testperson, den Newsletter so zu lesen, wie sie es im Postfach tun würde.',
        fragen: ['Würdest du klicken, und warum?'],
        dauerMin: 5,
      },
      {
        id: 'landingpage',
        titel: 'Landingpage mit Konfigurator',
        link: '/eyond-home/?segment=hot&sm=mit',
        aufgabe:
          'Die Testperson kommt über den Button im Newsletter auf die Landingpage und schaut sie sich an, ohne dass du etwas erklärst. Dann: „Rechne dein Zuhause durch.“ Sie geht den Konfigurator mit ihren eigenen Werten durch und schaut sich im Ergebnis Simulation und „Schritt für Schritt“ an. Zum Schluss liest sie im Ergebnis den Abschnitt „So geht es weiter“ und entscheidet, ob sie ihren Installateur anfragt.',
        fragen: [
          'Was ist das Angebot in einem Satz?',
          'Verstehst du, was eyond Home dich kostet und bringt?',
          'Was hilft dir mehr: die Simulation oder „Schritt für Schritt“?',
          'Ist dir jetzt klarer, was Bidi bringt?',
          'Hast du Bedenken, dass dein Auto mehr macht, als dein Haus zu versorgen?',
          'Hast du das Angebot im Ergebnis verstanden, und was passiert nach „So geht es weiter“?',
          'Würdest du hier deinen Installateur anfragen?',
          'Wo hast du gezögert oder warst unsicher?',
        ],
        dauerMin: 20,
      },
      {
        id: 'kundenlink',
        titel: 'Kunden-Link vom Installateur',
        link: '/zeitraffer/?fuer=kunde&saison=winter&auto=weg&ab=7&zu=17&ziel=80&min=30',
        aufgabe: 'Gib der Testperson den Link aufs eigene Handy (QR-Code im Zeitraffer über „Für den Kunden mitgeben“). Stell dir vor, der Installateur war gestern da. Am Ende tippt sie auf „Angebot für mein Haus anfragen“ und landet im Konfigurator.',
        fragen: ['Was sagt dir diese Seite über deinen Tag mit Bidi?', 'Würdest du hier ein Angebot für dein Haus anfragen?'],
        dauerMin: 5,
      },
      {
        id: 'abschluss',
        titel: 'Abschluss',
        link: '/feedback/',
        aufgabe: 'Stelle die Abschlussfragen und halte die Antworten im Feedback-Modus fest.',
        fragen: ['Würdest du eine Anfrage stellen?', 'Was hält dich ab?', 'Würdest du lieber einmal zahlen oder monatlich, und dafür entfällt die Stromrechnung?'],
        dauerMin: 7,
      },
    ],
  },
  installateur: {
    titel: 'Installateur',
    einstieg:
      'Ziel: 40 Minuten. Bitte die Testperson, wie bei einem echten Kunden zu arbeiten. Eine echte Anlage der Testperson macht den Kompatibilitäts-Check aussagekräftig.',
    stationen: [
      {
        id: 'landingpage',
        titel: 'Installateur-Landingpage',
        link: '/eyond-home/installateur/',
        aufgabe: 'Die Testperson liest die Seite für Installateure, ohne dass du etwas erklärst.',
        fragen: ['Warum sollte dein Betrieb mitmachen?'],
        dauerMin: 7,
      },
      {
        id: 'partner-app',
        titel: 'Installateur-Portal',
        link: '/partner/#einladung',
        aufgabe: 'Von „Partner werden“ über die Anmeldung bis zu den Leads. Ohne Anmeldung ist kein Bereich sichtbar. Die Moderations-Hilfe mit Testfragen und Direktlinks steht eingeklappt am Seitenende.',
        fragen: ['Was ist dir an dieser Stelle unklar?', 'Würdest du dich so anmelden?', 'Wie viele Minuten Schulung sind für dich okay, bevor du Leads bekommst?'],
        dauerMin: 12,
      },
      {
        id: 'kompatibilitaet',
        titel: 'Kompatibilitäts-Check',
        link: '/partner/#kompatibilitaet',
        aufgabe: 'Der Check liegt im Partnerbereich hinter der Anmeldung: Die Testperson meldet sich erst an (falls noch nicht geschehen), danach öffnet sich der Check. Dort prüft sie eine echte Anlage aus ihrem Alltag.',
        fragen: ['Passt das Ergebnis zu deiner Erfahrung?'],
        dauerMin: 7,
      },
      {
        id: 'zeitraffer',
        titel: 'Zeitraffer als Kundentermin',
        link: '/zeitraffer/',
        aufgabe: 'Die Testperson spielt den Kundentermin durch und zeigt den Zeitraffer, als säße der Kunde am Tisch. Zum Schluss gibt sie dem Kunden über „Für den Kunden mitgeben“ den Link per QR-Code mit.',
        fragen: ['Würdest du das beim Kunden zeigen?', 'Welche Einwände von Kund:innen kannst du heute nicht gut beantworten?', 'Würdest du dem Kunden diesen Link dalassen, und was müsste noch drinstehen?'],
        dauerMin: 10,
      },
      {
        id: 'abschluss',
        titel: 'Abschluss',
        link: '/feedback/',
        aufgabe: 'Stelle die Abschlussfrage und halte die Antworten im Feedback-Modus fest.',
        fragen: ['Was fehlt dir, um das erste Bidi-Projekt zu verkaufen?', 'Wen rufst du an, wenn vor Ort etwas nicht klappt, und wie schnell muss jemand antworten?'],
        dauerMin: 6,
      },
    ],
  },
};
