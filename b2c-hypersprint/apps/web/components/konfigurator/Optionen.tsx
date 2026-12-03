import { KONDITIONEN as K } from '../../lib/konditionen';
import {
  dezimal, ganz, geld, monatLabel, prozent, type InstallateurOption, type InstallateurVergleich,
} from '../../lib/konfigurator';

/*
 * Ersparnis-Richtwert der Installateur-Variante: zwei Optionen gegenüber dem bisherigen Setup mit Grundversorgung.
 * Bildschirm (Konfigurator) und Druckblatt nutzen dieselben Zeilen. Nur in der Installateur-Variante eingebunden.
 */

export const OPTIONEN_TITEL = 'Ersparnis-Richtwert gegenüber dem bisherigen Setup';

/** Annahme für das bisherige Setup des Kunden, Werte aus lib/konditionen.ts. */
export const grundversorgungText = (v: InstallateurVergleich) =>
  `Grundversorgung (Annahme): ${dezimal(v.basis.ct)} ct/kWh und ${dezimal(v.basis.grundpreis)} € Grundpreis pro Monat`;

export const optionenEinleitung = (v: InstallateurVergleich) =>
  `Richtwerte für das Kundengespräch, vorläufig und ohne Gewähr. Verglichen wird mit dem bisherigen Setup deines Kunden. ${grundversorgungText(v)}. Die Tarifdaten deines Kunden fließen nicht ein.`;

interface Spalte { titel: string; untertitel: string; o: InstallateurOption; zusatz?: string }

function spalten(v: InstallateurVergleich): Spalte[] {
  return [
    {
      titel: 'Option 1: Vehicle-to-Home Lösung',
      untertitel: 'ChargeLine BiDi und eyond Energiemanager, Smart Meter über Metrify, ohne Tarifwechsel',
      o: v.hardware,
    },
    {
      titel: 'Option 2: Vehicle-to-Home Lösung + eyond Home Stromtarif',
      untertitel: `Add-on: zusätzlich eyond Stromtarif mit ${dezimal(K.eyondCt)} ct/kWh und ${dezimal(K.grundpreis)} € Grundpreis pro Monat, Wechsel bis ${monatLabel(v.tarifGrenze)}`,
      o: v.mitTarif,
      zusatz: `${v.mehrProJahr >= 0 ? '+' : '−'} ${ganz(Math.abs(v.mehrProJahr))} € pro Jahr gegenüber Option 1`,
    },
  ];
}

/** Kennzahlen einer Option als Zeilen [Begriff, Wert, Hinweis]. */
function zeilen(o: InstallateurOption, v: InstallateurVergleich): [string, string, string?][] {
  return [
    [o.ersparnisJahr >= 0 ? 'Ersparnis pro Jahr' : 'Mehrkosten pro Jahr', `${ganz(Math.abs(o.ersparnisJahr))} €`,
      o.bonusJahr > 0 ? `inkl. ${ganz(o.bonusJahr)} € Bonus` : undefined],
    ['Im ersten Jahr', geld(o.ersparnisErstesJahr)],
    ['Autarkie', prozent(o.autarkie), `heute ${prozent(v.autarkieHeute)}`],
    ['Amortisation der Hardware', o.amortisationJahre != null ? `rund ${dezimal(o.amortisationJahre)} Jahre` : '–'],
  ];
}

/** Abschnitt im Ergebnis der Installateur-Variante. */
export default function Optionen({ v }: { v: InstallateurVergleich }) {
  return (
    <section className="r-sec" id="kf-richtwert">
      <div className="r-sec-h"><h2>{OPTIONEN_TITEL}</h2><p>{optionenEinleitung(v)}</p></div>
      <div className="kf-optionen">
        {spalten(v).map((s, i) => (
          <article key={s.titel} className={`kf-option${i ? ' is-addon' : ''}`}>
            <h3>{s.titel}</h3>
            <p className="kf-option-sub">{s.untertitel}</p>
            <dl className="kf-richtwert">
              {zeilen(s.o, v).map(([l, w, h]) => <div key={l}><dt>{l}</dt><dd>{w}</dd>{h ? <small>{h}</small> : null}</div>)}
            </dl>
            {s.zusatz ? <p className="kf-option-plus">{s.zusatz}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}

/** Gleiche Inhalte für das Druckblatt (druckblatt.css). */
export function OptionenDruck({ v }: { v: InstallateurVergleich }) {
  return (
    <section>
      <h2>{OPTIONEN_TITEL}</h2>
      <p className="db-text">{optionenEinleitung(v)}</p>
      <div className="db-optionen">
        {spalten(v).map((s) => (
          <div key={s.titel} className="db-option">
            <h3>{s.titel}</h3>
            <p className="db-option-sub">{s.untertitel}</p>
            <dl>{zeilen(s.o, v).map(([l, w, h]) => <div key={l}><dt>{l}</dt><dd>{w}</dd>{h ? <small>{h}</small> : null}</div>)}</dl>
            {s.zusatz ? <p className="db-option-plus">{s.zusatz}</p> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
