/** Vorlagen für Auswahl, E-Mailing und Landingpage der Wärme-Segmente. */

import { eyebrow, faq, hinweis, link, seite, testmodus } from "../eyond/layout.js";
import {
  AUSWAHL,
  CTA,
  datei,
  name,
  PREIS,
  SEGMENTE,
  type Segment,
  SMART_METER,
  type SmartMeter,
} from "./inhalte.js";

const SM_TEXT: Record<SmartMeter, string> = {
  mit: "mit Smart Meter",
  ohne: "ohne Smart Meter",
};
const de = (n: number) => n.toLocaleString("de-DE");

export function auswahl(): string {
  const karten = SEGMENTE.map(
    (s) => `            <article class="lp-card lp-choice">
              <p class="lp-eyebrow">Segment ${s.name}</p>
              <h3>${s.infrastruktur}</h3>
              <p class="lp-choice__meta">${de(s.kontakte.mit + s.kontakte.ohne)} Kontakte im CRM, davon ${de(s.kontakte.mit)} mit Smart Meter</p>
              <div class="lp-actions">
                ${link(datei(`${name(s.id, "mit")}-mail`), "Mit Smart Meter", "primary")}
                ${link(datei(`${name(s.id, "ohne")}-mail`), "Ohne Smart Meter", "secondary")}
              </div>
            </article>`,
  ).join("\n");
  return seite({
    titel: "Entwurf: Welche Zielgruppe bist du?",
    beschreibung:
      "Vorschau der Customer Journey Wärme-Segmente: Zielgruppe wählen, E-Mailing ansehen, zur Landingpage springen.",
    main: `      <section class="lp-hero">
        <div class="lp-container lp-hero__grid">
          <div>
            <p class="lp-hero__eyebrow">${eyebrow("Schritt 1 von 3")}</p>
            <h1>Zu welcher Zielgruppe gehörst du?</h1>
            <p class="lp-hero__lead">Wähle aus, was bei dir zu Hause schon installiert ist. Danach siehst du das E-Mailing für diese Zielgruppe und kommst von dort auf die passende Landingpage.</p>
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--neutral">
        <div class="lp-container">
          <div class="lp-grid lp-grid--3">
${karten}
          </div>
          <p class="lp-lead">Grundlage: CRM-Export, nur Endkund:innen in Deutschland mit Einwilligung zur Werbung. 72 Kontakte ohne Angabe zum Smart Meter sind keiner Variante zugeordnet.</p>
        </div>
      </section>`,
  });
}

export function mail(s: Segment, sm: SmartMeter, ziel: string): string {
  const absaetze = [...s.mail.absaetze];
  if (sm === "ohne") absaetze.splice(absaetze.length - 1, 0, SMART_METER.mailAbsatz);
  return seite({
    titel: `Entwurf: E-Mailing ${s.name}, ${SM_TEXT[sm]}`,
    beschreibung: `Vorschau des E-Mailings für Segment ${s.name}, ${SM_TEXT[sm]}.`,
    nav: `          ${link(datei(AUSWAHL), "Andere Zielgruppe", "link")}`,
    main: `      <section class="lp-hero">
        <div class="lp-container lp-hero__grid">
          <div>
            <p class="lp-hero__eyebrow">${eyebrow("Schritt 2 von 3")}</p>
            <h1>Dein E-Mailing</h1>
            <p class="lp-hero__lead">Segment ${s.name}: ${s.infrastruktur}, ${SM_TEXT[sm]}. Klick auf den Button in der Mail, um zur Landingpage zu kommen.</p>
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--neutral">
        <div class="lp-container">
          <article class="lp-mail" aria-label="Vorschau E-Mailing">
            <div class="lp-mail__meta">
              <p><b>Von</b><span>eyond</span></p>
              <p><b>Betreff A</b><span>${s.mail.betreffA}</span></p>
              <p><b>Betreff B</b><span>${s.mail.betreffB}</span></p>
              <p><b>Preheader</b><span>${s.mail.preheader}</span></p>
            </div>
            <div class="lp-mail__brand">
              <img src="/_design-system/media/eyond-logo-weiss.svg" alt="eyond" width="87" height="28">
            </div>
            <div class="lp-mail__body">
              <h2>${s.mail.headline}</h2>
              <p>Hallo Vorname,</p>
${absaetze.map((a) => `              <p>${a}</p>`).join("\n")}
              <div class="lp-actions">
                ${link(ziel, CTA, "primary")}
              </div>
              <p>Viele Grüße<br>Dein eyond Team</p>
            </div>
            <p class="lp-mail__footer">Du bekommst diese E-Mail, weil du eingewilligt hast, Informationen von The Mobility House zu erhalten. Abmeldelink folgt. Versand nach Freigabe über HubSpot.</p>
          </article>
        </div>
      </section>`,
  });
}

