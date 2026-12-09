import type { Metadata } from 'next';
import { Section, Seite } from '../../components/blocks/Shell';
import { CHANGELOG } from '../../content/changelog';
import { datumLang, nachTag } from '../../lib/changelog';

export const metadata: Metadata = { title: 'Changelog – eyond Home hyperSPRINT', robots: { index: false } };

/** Was sich am Prototyp geändert hat, für Sprint-Team und Moderation. Inhalte: content/changelog.ts. */
export default function ChangelogPage() {
  return (
    <Seite>
      <Section title="Was ist neu">
        <p className="notice">Änderungen am Testprototyp, neueste zuerst. Technische Details stehen in der Git-Historie.</p>
        {nachTag(CHANGELOG).map((tag) => (
          <section className="cl-tag" key={tag.datum}>
            <h2>{datumLang(tag.datum)}</h2>
            <ol className="cl-liste">
              {tag.eintraege.map((e) => (
                <li key={`${e.uhrzeit}-${e.titel}`} className="cl-eintrag">
                  <span className="cl-zeit">{e.uhrzeit}</span>
                  <div>
                    <span className="cl-bereich">{e.bereich}</span>
                    <h3>{e.link ? <a href={e.link}>{e.titel}</a> : e.titel}</h3>
                    <p>{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </Section>
    </Seite>
  );
}
