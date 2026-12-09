/** Direkte Einstiege auf der Übersicht (Test-Hub). Endkund:innen haben genau eine Landingpage: direkt oder über den Newsletter. */
export interface Einstieg { label: string; href: string; hinweis: string }

export const EINSTIEGE: Record<'endkunde' | 'installateur', { titel: string; links: Einstieg[] }> = {
  endkunde: {
    titel: 'Endkund:innen',
    links: [
      { label: 'Landingpage mit Konfigurator', href: '/eyond-home/', hinweis: 'Direkt aufrufen' },
      { label: 'Über den Newsletter', href: '/eyondhome-waerme/index.html', hinweis: 'Zielgruppe wählen, Mail lesen, auf die Landingpage springen' },
      { label: 'Support kontaktieren', href: '/support/?rolle=endkunde', hinweis: 'Problem mit Wallbox oder Energiemanager melden' },
    ],
  },
  installateur: {
    titel: 'Installateure',
    links: [
      { label: 'Landingpage für Installateure', href: '/eyond-home/installateur/', hinweis: 'Direkt aufrufen' },
      { label: 'Installateur-Portal', href: '/partner/', hinweis: 'Geschützter Bereich: Kompatibilitäts-Check, Leads, Inbetriebnahme' },
      { label: 'Support kontaktieren', href: '/support/?rolle=installateur', hinweis: 'Problem mit Wallbox oder Energiemanager melden' },
    ],
  },
};
