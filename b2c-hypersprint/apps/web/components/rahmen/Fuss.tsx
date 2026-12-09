import { RECHTLICHES } from './links';
import { FUSS_LOGO_SVG, LOGO_SVG } from './logos';

/** Gemeinsamer Fußbereich. Endkunden-Seiten zeigen nur „eyond“, Installateur-Seiten das Lockup mit The Mobility House Energy. */
export default function Fuss({ logoMitTmh = false }: { logoMitTmh?: boolean }) {
  return (
    <footer className="footer" id="fussnote">
      <div className="wrap eh-schmal">
        <div className="footer-row">
          <a className="flogo" href="#top" aria-label="eyond, zum Seitenanfang" dangerouslySetInnerHTML={{ __html: logoMitTmh ? FUSS_LOGO_SVG : LOGO_SVG }} />
          <nav aria-label="Rechtliches und Service">
            <ul>{RECHTLICHES.map(([href, t]) => <li key={t}><a href={href} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
          </nav>
        </div>
        <p className="footnote">Prototyp für den Nutzertest. Kompatibilität ist vorläufig; Kosten, Bonus und Ersparnis enthalten ausdrücklich markierte Annahmen. Das verbindliche Angebot erstellt der Installateur nach ausführlichem Installationscheck. Karten und Zitate sind Beispiele.</p>
        <p className="copy">© 2026 The Mobility House Energy GmbH</p>
      </div>
    </footer>
  );
}
