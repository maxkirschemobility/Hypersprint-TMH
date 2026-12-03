'use client';

import { useEffect, useState } from 'react';
import Toast from './ui/Toast';
import { BUILD_VERSION, PRUEF_INTERVALL_MS, istNeuer } from '../lib/version';

/** Toast „Neue Version verfügbar“, sobald nach dem Laden ein neuer Stand deployt wurde. */
export default function NeueVersion() {
  const [neu, setNeu] = useState(false);

  useEffect(() => {
    if (BUILD_VERSION === 'dev') return;
    let aktiv = true;
    const pruefe = async () => {
      try {
        const res = await fetch('/version.json', { cache: 'no-store' });
        if (res.ok && aktiv && istNeuer(BUILD_VERSION, await res.json())) setNeu(true);
      } catch { /* offline oder Deploy läuft: beim nächsten Mal wieder */ }
    };
    const t = setInterval(pruefe, PRUEF_INTERVALL_MS);
    const sichtbar = () => { if (document.visibilityState === 'visible') void pruefe(); };
    document.addEventListener('visibilitychange', sichtbar);
    return () => { aktiv = false; clearInterval(t); document.removeEventListener('visibilitychange', sichtbar); };
  }, []);

  if (!neu) return null;
  return (
    <div data-feedback-ui>
      <Toast ort="oben" aktion={<button type="button" className="btn" onClick={() => window.location.reload()}>Neu laden</button>}>
        Es gibt eine neue Version.
      </Toast>
    </div>
  );
}
