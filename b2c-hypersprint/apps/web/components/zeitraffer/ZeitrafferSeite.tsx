'use client';

import { useEffect, useState } from 'react';
import { ausParams } from '../../lib/kundenlink';
import { START } from '../../lib/zeitraffer';
import ZeitrafferAnsicht from './ZeitrafferAnsicht';

/** Liest im statischen Export clientseitig, ob der Link für den Kunden ist und mit welchen Werten (lib/kundenlink.ts). */
export default function ZeitrafferSeite() {
  const [ansicht, setAnsicht] = useState(() => ({ kunde: false, einstellungen: START }));
  useEffect(() => setAnsicht(ausParams(window.location.search)), []);
  return <ZeitrafferAnsicht key={JSON.stringify(ansicht)} kunde={ansicht.kunde} start={ansicht.einstellungen} />;
}
