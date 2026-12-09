import type { Metadata } from 'next';
import Tarifrechner from '../../components/Tarifrechner';
import { Section, Seite } from '../../components/blocks/Shell';

export const metadata: Metadata = { title: 'Tarifrechner – eyond Home hyperSPRINT', robots: { index: false } };

export default function TarifrechnerPage() {
  return (
    <Seite>
      <Section title="Was bringt dir bidirektionales Laden?">
        <p className="notice">
          Rechne mit deinen Angaben und sieh die Spannen aus Studien. Jede Zahl zeigt ihre Quelle und ob sie belegt, geschätzt oder eine Herstellerangabe ist.
        </p>
        <Tarifrechner />
      </Section>
    </Seite>
  );
}
