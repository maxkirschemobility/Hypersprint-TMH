/**
 * Erzeugt die Landingpage für Installateure (pages/eyondhome-partner.html).
 * Quelle: Status der Installer Journey (Matthias, 02.12.2026 16:43) und Entscheidungen zum
 * Installer-Programm (01.12.2026). Registrierung und Portal laufen in der React-App (APP_URL).
 *
 * Aufruf: pnpm generate:partner  (optional APP_URL=https://…)
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { eyebrow, faq, hinweis, link, seite, testmodus } from "./eyond/layout.js";

const APP = (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
const REGISTRIERUNG = `${APP}/partner/#anmeldung`;
const PORTAL = `${APP}/partner/#leads`;
const KOMPATIBILITAET = `${APP}/kompatibilitaet/`;
const RECHNER = `${APP}/installateur/`;
const ZEITRAFFER = `${APP}/zeitraffer/`;
/** Referenz laut Installer Journey: bestehende Partnerseite für das Großhandelsangebot. */
const SHOP = "https://www.mobilityhouse.com/de_de/partners";

const karte = (
  titel: string,
  text: string,
  extra = "",
) => `            <article class="lp-card">
              <h3>${titel}</h3>
              <p>${text}</p>${extra}
            </article>`;

const schritt = (
  nr: number,
  titel: string,
  text: string,
) => `            <article class="lp-card">
              <p class="lp-stat__value">${nr}</p>
              <h3>${titel}</h3>
              <p>${text}</p>
            </article>`;

const fragen = [
  {
    frage: "Was kostet mich die Partnerschaft?",
    antwort:
      "Im Pilot nichts: keine Grundgebühr und keine Gebühr pro Lead. Die Konditionen nach dem Pilot legen wir gemeinsam mit den Pilotpartnern fest.",
  },
  {
    frage: "Welche Voraussetzungen brauche ich?",
    antwort:
      "Du bist im Installateurverzeichnis eines Netzbetreibers eingetragen und installierst Wallboxen oder PV-Anlagen. Den Rest zu ChargeLine BiDi und eyond HEMS lernst du in kurzen Erklärvideos.",
  },
  {
    frage: "Wer hilft mir, wenn es hakt?",
    antwort:
      "Auf Wunsch begleitet dich beim ersten Bidi-Projekt ein Technik-Coach bis zur Inbetriebnahme. Danach erreichst du unseren Support.",
    annahme:
      "Annahme: Wie wir den Support mit Solar Manager aufteilen, klären wir noch.",
  },
  {
    frage: "Woher kommen die Kunden?",
    antwort:
      "Von beiden Seiten. eyond bringt Anfragen aus deiner Region, du bringst eigene Kunden ein. Beides zahlt auf deinen Pro Score ein. Premium-Partner bekommen später vorqualifizierte Anfragen.",
  },
];

