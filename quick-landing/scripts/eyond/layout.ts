/** Gemeinsames Seitengerüst der eyond-Seiten (Header und Footer mit eyond-Logo, noindex). */

export interface Seite {
  titel: string;
  beschreibung: string;
  main: string;
  /** Navigation rechts im Header, fertiges HTML. */
  nav?: string;
  /** Zusätzliches Stylesheet einer Folder Page, z. B. "style.css". */
  stylesheet?: string;
  uiSdk?: boolean;
}

const ENTWURF = "Vorschau-Entwurf zur Abnahme · nicht freigegeben";

/** Testmodus für Nutzertests: keine internen Hinweise. Wird bei jedem Aufruf gelesen. */
export const testmodus = (): boolean => process.env.TESTMODUS === "1";

/** Entwurfshinweis, im Testmodus leer. */
export const entwurf = (): string => (testmodus() ? "" : ENTWURF);

/** Interner Hinweis (z. B. „Annahme“), im Testmodus leer. */
export const hinweis = (text: string): string => (testmodus() ? "" : text);

/** Hero-Eyebrow aus Teilen, der Entwurfshinweis steht vorn und entfällt im Testmodus. */
export const eyebrow = (...teile: string[]): string =>
  [entwurf(), ...teile].filter(Boolean).join(" · ");

const seitentitel = (titel: string): string =>
  testmodus() ? titel.replace(/^Entwurf: /, "") : titel;

export function seite(s: Seite): string {
  return `<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>${seitentitel(s.titel)} | eyond</title>
    <meta name="description" content="${s.beschreibung}">
    <link rel="stylesheet" href="/_design-system/tokens.css">
    <link rel="stylesheet" href="/_design-system/base.css">
    <link rel="stylesheet" href="/_design-system/components.css">${s.stylesheet ? `\n    <link rel="stylesheet" href="${s.stylesheet}">` : ""}${s.uiSdk ? '\n    <script type="module" src="https://ui-sdk.dev/web@0.js"></script>' : ""}
  </head>
  <body>
    <!-- Generiert von scripts/generate-*.ts. Nicht von Hand bearbeiten. -->
    <header class="lp-header" id="top" data-lp-header>
      <div class="lp-container lp-header__inner">
        <a class="lp-header__brand" href="#top" aria-label="eyond">
          <img class="lp-header__logo" src="/_design-system/media/eyond-logo-weiss.svg" alt="eyond" width="99" height="32">
        </a>
        <nav class="lp-header__nav" aria-label="Hauptnavigation">
${s.nav ?? ""}
        </nav>
      </div>
    </header>

    <main>
${s.main}
    </main>

    <footer class="lp-footer" data-lp-footer>
      <div class="lp-container lp-footer__inner">
        <img class="lp-footer__logo" src="/_design-system/media/eyond-logo-weiss.svg" alt="eyond" width="87" height="28">
        <nav class="lp-footer__links" aria-label="Rechtliches">
          <a href="#cookie-settings" data-lp-cookie-settings>Cookie-Einstellungen</a>
          <a href="https://www.mobilityhouse.com/de_de/impressum" data-lp-imprint>Impressum</a>
          <a href="https://www.mobilityhouse.com/de_de/datenschutz" data-lp-privacy>Datenschutz</a>
          <a href="https://www.mobilityhouse.com/de_de/agb">AGB</a>
          <a href="https://www.mobilityhouse.com/de_de/kontakt">Kontakt</a>
        </nav>
      </div>
    </footer>
    <script src="/_design-system/consent.js" defer></script>
  </body>
</html>
`;
}

export const link = (
  href: string,
  text: string,
  art: "primary" | "secondary" | "link",
) =>
  art === "link"
    ? `<a class="lp-header__link" href="${href}">${text}</a>`
    : `<a class="lp-button lp-button--${art}" href="${href}">${text}</a>`;

export function faq(
  id: string,
  eintraege: { frage: string; antwort: string; annahme?: string }[],
): string {
  const items = eintraege
    .map(
      (e, i) => `            <ui-accordion-item value="${id}-${i}">
              <ui-accordion-header>
                <h3><ui-accordion-trigger><button type="button" aria-expanded="${i === 0}">${e.frage}</button></ui-accordion-trigger></h3>
              </ui-accordion-header>
              <ui-accordion-panel${i === 0 ? "" : " hidden"}>
                <p>${e.annahme ? `${e.antwort}${hinweis(` ${e.annahme}`)}` : e.antwort}</p>
              </ui-accordion-panel>
            </ui-accordion-item>`,
    )
    .join("\n");
  return `          <ui-accordion default-value="${id}-0">\n${items}\n          </ui-accordion>`;
}
