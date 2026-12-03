import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { konfiguratorUrl, SEGMENTE, type Segment } from "../scripts/waerme/inhalte.js";
import { mail } from "../scripts/waerme/seiten.js";

describe("Mail-CTA", () => {
  it("zeigt auf die Landingpage mit Konfigurator in der App", () => {
    assert.equal(
      konfiguratorUrl("https://app.example/", "medium", "ohne"),
      "https://app.example/eyond-home/?segment=medium&amp;sm=ohne",
    );
  });

  it("baut den Link in die Mail ein", () => {
    const seg = SEGMENTE[0] as Segment;
    const html = mail(
      seg,
      "mit",
      konfiguratorUrl("https://app.example", seg.id, "mit"),
    );
    assert.match(
      html,
      /href="https:\/\/app\.example\/eyond-home\/\?segment=hot&amp;sm=mit"/,
    );
  });
});

describe("Mails ohne Preise", () => {
  it("keine Mail nennt Preise oder Euro-Beträge", () => {
    for (const seg of SEGMENTE as Segment[]) {
      for (const sm of ["mit", "ohne"] as const) {
        const html = mail(seg, sm, konfiguratorUrl("https://app.example", seg.id, sm));
        assert.doesNotMatch(html, /€|UVP|Euro/, `${seg.id}-${sm}`);
      }
    }
  });
});
