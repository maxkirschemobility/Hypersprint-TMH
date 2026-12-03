import type { Metadata } from 'next';
import { Section, Seite } from '../components/blocks/Shell';
import TestdatenZuruecksetzen from '../components/test/TestdatenZuruecksetzen';
import { EINSTIEGE } from '../content/einstiege';
import { STRECKEN, type Gruppe } from '../content/test';
import { gesamtdauer } from '../lib/test';

export const metadata: Metadata = { title: 'Test-Hub – eyond Home hyperSPRINT', robots: { index: false } };

const GRUPPEN: Gruppe[] = ['endkunde', 'installateur'];

export default function Home() {
  return (
    <Seite>
      <Section title="Nutzertest eyond Home: Test-Hub">
        <p className="notice">Wähle die Gruppe der Testperson. Du bekommst den Leitfaden mit Stationen, Aufgaben und Fragen. <a href="/changelog/">Was ist neu im Prototyp?</a></p>
        <div className="th-kacheln">
          {GRUPPEN.map((g) => (
            <a className="card th-kachel" key={g} href={`/test/${g}/`}>
              <h3>{STRECKEN[g].titel}</h3>
              <p>{STRECKEN[g].stationen.length} Stationen, ca. {gesamtdauer(g)} Minuten</p>
              <span className="btn">Leitfaden öffnen</span>
            </a>
          ))}
        </div>
      </Section>
      <Section title="Direkt zu den Seiten" grey>
        <div className="th-kacheln">
          {(['endkunde', 'installateur'] as const).map((g) => (
            <div className="card" key={g}>
              <h3>{EINSTIEGE[g].titel}</h3>
              {EINSTIEGE[g].links.map((l) => (
                <p key={l.href}><a className="btn" href={l.href}>{l.label}</a><br /><small>{l.hinweis}</small></p>
              ))}
            </div>
          ))}
        </div>
      </Section>
      <Section title="Notizen">
        <p className="notice">
          Notizen schreibst du über den Feedback-Modus („Feedback geben“ auf jeder Seite), mit dem Kürzel der
          Testperson am Anfang: E1 bis E5 für Endkunden, I1 bis I5 für Installateure.
        </p>
        <p><a className="btn" href="/feedback/">Feedback-Board ansehen</a></p>
        <p><a href="/service/">Vision: Support von morgen</a></p>
      </Section>
      <Section id="zuruecksetzen" title="Vor jedem Interview: Daten zurücksetzen" grey>
        <p className="notice">
          Löscht Leads, vorgemerkte Angebote, Support-Anfragen und Typenschild-Übergaben der letzten Testperson und den
          Browser-Speicher dieses Geräts. Feedback und Notizen bleiben. Danach Portal und Home-Check in allen offenen Tabs neu laden.
        </p>
        <TestdatenZuruecksetzen />
      </Section>
    </Seite>
  );
}
