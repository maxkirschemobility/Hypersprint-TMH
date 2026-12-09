import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import FeedbackMode from '../components/feedback/FeedbackMode';
import NeueVersion from '../components/NeueVersion';
import './globals.css';
import './kunde.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata = {
  title: 'eyond Home Prototyp',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' }}>{children}<FeedbackMode /><NeueVersion /></body>
    </html>
  );
}
