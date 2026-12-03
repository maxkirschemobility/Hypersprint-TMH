import { LOGO_SVG } from '../eyond-home/grafiken';

export type KopfLink = [href: string, text: string];
export interface KopfCta { href: string; text: string }

interface Props {
  /** Ziel des Logos. */
  start?: string;
  startLabel?: string;
  links?: KopfLink[];
  cta?: KopfCta | null;
}

/**
 * Kopfzeile der Offering-Seiten für Unterseiten: gleiche Optik wie `eyond-home/Kopf`, aber immer dunkel hinterlegt
 * (die Seite beginnt hell). Links und CTA kommen von der Seite.
 */
export default function Kopf({ start = '/eyond-home/', startLabel = 'eyond Home – zur Startseite', links = [], cta = null }: Props) {
  return (
    <header className="hdr solid" id="hdr">
      <div className="wrap">
        <a className="logo" href={start} aria-label={startLabel} dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
        {links.length || cta ? (
          <nav aria-label="Hauptnavigation">
            {links.map(([href, text]) => <a key={href} className="nl" href={href}>{text}</a>)}
            {cta ? <a className="btn btn-sm" href={cta.href}>{cta.text}</a> : null}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
