import type { Metadata } from 'next';
import OfferingSeite from '../../components/offering/OfferingSeite';
import ZeitrafferSeite from '../../components/zeitraffer/ZeitrafferSeite';

export const metadata: Metadata = { title: 'Bidi-Zeitraffer (Kundentermin) – eyond Home hyperSPRINT', robots: { index: false } };

/**
 * Vorführung für den Installateur am Küchentisch (Tablet). Bewusst ohne Nav und Footer, wie die Bestellstrecke.
 * Mit ?fuer=kunde&… (lib/kundenlink.ts) wird daraus die Kundenansicht fürs Handy.
 */
export default function ZeitrafferPage() {
  return (
    <OfferingSeite ohneRahmen klasse="zr">
      <ZeitrafferSeite />
    </OfferingSeite>
  );
}
