import { anfrageLink } from '../../lib/kundenlink';
import { autarkie, type Einstellungen, type Tag } from '../../lib/zeitraffer';
import { eur2 } from './format';
import './kundenlink.css';

/** Kundenansicht: die Tageszahlen groß vorneweg. */
export function KundenKennzahlen({ tag }: { tag: Tag }) {
  return (
    <section className="kl-zahlen" aria-label="Dein Ergebnis für diesen Tag">
      <div className="kl-zahl">
        <span>An diesem Tag sparst du</span>
        <b>{eur2.format(tag.ersparnis)}</b>
      </div>
      <div className="kl-zahl">
        <span>Selbst versorgt</span>
        <b>{autarkie(tag)} %</b>
      </div>
    </section>
  );
}

/** Kundenansicht: klarer Abschluss mit dem Weg zum Angebot (Konfigurator, Zeiten aus dem Link vorbelegt). */
export function KundenCta({ einstellungen }: { einstellungen?: Einstellungen }) {
  return (
    <section className="kl-cta">
      <h2>Passt das zu deinem Alltag?</h2>
      <p>Dein Installateur hat dir diesen Tag mitgegeben. Mit ein paar Angaben zu deinem Haus bekommst du ein Angebot, unverbindlich.</p>
      <a className="btn" href={anfrageLink(einstellungen)}>Angebot für mein Haus anfragen</a>
    </section>
  );
}
