import type { Metadata } from 'next';
import { Section, Seite } from '../../../components/blocks/Shell';
import Journey from '../../../components/journey/Journey';

export const metadata: Metadata = { title: 'Ein Eintrag, drei Rollen – eyond Home hyperSPRINT', robots: { index: false } };

export default function JourneyPage() {
  return (
    <Seite>
      <Section title="Ein Eintrag, drei Rollen">
        <p className="jr-lead">
          Der Support pflegt eine Antwort einmal. Du siehst hier, wo sie überall ankommt: bei Kund:innen in FAQ und
          Energy Manager, bei Installateuren im Kundentermin und im Briefing und zurück im Support beim nächsten Ticket.
        </p>
      </Section>
      <Section grey>
        <Journey />
      </Section>
    </Seite>
  );
}