const html = seite({
  titel: "Entwurf: Werde eyond Partner",
  beschreibung:
    "Für Elektro- und Solarfachbetriebe: Werde Partner für bidirektionales Laden mit ChargeLine BiDi und eyond HEMS.",
  uiSdk: true,
  nav: `          ${link("#angebot", "Angebot", "link")}
          ${link("#vorteile", "Vorteile", "link")}
          ${link("#portal", "Portal", "link")}
          ${link("#faq", "FAQ", "link")}
          ${link(REGISTRIERUNG, "Partner werden", "primary")}`,
  main: `      <section class="lp-hero lp-hero--split">
        <div class="lp-container lp-hero__grid">
          <div>
            <p class="lp-hero__eyebrow">${eyebrow("Für Elektro- und Solarfachbetriebe")}</p>
            <h1>Partnerschaft auf Augenhöhe</h1>
            <p class="lp-hero__lead">Wir machen dich Bidi-ready, und das erste Projekt machen wir gemeinsam. Du hast ein starkes Backup im Rücken.</p>
            <p class="lp-status"><span class="lp-status__punkt" aria-hidden="true"></span><b>Kompatibilitätscheck aktiv</b> · prüft Anlagen deiner Kunden in Sekunden</p>
            <div class="lp-actions">
              ${link(REGISTRIERUNG, "Jetzt Partner werden", "primary")}
              ${link(PORTAL, "Zum Installer-Portal", "secondary")}
            </div>
          </div>
          <img class="lp-media" src="/_design-system/media/hero-landschaft.webp" alt="Windräder auf einer grünen Wiese unter blauem Himmel" width="640" height="427">
        </div>
      </section>

      <section class="lp-section lp-section--white" id="angebot">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Was du deinen Kunden anbietest</p>
            <h2>Das E-Auto wird zum Stromspeicher fürs Haus</h2>
            <p class="lp-lead">Ein System aus Wallbox und Energiemanagement, das du installierst und in Betrieb nimmst.</p>
          </div>
          <div class="lp-grid lp-grid--3">
${karte("ChargeLine BiDi und eyond HEMS", "Die bidirektionale Wallbox und das Energiemanagement als Paket. UVP 3.789 €, du kaufst zu Partner-Shop-Preisen.")}
${karte("Vehicle-to-Home", "Das Auto versorgt das Haus mit Strom, zum Beispiel abends mit Solarstrom vom Tag.")}
${karte("Später Vehicle-to-Grid", "Mit einem passenden Tarif als Add-on gibt das Auto Strom ins Netz zurück. In Vorbereitung.")}
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--neutral" id="vorteile">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Warum mit eyond</p>
            <h2>Was du von der Partnerschaft hast</h2>
          </div>
          <div class="lp-grid lp-grid--2">
${karte("Bidi-ready in wenigen Tagen", "Kurze Erklärvideos statt Schulungstag. Du lernst, wann es dir passt.")}
${karte("Das erste Projekt auf Wunsch zusammen", "Auf Wunsch ist ein Technik-Coach als starkes Backup im Rücken dabei, von der Planung bis zur Inbetriebnahme.")}
${karte("Leads von beiden Seiten", "eyond bringt Anfragen aus deiner Region, du bringst deine Kunden ein. Beides zahlt auf deinen Pro Score ein.")}
${karte("Deine Marge bleibt bei dir", "Du kaufst zu Partner-Shop-Preisen. Auf deine ersten 10 Bestellungen bekommst du 10 % Rabatt, Leads sind im Pilot kostenlos.")}
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--white" id="portal">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Installer-Portal</p>
            <h2>Alles für deine Projekte an einem Ort</h2>
            <p class="lp-lead">Nach der Registrierung findest du im Portal alle Infos und Hilfen, mit denen du Fragen selbst klärst und deine Projekte direkt voranbringst.</p>
          </div>
          <div class="lp-grid lp-grid--3">
${karte("Kompatibilitätscheck", "Passen Wechselrichter, HEMS und Fahrzeug deines Kunden zur Wallbox? Du siehst es, bevor du losfährst.", `\n              <div class="lp-actions">${link(KOMPATIBILITAET, "Check ausprobieren", "secondary")}</div>`)}
${karte("Wirtschaftlichkeit je Kunde", "Investition, Einsparung und Amortisation für deinen Kunden, als Grundlage fürs Angebot.", testmodus() ? "" : `\n              <div class="lp-actions">${link(RECHNER, "Rechner ansehen", "secondary")}</div>`)}
${karte("Für den Kundentermin", "Ein animierter Beispieltag zeigt deinem Kunden, wie Auto, Haus und Tarif zusammenarbeiten.", `\n              <div class="lp-actions">${link(ZEITRAFFER, "Zeitraffer zeigen", "secondary")}</div>`)}
${karte("Weiterbildung", "Mach dich fit für dein nächstes Projekt: Hier findest du Material, mit dem du dein Wissen auffrischst und erweiterst.")}
${karte("Checklisten für die Praxis", "Nichts vergessen, von der Planung bis zur Inbetriebnahme, mit kurzen Videos, wenn du es genauer sehen willst.")}
${karte("Kundenerklärungen", "Smart Meter, Anmeldung beim Netzbetreiber und deine Rolle, einfach erklärt zum Weitergeben.")}
${karte("Dokumente und Material", "Datenblätter, Infomaterial zum Bestellen und deine Projektunterlagen.")}
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--neutral" id="ablauf">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">So wirst du Partner</p>
            <h2>In vier Schritten zum ersten Bidi-Projekt</h2>
          </div>
          <div class="lp-grid lp-grid--4">
${schritt(1, "Registrieren", "Betrieb, Einsatzgebiet und Gewerke angeben. Dauert etwa 2 Minuten.")}
${schritt(2, "Videos ansehen", "Drei kurze Erklärvideos, zusammen etwa 8 Minuten.")}
${schritt(3, "Erstes Projekt", "Du möchtest Unterstützung? Auf Anfrage begleitet dich ein Technik-Coach, bis das Auto ins Haus einspeist.")}
${schritt(4, "Leads bekommen", "Anfragen aus deiner Region kommen direkt zu dir.")}
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--white" id="shop">
        <div class="lp-container lp-media-split">
          <div>
            <p class="lp-eyebrow">Partner-Shop</p>
            <h2>Hardware zu Partnerpreisen</h2>
            <p class="lp-lead">ChargeLine BiDi, eyond HEMS und Zubehör bestellst du im Partner-Shop, vorkonfiguriert auf die Baustelle oder in deinen Betrieb.</p>
            <div class="lp-actions">
              ${link(SHOP, "Zum Partner-Shop", "secondary")}
            </div>
          </div>
${hinweis(`          <article class="lp-card">
            <h3>Hinweis zum Entwurf</h3>
            <p>Der Link führt vorerst auf die bestehende Partnerseite für das Großhandelsangebot. Den eyond-Shop für Partner gibt es noch nicht.</p>
          </article>
`)}        </div>
      </section>

      <section class="lp-section lp-section--neutral" id="faq">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Häufige Fragen</p>
            <h2>Was Installateure uns fragen</h2>
          </div>
${faq("partner", fragen)}
        </div>
      </section>

      <section class="lp-section lp-section--white lp-cta" id="cta">
        <div class="lp-container">
          <div class="lp-cta__box">
            <h2>Werde einer der ersten Bidi-Partner</h2>
            <p class="lp-lead">Im Pilot starten 10 bis 15 Betriebe. Die Registrierung dauert etwa 2 Minuten.</p>
            <div class="lp-actions">
              ${link(REGISTRIERUNG, "Jetzt Partner werden", "primary")}
            </div>
          </div>
        </div>
      </section>`,
});

writeFileSync(join(import.meta.dirname, "..", "pages", "eyondhome-partner.html"), html);
console.log(`pages/eyondhome-partner.html erzeugt, App: ${APP}`);
