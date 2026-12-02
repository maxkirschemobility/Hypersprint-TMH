import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { after, describe, it } from "node:test";

const root = join(import.meta.dirname, "..");
const datei = join(root, "pages", "eyondhome-partner.html");
const vorher = existsSync(datei) ? readFileSync(datei, "utf8") : null;

const erzeuge = (testmodus: string): string => {
  execFileSync("pnpm", ["generate:partner"], {
    cwd: root,
    env: { ...process.env, TESTMODUS: testmodus, APP_URL: "https://x.test" },
    stdio: "pipe",
  });
  return readFileSync(datei, "utf8");
};

describe("Partner-Seite im Testmodus", () => {
  after(() => {
    if (vorher !== null) writeFileSync(datei, vorher);
  });

  it("verlinkt im Testmodus nicht auf /installateur/, die Karte bleibt", () => {
    const html = erzeuge("1");
    assert.doesNotMatch(html, /\/installateur\//);
    assert.match(html, /Wirtschaftlichkeit je Kunde/);
  });

  it("verlinkt ohne Testmodus auf den Rechner", () => {
    assert.match(erzeuge("0"), /https:\/\/x\.test\/installateur\//);
  });
});
