import type { Formular } from '../../lib/wissenseditor';

/** Vorschau für Support: so sehen Kund:innen die Antwort und Installateure den Hinweis (ohne KI-Aufruf). */
export default function WissensVorschau({ formular: f }: { formular: Formular }) {
  const entwurf = f.status === 'entwurf';
  return (
    <div className="wb-vorschau" aria-label="Vorschau">
      {entwurf ? <p className="wb-entwurf-hinweis">Entwurf: Nur hier sichtbar, Kund:innen und Installateure sehen ihn noch nicht.</p> : null}
      <div className="wb-vorschau-karte">
        <h4>So sehen es Kund:innen</h4>
        <strong>{f.frage || 'Frage'}</strong>
        <p>{f.antwort_kunde || 'Antwort für Kund:innen'}</p>
      </div>
      <div className="wb-vorschau-karte wb-vorschau-karte--installateur">
        <h4>So sehen es Installateure</h4>
        <strong>{f.thema || 'Thema'}</strong>
        <p>{f.hinweis_installateur || 'Hinweis für Installateure'}</p>
      </div>
    </div>
  );
}
