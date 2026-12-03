import type { Metadata } from 'next';
import HandyFoto from '../../components/typenschild/HandyFoto';

export const metadata: Metadata = { title: 'Typenschild fotografieren – eyond Home', robots: { index: false } };

export default function TypenschildFotoPage() {
  return <HandyFoto />;
}
