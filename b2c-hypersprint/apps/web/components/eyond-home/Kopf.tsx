'use client';

import { useEffect, useState } from 'react';
import { LOGO_SVG } from './grafiken';

const NAV: [string, string][] = [
  ['#system', 'eyond Home'],
  ['#so-funktionierts', "So funktioniert's"],
  ['#kompatibel', 'Kompatibilität'],
  ['#installateure', 'Installateure'],
  ['#fragen', 'Fragen'],
];

/** Kopfzeile des Originals (ohne Zielgruppen-Umschalter); wird beim Scrollen dunkel hinterlegt. */
export default function Kopf() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const pruefe = () => setSolid(window.scrollY > 40);
    pruefe();
    window.addEventListener('scroll', pruefe, { passive: true });
    return () => window.removeEventListener('scroll', pruefe);
  }, []);

  return (
    <header className={`hdr${solid ? ' solid' : ''}`} id="hdr">
      <div className="wrap">
        <a className="logo" href="#top" aria-label="eyond Home – zum Seitenanfang" dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
        <nav aria-label="Hauptnavigation">
          {NAV.map(([href, text]) => <a key={href} className="nl" href={href}>{text}</a>)}
          <a className="btn btn-sm" href="#konfigurator">Jetzt berechnen</a>
        </nav>
      </div>
    </header>
  );
}
