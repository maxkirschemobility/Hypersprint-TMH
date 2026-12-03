import NavIcon from './NavIcon';
import './neue-anfragen.css';

/** Nicht modaler, schließbarer Hinweis oben im Inhalt, wenn neue Anfragen auf eine Antwort warten. */
export function NeueAnfragenHinweis({ text, ansehen, schliessen }: { text: string; ansehen: () => void; schliessen: () => void }) {
  return (
    <div className="na-hinweis" role="status">
      <span className="na-glocke" aria-hidden="true"><NavIcon name="glocke" size={20} /></span>
      <p className="na-hinweis__text"><b>{text}</b></p>
      <button type="button" className="btn pa-btn na-hinweis__knopf" onClick={ansehen}>Jetzt ansehen</button>
      <button type="button" className="pa-iconknopf na-hinweis__zu" aria-label="Hinweis schließen" onClick={schliessen}>
        <NavIcon name="schliessen" size={18} />
      </button>
    </div>
  );
}
