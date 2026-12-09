import type { GeraetId, ProtokollPunkt } from '../../lib/inbetriebnahme';

/**
 * Inhalte des Screens „Inbetriebnahme“ im Installateur-Portal. Grundlage: Board des Operations-Teams vom 2026-12-02
 * (Installationsprozess IBN Installateur, Infos zur Ticketbearbeitung: Standort, Seriennummer Gerät, Kontakt, Fehlercodes).
 * Seriennummern und Orte sind erfundene Beispiele für den Nutzertest.
 */

export const IBN_GERAETE: readonly { id: GeraetId; name: string; art: string; beispiel: string; wo: string; orte: readonly string[] }[] = [
  { id: 'wallbox', name: 'ChargeLine BiDi', art: 'Ladestation', beispiel: 'CLB-2611-004718', wo: 'Typenschild an der Unterseite der Ladestation', orte: ['Garage', 'Carport', 'Hauswand außen', 'Stele', 'Stellplatz'] },
  { id: 'hems', name: 'eyond Energiemanager', art: 'HEMS', beispiel: 'EEM-2610-118204', wo: 'Typenschild auf der Rückseite des Energiemanagers', orte: ['Zählerschrank', 'Technikraum', 'Keller', 'Hauswirtschaftsraum'] },
];

export const IBN_PUNKTE: readonly ProtokollPunkt[] = [
  { id: 'wallbox', titel: 'ChargeLine BiDi montiert und angeschlossen', pflicht: true },
  { id: 'backend', titel: 'ChargeLine BiDi im eyond Backend registriert', pflicht: true },
  { id: 'hems', titel: 'eyond Energiemanager ist online', pflicht: true },
  { id: 'verbindung', titel: 'Verbindung zwischen Ladestation und eyond Energiemanager steht', pflicht: true },
  { id: 'smartmeter', titel: 'Smart Meter wird erkannt', pflicht: true },
  { id: 'testladung', titel: 'Testladung erfolgreich', pflicht: true },
  { id: 'rueckspeisung', titel: 'Test Rückspeisung ins Haus erfolgreich', pflicht: false },
  { id: 'einweisung', titel: 'Kunde ist eingewiesen', pflicht: true },
  { id: 'app', titel: 'App beim Kunden eingerichtet', pflicht: false },
];

/** Projekte, die immer zur Auswahl stehen. Angenommene Leads und eigene Kunden kommen aus dem Zustand des Portals dazu. */
export const IBN_ERSTPROJEKT = { id: 'erstprojekt', name: 'Familie Neumann', ort: '64347 Griesheim' };
export const IBN_EYOND_LEAD = { id: 'eyond-lead', name: 'Herr Yilmaz', ort: '64331 Weiterstadt' };
export const ibnKundeId = (index: number) => `kunde-${index}`;

export const IBN_SUPPORT_HINWEIS = 'Diese Daten sieht der Support bei späteren Anfragen: Seriennummern, Montageorte, Standort, Protokoll.';

/** Punkte, die nur gelten, wenn der Kunde den eyond Stromtarif hat (Smart Meter). */
export const IBN_NUR_MIT_TARIF: readonly string[] = ['smartmeter'];
