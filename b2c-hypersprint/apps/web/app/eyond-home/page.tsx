import type { Metadata } from 'next';
import EyondHome from '../../components/eyond-home/EyondHome';
import KonfiguratorMitSimulation from '../../components/konfigurator/KonfiguratorMitSimulation';

export const metadata: Metadata = {
  title: 'eyond Home – Autarkie steigern und Stromkosten senken',
  description: 'eyond Home: Dein Zuhause, deine Solaranlage und dein Auto arbeiten zusammen. Mehr eigener Sonnenstrom, weniger Stromrechnung.',
  robots: { index: false },
};

export default function EyondHomePage() {
  return (
    <EyondHome konfigurator={
      <section className="screen eh-konfigurator" id="konfigurator" aria-labelledby="konfigurator-titel">
        <div className="wrap">
          <h2 className="h2" id="konfigurator-titel">Was bringt eyond Home bei dir?</h2>
          <KonfiguratorMitSimulation />
        </div>
      </section>
    } />
  );
}
