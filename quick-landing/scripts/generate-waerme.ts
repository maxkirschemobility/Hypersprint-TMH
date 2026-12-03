/**
 * Erzeugt die Vorschau der Customer Journey „Wärme-Segmente“ als Folder Page pages/eyondhome-waerme/:
 * Auswahl (index.html) → 6 E-Mailings (<segment>-<mit|ohne>-sm-mail.html) → Endkunden-Landingpage
 * mit Konfigurator in der React-App (APP_URL/eyond-home/?segment=…&sm=…).
 * Die 6 alten Landingpages werden weiter als Archiv erzeugt; ihr CTA springt in die Bestellstrecke (BESTELL_URL).
 *
 * Aufruf: pnpm generate:waerme  (optional APP_URL=https://…, BESTELL_URL=https://…/bestellung/)
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  AUSWAHL,
  datei,
  konfiguratorUrl,
  name,
  ORDNER,
  SEGMENTE,
  type SmartMeter,
} from "./waerme/inhalte.js";
import { auswahl, landingpage, mail } from "./waerme/seiten.js";

const APP_URL = (process.env.APP_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const BESTELL_URL = process.env.BESTELL_URL ?? `${APP_URL}/bestellung/`;
const ZIEL = join(import.meta.dirname, "..", "pages", ORDNER);

const dateien: Record<string, string> = { [AUSWAHL]: auswahl() };
for (const s of SEGMENTE) {
  for (const sm of ["mit", "ohne"] as SmartMeter[]) {
    const lp = name(s.id, sm);
    dateien[`${lp}-mail`] = mail(s, sm, konfiguratorUrl(APP_URL, s.id, sm));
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
