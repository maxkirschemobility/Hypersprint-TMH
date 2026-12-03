/**
 * Inhalte der Bestellstrecke (/bestellung/) aus dem Umsetzungspaket „Endkunden Wärme-Segmente“
 * (Customer Journey, Entwurf 02.12.2026), Abschnitt „Abschlussstrecke“. Installateure sind MOCK.
 */
import type { Schritt } from '../lib/bestellung';
import { KONDITIONEN } from '../lib/konditionen';

/** Text der Status-Pille „Energy Manager aktiv“ je Schritt der Bestellstrecke. */
export const STATUS: Record<Schritt, string> = {
  plz: 'sucht Partnerbetriebe in deiner Nähe',
  objekt: 'merkt sich deinen Einbauort',
  fotos: 'bereitet das Briefing für deinen Installateur vor',
  check: 'prüft, was zu deinem Haus passt',
  angebot: 'hat deine Empfehlung zusammengestellt',
  simulation: 'rechnet mit deinen Angaben',
  installateur: 'sortiert nach Nähe und Erfahrung',
  kontakt: 'bereitet deine Anfrage vor',
  danke: 'hat deine Anfrage übergeben',
};

export interface Partner {
  id: string;
  name: string;
  km: number;
  premium: boolean;
  kompetenzen: string[];
}

/** Beispielbetriebe, keine echten Partner. Reaktionszeit ist eine Annahme aus der Spec. */
export const PARTNER_MOCK: Partner[] = [
  { id: 'p1', name: 'Elektro Kranz GmbH', km: 4, premium: true, kompetenzen: ['PV', 'Speicher', 'Wallbox'] },
  { id: 'p2', name: 'Solartechnik Weber', km: 9, premium: false, kompetenzen: ['PV', 'Wallbox', 'Wärmepumpe'] },
  { id: 'p3', name: 'Energiewerk Süd', km: 14, premium: true, kompetenzen: ['Wallbox', 'Speicher'] },
  { id: 'p4', name: 'Haustechnik Brandt KG', km: 6, premium: false, kompetenzen: ['Wallbox'] },
  { id: 'p5', name: 'Lorenz Elektro', km: 18, premium: false, kompetenzen: ['PV', 'Speicher', 'Wallbox', 'Wärmepumpe'] },
];

export const REAKTION_ANNAHME = '2 Werktagen';

export const SMART_METER_PARTNER = {
  name: 'Metrify',
  einbau: 0,
  messkostenProJahr: KONDITIONEN.meterJahr,
  dauer: '6 bis 8 Wochen',
} as const;

export const EINWILLIGUNGEN = [
  { id: 'weitergabe', label: 'Meine Angaben und Fotos dürfen an den gewählten Installateur gehen.', pflicht: true },
  { id: 'vertrag', label: 'Meine Daten dürfen für Angebot und Vertrag verarbeitet werden.', pflicht: true },
  { id: 'newsletter', label: 'Ich möchte Neuigkeiten von eyond per E-Mail bekommen.', pflicht: false },
  { id: 'werbung', label: 'Meine Daten dürfen für passende Werbung abgeglichen werden, z. B. bei Online-Anzeigen.', pflicht: false },
] as const;
