import type { Metadata } from 'next';
import OfferingSeite from '../../components/offering/OfferingSeite';
import type { KopfLink } from '../../components/offering/Kopf';
import PartnerPortal from '../../components/partner/PartnerPortal';

export const metadata: Metadata = { title: 'Installateur-Portal – eyond Home hyperSPRINT', robots: { index: false } };

const LINKS: KopfLink[] = [['/eyond-home/installateur/', 'Für Installateure'], ['/support/?rolle=installateur', 'Support']];

/** Geschützter Bereich des Installateur-Portals: normale Seite im Offering-Rahmen, Inhalte erst nach der Anmeldung. */
export default function PartnerPage() {
  return (
    <OfferingSeite klasse="pa" links={LINKS} cta={null}>
      <PartnerPortal />
    </OfferingSeite>
  );
}
