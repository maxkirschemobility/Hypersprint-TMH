'use client';

import type { ReactNode } from 'react';
import { NEUER_TAB, NeuerTabHinweis } from '../ui/NeuerTabHinweis';
import type { KopfCta, KopfLink } from './links';
import { FUSS_LOGO_SVG, LOGO_SVG } from './logos';
import { useGescrollt } from './useGescrollt';

interface Props {
  /** Ziel des Logos. */
  start?: string;
  startLabel?: string;
  links?: readonly KopfLink[];
  cta?: KopfCta | null;
  /** Eigener Knopf am Ende der Navigation statt `cta`, z. B. `HomeCheckLink` (reicht den Query-String weiter). */
  aktion?: ReactNode;
  /** Navigations-Links in neuem Tab öffnen (Installateur-Portal: Zustand lebt nur im Tab). */
  neuerTab?: boolean;
  /** Lockup „eyond by The Mobility House Energy“ statt nur „eyond“ (Installateur-Seiten). */
  logoMitTmh?: boolean;
  /** Transparent über dem Hero, beim Scrollen dunkel hinterlegt (Landingpages). Sonst immer dunkel (Unterseiten). */
  scroll?: boolean;
}

/**
 * Gemeinsame Kopfzeile aller Offering-Seiten. Links, CTA und Logo kommen von der Seite (Listen in `rahmen/links.ts`).
 */
export default function Kopf({
  start = '/eyond-home/', startLabel = 'eyond Home – zur Startseite', links = [], cta = null, aktion, neuerTab = false, logoMitTmh = false, scroll = false,
}: Props) {
  const gescrollt = useGescrollt();
  const solid = !scroll || gescrollt;
  return (
    <header className={`hdr${solid ? ' solid' : ''}`} id="hdr">
      <div className="wrap">
        <a className="logo" href={start} aria-label={startLabel} dangerouslySetInnerHTML={{ __html: logoMitTmh ? FUSS_LOGO_SVG : LOGO_SVG }} />
        {links.length || cta || aktion ? (
          <nav aria-label="Hauptnavigation">
            {links.map(([href, text]) => neuerTab
              ? <a key={href} className="nl" href={href} {...NEUER_TAB}>{text}<NeuerTabHinweis /></a>
              : <a key={href} className="nl" href={href}>{text}</a>)}
            {aktion ?? (cta ? <a className="btn btn-sm" href={cta.href}>{cta.text}</a> : null)}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
