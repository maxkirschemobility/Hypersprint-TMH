'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { HOME_CHECK_PFAD, homeCheckLink } from '../../lib/homeCheck';

/**
 * „Jetzt berechnen“: Link auf die Home-Check-Seite. Im Browser wird der Query-String der aktuellen Seite
 * (Newsletter-Segment, Vorbelegung) angehängt, damit er auf der neuen Seite wirkt.
 */
export default function HomeCheckLink({ className = 'btn', onClick, children = 'Jetzt berechnen' }: {
  className?: string; onClick?: () => void; children?: ReactNode;
}) {
  const [href, setHref] = useState(HOME_CHECK_PFAD);
  useEffect(() => { setHref(homeCheckLink(window.location.search)); }, []);
  return <a className={className} href={href} onClick={onClick}>{children}</a>;
}
