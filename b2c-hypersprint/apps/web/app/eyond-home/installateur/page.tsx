import type { Metadata } from 'next';
import InstallateurLandingpage from '../../../components/eyond-home-installateur/InstallateurLandingpage';

export const metadata: Metadata = { title: 'Werde eyond Partner – eyond Home', robots: { index: false } };

/** Installateur-Einstieg im Offering-Design (ersetzt inhaltlich die generierte Seite /eyondhome-partner/). */
export default function InstallateurLandingpagePage() {
  return (
    <main>
      <InstallateurLandingpage />
    </main>
  );
}
