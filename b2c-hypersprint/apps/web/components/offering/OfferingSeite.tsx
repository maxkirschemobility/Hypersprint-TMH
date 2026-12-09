import type { ReactNode } from 'react';
import './offering.css';
import './offering-bruecke.css';
import Fuss from '../rahmen/Fuss';
import Kopf from '../rahmen/Kopf';
import { MARKETING_CTA, MARKETING_LINKS, WERKZEUG_LINKS, WERKZEUG_LOGO, type KopfCta, type KopfLink } from '../rahmen/links';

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
  /** Eigenes Logo-Ziel, z. B. die Portal-Übersicht im Installateur-Portal. Standard: Endkunden-Startseite. */
  logo?: { href: string; label: string };
  /** Kopf-Navigation in neuem Tab öffnen (Installateur-Portal: Anmeldung und Leads leben nur im Tab). */
  linksNeuerTab?: boolean;
  /** Logo-Lockup „eyond by The Mobility House Energy“ in Kopf und Fuß (Installateur-Portal); sonst nur „eyond“. */
  logoMitTmh?: boolean;
}

/**
 * Gemeinsamer Rahmen im Offering-Design für alle Seiten, die nicht selbst im Offering-Markup gebaut sind.
 * Wurzel `.of.os`, Inhalt in `<main class="ofb">`: dort gelten die alten Bausteinklassen, die
 * `offering-bruecke.css` auf den Offering-Look abbildet.
 */
export default function OfferingSeite({ children, schlicht = false, ohneRahmen = false, links, cta, klasse, logo, linksNeuerTab = false, logoMitTmh = false }: Props) {
  return (
    <div className={`of os${ohneRahmen ? ' os--app' : ''}`}>
      {ohneRahmen ? null : schlicht ? (
        <Kopf start={WERKZEUG_LOGO.href} startLabel={WERKZEUG_LOGO.label} links={links ?? WERKZEUG_LINKS} cta={cta ?? null} />
      ) : (
        <Kopf start={logo?.href} startLabel={logo?.label} links={links ?? MARKETING_LINKS} cta={cta === undefined ? MARKETING_CTA : cta} neuerTab={linksNeuerTab} logoMitTmh={logoMitTmh} />
      )}
      <main id="top" className={`ofb${klasse ? ` ${klasse}` : ''}`}>{children}</main>
      {ohneRahmen ? null : <Fuss logoMitTmh={logoMitTmh} />}
    </div>
  );
}
