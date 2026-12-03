import type { Metadata } from 'next';
import KompatibilitaetSeite from '../../components/kompatibilitaet/KompatibilitaetSeite';

export const metadata: Metadata = { title: 'Kompatibilitätscheck – eyond Home', robots: { index: false } };

export default function KompatibilitaetPage() {
  return <KompatibilitaetSeite />;
}
