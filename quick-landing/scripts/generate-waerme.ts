/**
 * Erzeugt die Vorschau der Customer Journey „Wärme-Segmente“ als Folder Page pages/eyondhome-waerme/:
 * Auswahl (index.html) → 6 E-Mailings (<segment>-<mit|ohne>-sm-mail.html) → 6 Landingpages.
 * Der CTA der Landingpages springt in die Bestellstrecke der React-App (BESTELL_URL).
 *
 * Aufruf: pnpm generate:waerme  (optional BESTELL_URL=https://…/bestellung/)
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  AUSWAHL,
  datei,
  name,
  ORDNER,
  SEGMENTE,
  type SmartMeter,
} from "./waerme/inhalte.js";
import { auswahl, landingpage, mail } from "./waerme/seiten.js";

const BESTELL_URL = process.env.BESTELL_URL ?? "http://localhost:3000/bestellung/";
const ZIEL = join(import.meta.dirname, "..", "pages", ORDNER);

const dateien: Record<string, string> = { [AUSWAHL]: auswahl() };
for (const s of SEGMENTE) {
  for (const sm of ["mit", "ohne"] as SmartMeter[]) {
    const lp = name(s.id, sm);
    dateien[`${lp}-mail`] = mail(s, sm, datei(lp));
    dateien[lp] = landingpage(s, sm, BESTELL_URL);
  }
}

rmSync(ZIEL, { recursive: true, force: true });
mkdirSync(ZIEL, { recursive: true });
for (const [n, html] of Object.entries(dateien)) {
  writeFileSync(join(ZIEL, datei(n)), html);
}
console.log(
  `${Object.keys(dateien).length} Seiten in pages/${ORDNER}/ erzeugt, Bestellstrecke: ${BESTELL_URL}`,
);
