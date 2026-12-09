import type { Metadata } from 'next';
import { Section, Seite, Seitenkopf } from '../../components/blocks/Shell';
import SupportFormular from '../../components/support/SupportFormular';

export const metadata: Metadata = { title: 'Support kontaktieren – eyond Home hyperSPRINT', robots: { index: false } };

export default function SupportPage() {
  return (
    <Seite>
      <Seitenkopf titel="Support kontaktieren">
        <p className="lead">Etwas läuft nicht mit deiner ChargeLine BiDi oder dem eyond Energiemanager? Schreib uns, was los ist. Mit Seriennummer und einem Foto können wir am schnellsten helfen.</p>
      </Seitenkopf>
      <Section>
        <SupportFormular />
      </Section>
    </Seite>
  );
}
