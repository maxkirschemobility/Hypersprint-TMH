'use client';

import { useWissen } from './useWissen';
import './faq.css';

/** Häufige Fragen aus der Wissensbasis (Kanal „faq“), aufklappbar. Ohne API: Startbestand. */
export default function Faq() {
  const eintraege = useWissen('faq');
  if (!eintraege.length) return null;
  return (
    <section className="faq" aria-labelledby="faq-titel">
      <h3 id="faq-titel" className="faq__titel">Häufige Fragen</h3>
      <p className="faq__quelle">Antworten aus der eyond Wissensbasis</p>
      <div className="faq__liste">
        {eintraege.map((e) => (
          <details key={e.id} className="faq__eintrag">
            <summary>{e.frage}</summary>
            <p>{e.antwort_kunde}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