function smartMeterSektion(): string {
  return `      <section class="lp-section lp-section--white" id="smart-meter">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Smart Meter</p>
            <h2>Den Smart Meter übernehmen wir</h2>
            <p class="lp-lead">Für das System brauchst du einen Smart Meter. Unser Partner Metrify baut ihn für dich ein.</p>
          </div>
          <div class="lp-grid lp-grid--3">
            <article class="lp-card"><p class="lp-stat__value">${SMART_METER.einbau}</p><p class="lp-stat__label">für den Einbau</p></article>
            <article class="lp-card"><p class="lp-stat__value">99 €</p><p class="lp-stat__label">Messkosten pro Jahr, ungefähr</p></article>
            <article class="lp-card"><p class="lp-stat__value">6–8</p><p class="lp-stat__label">Wochen bis zum Einbau${hinweis(" (Annahme)")}</p></article>
          </div>
        </div>
      </section>
`;
}

export function landingpage(s: Segment, sm: SmartMeter, bestellUrl: string): string {
  const ziel = `${bestellUrl}?segment=${s.id}&amp;sm=${sm}`;
  const fragen = [
    {
      frage: "Ist das nicht viel teurer als eine normale Wallbox?",
      antwort: `Du bekommst ein Komplettpaket aus Wallbox und HEMS für ${PREIS.paket} UVP. Dein Installateur kann dir passende Finanzierungs- oder Ratenmodelle anbieten.`,
      annahme: "Annahme: Finanzierung ist verfügbar.",
    },
    ...(sm === "ohne"
      ? [
          {
            frage: "Brauche ich einen Smart Meter?",
            antwort: `Ja. Unser Partner Metrify baut ihn kostenfrei ein, innerhalb von ${SMART_METER.dauer}${hinweis(" (Annahme)")}. Die Messkosten liegen bei ${SMART_METER.messkosten}.`,
          },
        ]
      : []),
    {
      frage: "Passt das zu meinem Auto?",
      antwort:
        "Dein Auto muss bidirektional laden können. Bei der Anfrage prüfen wir kurz, ob Auto und Haus zusammenpassen.",
    },
    {
      frage: "Was muss ich an meinem Haus ändern?",
      antwort:
        "Dein Installateur prüft vor dem Termin Zählerschrank und Netzanschluss. Mit Fotos aus der Anfrage geht das oft ohne zusätzlichen Vor-Ort-Termin.",
      annahme: "Annahme, Installer-Journey prüfen.",
    },
    {
      frage: "Lohnt sich das wirklich?",
      antwort:
        "Das hängt von deinem Verbrauch, deinem Tarif und davon ab, wie lange dein Auto zu Hause steht. Der Rechner oben zeigt es dir bald für dein Haus.",
    },
  ];
  const vorteile = s.lp.vorteile
    .map(
      (v) => `            <article class="lp-card">
              <img src="/_design-system/media/${v.icon}.svg" alt="" width="48" height="48">
              <h3>${v.titel}</h3>
              <p>${v.text}</p>
            </article>`,
    )
    .join("\n");

  return seite({
    titel: `Entwurf: ${s.lp.headline}`,
    beschreibung: `Vorschau der Landingpage für Segment ${s.name}, ${SM_TEXT[sm]}. Bidirektionale Wallbox ChargeLine BiDi und eyond HEMS.`,
    uiSdk: true,
    nav: `          ${link(datei(`${name(s.id, sm)}-mail`), "Zum E-Mailing", "link")}
          ${link("#vorteile", "Vorteile", "link")}
          ${link("#angebot", "Angebot", "link")}
          ${link("#faq", "FAQ", "link")}
          ${link(ziel, "Angebot prüfen", "primary")}`,
    main: `      <section class="lp-hero lp-hero--split">
        <div class="lp-container lp-hero__grid">
          <div>
            <p class="lp-hero__eyebrow">${eyebrow("Schritt 3 von 3", `Segment ${s.name}, ${SM_TEXT[sm]}`)}</p>
            <h1>${s.lp.headline}</h1>
            <p class="lp-hero__lead">${s.lp.lead}</p>
            <p class="lp-hero__lead">Paket aus Wallbox und HEMS: ${PREIS.paket} UVP</p>
            <p class="lp-status"><span class="lp-status__punkt" aria-hidden="true"></span><b>Energy Manager aktiv</b> · ${s.lp.status}</p>
            <div class="lp-actions">
              ${link(ziel, CTA, "primary")}
              ${link("#vorteile", "So funktioniert es", "secondary")}
            </div>
          </div>
          <img class="lp-media" src="/_design-system/media/hero-landschaft.webp" alt="Windräder auf einer grünen Wiese unter blauem Himmel" width="640" height="427">
        </div>
      </section>

      <section class="lp-section lp-section--white" id="vorteile">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Deine Vorteile</p>
            <h2>${s.lp.vorteileTitel}</h2>
            <p class="lp-lead">${s.lp.vorteileLead}</p>
          </div>
          <div class="lp-grid lp-grid--3">
${vorteile}
          </div>
        </div>
      </section>

      <section class="lp-section lp-section--neutral" id="angebot">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Angebot</p>
            <h2>Ein System statt Einzellösungen</h2>
            <p class="lp-lead">Dein Installateur prüft, was bei dir schon da ist. Danach bekommst du das passende Paket.</p>
          </div>
          <div class="lp-grid lp-grid--2">
            <article class="lp-card">
              <h3>ChargeLine BiDi und eyond HEMS</h3>
              <p class="lp-stat__value">${PREIS.paket}</p>
              <p class="lp-stat__label">UVP: Wallbox ${PREIS.bidi} und HEMS ${PREIS.hems}</p>
              <p>Für dich, wenn du noch keine Wallbox hast oder deine Wallbox nicht bidirektional laden kann.</p>
            </article>
            <article class="lp-card">
              <h3>Nur eyond HEMS</h3>
              <p class="lp-stat__value">${PREIS.hems}</p>
              <p class="lp-stat__label">UVP</p>
              <p>Für dich, wenn deine vorhandene Wallbox schon zur bidirektionalen Funktion passt.</p>
            </article>
          </div>
          <p class="lp-lead">${PREIS.hinweis}</p>
        </div>
      </section>

${sm === "ohne" ? smartMeterSektion() : ""}      <section class="lp-section lp-section--${sm === "ohne" ? "neutral" : "white"}" id="ersparnis">
        <div class="lp-container lp-media-split">
          <div>
            <p class="lp-eyebrow">Lohnt sich das?</p>
            <h2>Was dir das im Jahr bringt</h2>
            <p class="lp-lead">Hier zeigt dir bald ein Rechner deine Ersparnis und deine Vergütung pro Jahr, auf Basis deines Verbrauchs und der Zeit, in der dein Auto zu Hause steht.</p>
          </div>
          <article class="lp-card">
${
  testmodus()
    ? `            <h3>Deine Ersparnis berechnen</h3>
            <p>Bald rechnen wir hier mit deinem Verbrauch und der Zeit, in der dein Auto zu Hause steht, aus, was du im Jahr sparst.</p>
`
    : `            <h3>Platzhalter Tarifrechner</h3>
            <p>Eingabe: Jahresverbrauch und Standzeiten. Ausgabe: Ersparnis und Vergütung pro Jahr. Formeln kommen aus dem Offering Studio.</p>
`
}${hinweis(`            <p>Annahme laut Material: 12 ct pro angesteckter Stunde im V2G-Modus, Einspeisevergütung zum Arbeitspreis plus 15 %. Voraussetzungen noch offen.</p>
`)}          </article>
        </div>
      </section>

      <section class="lp-section lp-section--${sm === "ohne" ? "white" : "neutral"}" id="faq">
        <div class="lp-container">
          <div class="lp-section__header">
            <p class="lp-eyebrow">Häufige Fragen</p>
            <h2>Was du wissen willst</h2>
          </div>
${faq(`${s.id}-${sm}`, fragen)}
        </div>
      </section>

      <section class="lp-section lp-section--${sm === "ohne" ? "neutral" : "white"} lp-cta" id="cta">
        <div class="lp-container">
          <div class="lp-cta__box">
            <h2>Passt das zu deinem Haus?</h2>
            <p class="lp-lead">Gib deine Postleitzahl ein und beschreib dein Haus in wenigen Minuten. Ein Installateur in deiner Nähe meldet sich mit einem Angebot.</p>
            <div class="lp-actions">
              ${link(ziel, CTA, "primary")}
            </div>
          </div>
        </div>
      </section>`,
  });
}
