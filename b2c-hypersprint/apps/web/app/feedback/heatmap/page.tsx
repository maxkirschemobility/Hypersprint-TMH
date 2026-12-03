import type { Metadata } from 'next';
import FeedbackHeatmap from '../../../components/feedback/FeedbackHeatmap';
import { Section, Seite, Seitenkopf } from '../../../components/blocks/Shell';

export const metadata: Metadata = { title: 'Feedback-Heatmap – eyond Home hyperSPRINT', robots: { index: false } };

export default function FeedbackHeatmapPage() {
  return (
    <Seite>
      <Seitenkopf titel="Feedback-Heatmap">
        <p className="lead">Wo Testpersonen rot (stört) und grün (gefällt) markiert haben, über alle Feedbacks pro Seite und Gerät.</p>
        <a className="btn" href="/feedback/">Zum Board</a>
      </Seitenkopf>
      <Section>
        <FeedbackHeatmap />
      </Section>
    </Seite>
  );
}
