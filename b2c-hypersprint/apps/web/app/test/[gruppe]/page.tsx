import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Section, Seite } from '../../../components/blocks/Shell';
import Leitfaden from '../../../components/test/Leitfaden';
import { STRECKEN, type Gruppe } from '../../../content/test';

export const metadata: Metadata = { title: 'Leitfaden Nutzertest – eyond Home hyperSPRINT', robots: { index: false } };
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ gruppe: 'endkunde' }, { gruppe: 'installateur' }];
}

export default async function Page({ params }: { params: Promise<{ gruppe: string }> }) {
  const { gruppe } = await params;
  if (!(gruppe in STRECKEN)) notFound();
  return (
    <Seite>
      <Section>
        <p><a href="/">Zurück zum Test-Hub</a></p>
        <Leitfaden gruppe={gruppe as Gruppe} />
      </Section>
    </Seite>
  );
}
