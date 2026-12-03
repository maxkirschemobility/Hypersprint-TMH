import type { Metadata } from 'next';
import HomeCheck from '../../../components/eyond-home/HomeCheck';

export const metadata: Metadata = {
  title: 'Home-Check – Was bringt eyond Home bei dir?',
  description: 'Berechne in wenigen Schritten, was eyond Home bei dir bringt: Ersparnis, passende Komponenten und Kosten.',
  robots: { index: false },
};

export default function HomeCheckPage() {
  return <HomeCheck />;
}
