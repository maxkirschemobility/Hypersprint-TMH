import type { Metadata } from 'next';
import { Section, Seite, Seitenkopf } from '../components/blocks/Shell';

export const metadata: Metadata = { title: 'Seite nicht gefunden – eyond Home', robots: { index: false } };

export default function NotFound() {
  return (
    <Seite>
      <Seitenkopf titel="Diese Seite gibt es nicht">
        <p className="lead">Der Link ist veraltet oder falsch geschrieben. Von hier kommst du weiter.</p>
      </Seitenkopf>
      <Section>
        <p className="os-knoepfe">
          <a className="btn" href="/eyond-home/">Zu eyond Home</a>
          <a className="btn btn-ghost" href="/">Zum Test-Hub</a>
        </p>
      </Section>
    </Seite>
  );
}
