import type { Metadata } from 'next';
import OfferingSeite from '../../components/offering/OfferingSeite';
import { PORTAL_LINKS, PORTAL_LOGO } from '../../components/rahmen/links';
import PartnerPortal from '../../components/partner/PartnerPortal';

export const metadata: Metadata = { title: 'Installateur-Portal – eyond Home hyperSPRINT', robots: { index: false } };

/** Geschützter Bereich des Installateur-Portals: normale Seite im Offering-Rahmen, Inhalte erst nach der Anmeldung. */
export default function PartnerPage() {
  return (
    <OfferingSeite klasse="pa" links={PORTAL_LINKS} cta={null} logo={PORTAL_LOGO} linksNeuerTab logoMitTmh>
      <PartnerPortal />
    </OfferingSeite>
  );
}
