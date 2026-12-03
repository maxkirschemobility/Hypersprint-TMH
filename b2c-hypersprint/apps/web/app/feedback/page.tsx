import type { Metadata } from 'next';
import FeedbackListe from '../../components/FeedbackListe';
import { Section, Seite, Seitenkopf } from '../../components/blocks/Shell';

export const metadata: Metadata = { title: 'Feedback – eyond Home hyperSPRINT', robots: { index: false } };

export default function FeedbackPage() {
  return (
    <Seite>
      <Seitenkopf titel="Feedback">
        <p className="lead">Was Tester auf den Seiten markiert haben, als Board von „Angelegt“ bis „Done“ oder „Abgelehnt“.</p>
        <a className="btn" href="/feedback/heatmap/">Zur Heatmap</a>
      </Seitenkopf>
      <Section>
        <FeedbackListe />
      </Section>
    </Seite>
  );
}
