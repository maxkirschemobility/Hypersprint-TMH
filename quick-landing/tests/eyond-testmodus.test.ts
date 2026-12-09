import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { SEGMENTE, type Segment } from "../scripts/waerme/inhalte.js";
import { auswahl, landingpage, mail } from "../scripts/waerme/seiten.js";

const seg = SEGMENTE[0] as Segment;

const seiten = (): string[] => [
  auswahl(),
  mail(seg, "ohne", "x.html"),
  landingpage(seg, "ohne", "https://x/bestellung/"),
];

describe("Testmodus", () => {
  afterEach(() => {
    delete process.env.TESTMODUS;
  });

  it("blendet Entwurfs- und Annahme-Hinweise aus", () => {
    process.env.TESTMODUS = "1";
    for (const html of seiten()) {
      assert.doesNotMatch(html, /Vorschau-Entwurf/);
      assert.doesNotMatch(html, /Annahme/);
      assert.doesNotMatch(html, /Entwurf:/);
      assert.doesNotMatch(html, /Platzhalter/);
      assert.doesNotMatch(html, /Offering Studio/);
    }
    assert.match(auswahl(), /Schritt 1 von 3/);
  });

  it("zeigt die Hinweise ohne Testmodus", () => {
    const html = landingpage(seg, "ohne", "https://x/bestellung/");
    assert.match(html, /Vorschau-Entwurf/);
    assert.match(html, /Annahme/);
  });

  it("zeigt die Status-Pille auch im Testmodus", () => {
    process.env.TESTMODUS = "1";
    const html = landingpage(seg, "mit", "https://x/bestellung/");
    assert.match(html, /lp-status/);
    assert.match(html, /Energy Manager aktiv/);
  });
});
