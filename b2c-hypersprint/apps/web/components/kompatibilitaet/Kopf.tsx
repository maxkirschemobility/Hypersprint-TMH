import OfferingKopf, { type KopfLink } from '../offering/Kopf';

const NAV: KopfLink[] = [
  ['/eyond-home/#system', 'eyond Home'],
  ['/eyond-home/#so-funktionierts', "So funktioniert's"],
  ['#alle-geraete', 'Alle Geräte'],
  ['/eyond-home/installateur/', 'Installateure'],
];

/** Kopfzeile von /kompatibilitaet/: gemeinsamer Offering-Kopf mit Links zurück auf die Landingpage. */
export default function Kopf() {
  return <OfferingKopf links={NAV} cta={{ href: '/eyond-home/#konfigurator', text: 'Jetzt berechnen' }} />;
}
