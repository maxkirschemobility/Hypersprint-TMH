import type { TourSchritt } from '../../lib/tour';
import { BETRIEB } from './onboarding';

/** Texte der Onboarding-Tour im Installateur-Portal (Logik: `lib/tour.ts`). Kurz und handwerkertauglich. */
export const TOUR = {
  beschriftung: 'Kurze Tour durch das Portal',
  weiter: 'Weiter',
  zurueck: 'Zurück',
  ueberspringen: 'Überspringen',
  fertig: 'Los geht’s',
  erneut: 'Tour erneut starten',
  /** Ohne Seitenleiste (Tablet/Handy) nennt die Karte den Bereich im Menü. */
  ort: 'Im Menü (☰) unter',
};

export const TOUR_SCHRITTE: readonly TourSchritt[] = [
  { id: 'willkommen', ziele: [], titel: `Willkommen im Portal, ${BETRIEB.vorname}`,
    text: 'In einer Minute zeigen wir dir, wo du was findest. Du kannst die Tour jederzeit überspringen.' },
  { id: 'navigation', ziele: ['navigation'], titel: 'Alle Bereiche im Menü',
    text: 'Links findest du alle Bereiche: oben die Übersicht und „So läuft’s“, darunter Kunden & Projekte.',
    textOhneLeiste: 'Im Menü (☰) oben links findest du alle Bereiche: oben die Übersicht und „So läuft’s“, darunter Kunden & Projekte.' },
  { id: 'so-laeufts', ziele: ['prozesse'], titel: 'So läuft’s',
    text: 'Hier siehst du Schritt für Schritt, wie Leads, Angebote, Inbetriebnahme und Support ablaufen und wie du jeweils informiert wirst.' },
  { id: 'leads', ziele: ['leads'], titel: 'Leads',
    text: 'Hier landen Anfragen aus eyond Home in deiner Nähe. Nimm sie an oder gib sie ab. Eigene Kunden legst du über „Kunden einbringen“ an.' },
  { id: 'kompatibilitaet', ziele: ['kompatibilitaet'], titel: 'Kompatibilitäts-Check',
    text: 'Prüf vor dem Kundentermin, ob die Anlage deines Kunden passt. Du bekommst eine Hardware-Empfehlung und speicherst alles als PDF fürs Angebot.' },
  { id: 'kundentermin', ziele: ['kundentermin'], titel: 'Kundentermin',
    text: 'Beim Kunden zeigst du mit dem Zeitraffer in einer Minute, was Bidi ihm bringt, und schickst ihm den Tag als Link.' },
  { id: 'inbetriebnahme', ziele: ['inbetriebnahme'], titel: 'Inbetriebnahme',
    text: 'Nach dem Einbau trägst du Seriennummern ein und hakst das Protokoll ab. Dann muss der Support später nicht nachfragen.' },
  { id: 'konto', ziele: ['konto'], titel: 'Profil, Hilfe und Tour',
    text: 'Oben rechts unter deinem Namen findest du dein Profil, die Hilfe und diese Tour. Hakt es auf der Baustelle, erreichst du uns über „Hilfe“ im Menü, auf Wunsch auch einen Technik-Coach.' },
];
