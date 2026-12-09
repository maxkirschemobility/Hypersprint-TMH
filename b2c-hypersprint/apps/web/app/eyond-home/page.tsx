import type { Metadata } from 'next';
import EyondHome from '../../components/eyond-home/EyondHome';

export const metadata: Metadata = {
  title: 'eyond Home – Autarkie steigern und Stromkosten senken',
  description: 'eyond Home: Dein Zuhause, deine Solaranlage und dein Auto arbeiten zusammen. Mehr eigener Sonnenstrom, weniger Stromrechnung.',
  robots: { index: false },
};

/** Endkunden-Landingpage; der Home-Check liegt auf /eyond-home/home-check/. */
export default function EyondHomePage() {
  return <EyondHome />;
}
