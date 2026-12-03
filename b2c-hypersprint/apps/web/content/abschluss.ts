import type { AbschlussArt } from '../lib/abschluss';

/** Texte des Abschlussbildschirms im Endkunden-Konfigurator (components/konfigurator/Abschluss.tsx). Nur Kunden-Variante. */
export const ABSCHLUSS = {
  marke: { find: 'Anfrage gesendet', send: 'Check gesendet' } satisfies Record<AbschlussArt, string>,
  titel: 'Danke, dass du dich für eyond Home entschieden hast!',
  unterzeile: (art: AbschlussArt, vorname: string, email = '') => {
    const gruss = vorname ? `Schön, dass du dabei bist, ${vorname}.` : 'Schön, dass du dabei bist.';
    if (art === 'find') return `${gruss} Deine Anfrage ist angekommen und geht an einen eyond Partnerbetrieb aus deiner Region.`;
    const kontakt = email ? ` Er meldet sich bei dir unter ${email}.` : '';
    return `${gruss} Dein Home-Check ist auf dem Weg zu deinem Installateur.${kontakt}`;
  },
  schritteTitel: 'So geht es jetzt weiter',
  schritte: {
    find: [
      ['Partnerbetrieb meldet sich', 'Ein Partnerbetrieb aus deiner Region meldet sich in den nächsten Tagen bei dir.'],
      ['Installationscheck und Angebot', 'Gemeinsam prüft ihr vor Ort deine Anlage (Installationscheck) und du bekommst dein verbindliches Angebot.'],
      ['Los geht’s mit der App', 'Nach der Installation startest du mit der eyond home App.'],
    ],
    send: [
      ['Dein Installateur meldet sich', 'Dein Installateur bekommt deinen Home-Check und meldet sich in den nächsten Tagen bei dir.'],
      ['Installationscheck und Angebot', 'Gemeinsam prüft ihr vor Ort deine Anlage (Installationscheck) und du bekommst dein verbindliches Angebot.'],
      ['Los geht’s mit der App', 'Nach der Installation startest du mit der eyond home App.'],
    ],
  } satisfies Record<AbschlussArt, [titel: string, text: string][]>,
  setupTitel: 'Dein gewähltes Setup',
  paket: 'ChargeLine BiDi und eyond Energiemanager',
  ersparnis: (betrag: string) => `Rund ${betrag} € weniger Stromkosten pro Jahr`,
  prototyp: 'Im Prototyp wird keine E-Mail verschickt.',
  zurueck: 'Zurück zum Ergebnis',
  start: 'Zur Startseite',
  bild: '/eyond-home/frau-wallbox.jpg',
} as const;
