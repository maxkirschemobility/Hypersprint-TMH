import { IconBonus, IconGluehbirne, IconKurve } from './Icons';

/** Drei Vorteile unter dem Hero. */
export default function Vorteile() {
  return (
    <section className="usps" aria-label="Vorteile">
      <div className="wrap usp-grid">
        <article className="usp">
          <IconGluehbirne />
          <h3>Deine Energie, deine Regeln</h3>
          <p>Erhöhe deinen Eigenverbrauch und speichere Energie in Haus &amp; Auto. Dein Auto wird geladen, wenn du es brauchst.</p>
        </article>
        <article className="usp">
          <IconKurve />
          <h3>Heute bidirektional laden</h3>
          <p>Mit der ChargeLine BiDi wird dein Fahrzeug zum Stromspeicher für dein Zuhause.</p>
        </article>
        <article className="usp">
          <IconBonus />
          <h3>Monatlicher Bonus</h3>
          <p>Erhalte jeden Monat für das Laden deines Autos und die Anbindung deiner Geräte einen Bonus.</p>
        </article>
      </div>
    </section>
  );
}
