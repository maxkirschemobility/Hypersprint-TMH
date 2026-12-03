import type { ReactNode } from 'react';
import './offering.css';
import './offering-bruecke.css';
import { Fuss } from '../eyond-home/Abschluss';
import Kopf, { type KopfCta, type KopfLink } from './Kopf';

const MARKETING_LINKS: KopfLink[] = [
  ['/eyond-home/#system', 'eyond Home'],
  ['/eyond-home/#so-funktionierts', "So funktioniert's"],
  ['/kompatibilitaet/', 'Kompatibilität'],
  ['/eyond-home/installateur/', 'Installateure'],
];
const MARKETING_CTA: KopfCta = { href: '/eyond-home/#konfigurator', text: 'Jetzt berechnen' };
const WERKZEUG_LINKS: KopfLink[] = [['/', 'Test-Hub'], ['/feedback/', 'Feedback'], ['/changelog/', 'Was ist neu']];

interface Props {
  children: ReactNode;
  /** Werkzeug-Seiten (Test-Hub, Feedback, Changelog, Service): Logo führt zum Test-Hub, keine Marketing-Navigation. */
  schlicht?: boolean;
  /** Ohne Kopf und Fuß: Seiten, die wie eine App oder ein eigener Funnel wirken (Zeitraffer, Bestellstrecke). */
  ohneRahmen?: boolean;
  links?: KopfLink[];
  cta?: KopfCta | null;
  /** Zusätzliche Klasse am <main>, z. B. der Bereichs-Präfix `pa`, `zr` oder `bs`. */
  klasse?: string;
}

/**
 * Gemeinsamer Rahmen im Offering-Design für alle Seiten, die nicht selbst im Offering-Markup gebaut sind.
 * Wurzel `.of.os`, Inhalt in `<main class="ofb">`: dort gelten die alten Bausteinklassen, die
 * `offering-bruecke.css` auf den Offering-Look abbildet.
 */
export default function OfferingSeite({ children, schlicht = false, ohneRahmen = false, links, cta, klasse }: Props) {
  return (
    <div className={`of os${ohneRahmen ? ' os--app' : ''}`}>
      {ohneRahmen ? null : schlicht ? (
        <Kopf start="/" startLabel="eyond Home – zum Test-Hub" links={links ?? WERKZEUG_LINKS} cta={cta ?? null} />
      ) : (
        <Kopf links={links ?? MARKETING_LINKS} cta={cta === undefined ? MARKETING_CTA : cta} />
      )}
      <main id="top" className={`ofb${klasse ? ` ${klasse}` : ''}`}>{children}</main>
      {ohneRahmen ? null : <Fuss />}
    </div>
  );
}
