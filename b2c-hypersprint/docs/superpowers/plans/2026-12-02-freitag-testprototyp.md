# Testprototyp für Freitag (04.12.2026) – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Am Freitag läuft auf AWS (CloudFront, Basic Auth) ein Prototyp, mit dem je 5 Endkund:innen und 5 Installateure moderiert durch ihre Strecke geführt werden: Newsletter → Landingpage → Bestellstrecke bzw. Installer-Landingpage → Partner-App → Werkzeuge für den Kundentermin.

**Architecture:** `b2c-hypersprint` bleibt die eine deployte Anwendung (Next.js Static Export auf S3/CloudFront, FastAPI auf Fargate für Feedback). Der heutige Stand wird per Tag und Branch gesichert. Auf `main` fliegt alles raus, was im Test nicht vorkommt. Die statischen Landingpages und Mails aus `Hypersprint-TMH/quick-landing` werden per Sync-Skript als fertiges HTML nach `apps/web/public/` kopiert und vom selben CloudFront ausgeliefert. Eine neue Startseite `/` ist der Test-Hub mit je einer Strecke pro Zielgruppe und einem Leitfaden für die Moderation.

**Tech Stack:** Next.js 15 (`output: 'export'`), React 19, Vitest, FastAPI, AWS CDK, GitLab CI (iteragit), quick-landing (tsx-Generatoren, pnpm).

**Spec:** Kein eigenes Spec-Dokument. Grundlage sind dieser Chat vom 02.12.2026 und die Quellen im Repo `Hypersprint-TMH`:
- `10-capabilities/customer-journey/lieferungen/20261202-umsetzungspaket-endkunden-waerme-segmente.md`
- `10-capabilities/installer-journey/status.md` (16:43)
- `20-gate/vorlagen/20261202-vorlage-wer-am-freitag-getestet-wird.md`

## Global Constraints

- Seitentexte Deutsch, Du-Ansprache. Kein `deploy-landing-page` (veröffentlicht auf go.mobilityhouse.com).
- Nichts aus dem Test speichert personenbezogene Daten. Ausnahme: Feedback-Board, aber nur Screenshot und Kommentar. Testpersonen geben Beispieldaten ein.
- Zugriff nur über die Basic Auth von CloudFront (`WEB_PASSWORD`). Seiten haben `noindex`.
- Preise: ChargeLine BiDi 2.999 €, HEMS 799 €, Paket 3.798 €, immer als UVP und ohne Installation.
- `cdk deploy` macht nur die Pipeline. Claude darf kein `cdk deploy` ausführen (per Settings gesperrt).
- Gate vor jedem Commit in `b2c-hypersprint`: `npm run check`. In `quick-landing`: `pnpm validate && pnpm build`.
- Code-Freeze: Donnerstag 20:00. Am Freitag nur noch Hotfixes für Fehler, die eine Session blockieren, und nicht während laufender Sessions.

## Entscheidungen vor dem Start (Mi abend / Do 09:00)

| # | Frage | Empfehlung | Wer |
|---|---|---|---|
| E1 | Wie wird gesichert? | Tag `backup/2026-12-02-vor-testprototyp` und Branch `backup/alter-prototyp`. Auf `main` werden die nicht benötigten Routen gelöscht (Liste in Task 2). Kein kopierter Ordner, der Tests und Build verdoppelt. | Daniel |
| E2 | 5+5 oder 2+2 Testpersonen? | 5+5 ist möglich mit 2 parallelen Moderationsteams und 45 Minuten pro Session (rund 2,5 Stunden je Team). Die Gate-Vorlage des Validation Lab muss angepasst werden. | validation-lab, Gate Do 12:40 |
| E3 | Fixpreis oder Flex-Tarif? | Bis zur Entscheidung neutral bleiben („Tarif als Add-on“). Zeitraffer und Tarifrechner zeigen Beispiele mit dem Hinweis „Beispieltag“. | offering-studio, Gate Do 12:40 |
| E4 | Welche Strecke sieht Endkunde 1 bis 5? | Je Person ein Segment, das zu ihrem echten Haus passt. Die Moderation wählt es im Test-Hub. | validation-lab |
| E5 | Endgeräte | Endkund:innen nutzen ihr eigenes Smartphone über einen QR-Code, Installateure ein Tablet. Fallback ist ein Laptop der Moderation. | validation-lab |

## Review Focus

1. **Basic Auth auf dem Smartphone:** Der erste Aufruf über einen QR-Code muss auf iOS Safari und Android Chrome den Login-Dialog zeigen, danach laden alle Unterseiten ohne neuen Login. → Smoke-Test in Task 6.
2. **Links zwischen den Systemen:** Kein Link darf auf `localhost` zeigen, alle Sprünge von der Landingpage in die App bleiben auf derselben CloudFront-Domain. → Test in Task 3.
3. **Ordner-URLs der statischen Seiten:** `/eyondhome-waerme/` und `/eyondhome-waerme/hot-mit-sm.html` müssen hinter der CloudFront-Function auflösen, die `…/index.html` ergänzt. → Smoke-Test in Task 6.
4. **Entwurfs- und Annahme-Hinweise:** Testpersonen dürfen „Vorschau-Entwurf“ und „Annahme:“ nicht sehen, die Moderation schon. → Test in Task 4.
5. **Abbruch mitten in der Strecke:** „Zurück“ im Browser und ein Neuladen in der Bestellstrecke dürfen keinen weißen Bildschirm erzeugen, ein Neustart bei Schritt 1 ist in Ordnung. → Smoke-Test in Task 6.

---

### Task 1: Deploy-Pfad nachweisen (vor allem anderen)

Die Pipeline ist laut README nie vollständig durchgelaufen. Ohne Deploy gibt es keinen Freitag.

**Files:**
- Modify: `README.md` (Abschnitt Stand: Pipeline-Status, URL)

- [ ] **Step 1:** Daniel öffnet in iteragit die Pipelines von `main` (Commits `9b6c780` bis `e610fc3`) und notiert den Status von `test`, `build:web`, `package:api` und `deploy:web`.
- [ ] **Step 2:** Bei grünem `deploy:web` die CloudFront-URL aus dem Job-Log übernehmen, als `PROTOTYP_URL` notieren und im Browser mit Basic Auth öffnen. Erwartet: Die Startseite lädt, `/zeitraffer/` und `/bestellung/` laden.
- [ ] **Step 3:** Bei rotem Job das Job-Log hier einfügen. Claude behebt den Fehler mit einem neuen Commit (ECR-Tags sind unveränderlich, also keinen Job neu starten) und prüft erneut. Zeitbox bis Do 11:00. Danach greift Fallback F1 (siehe unten).
- [ ] **Step 4:** Damit Claude den Status selbst prüfen kann: `! glab auth login --hostname iteragit.iteratec.de` mit Daniels eigenem Token. Erwartet: `glab ci status` zeigt die Pipeline von `main`.
- [ ] **Step 5:** `PROTOTYP_URL` und den Pipeline-Status in `README.md` unter „Stand“ eintragen. Commit `docs: Pipeline-Status und Prototyp-URL`.

**Interfaces:**
- Produces: `PROTOTYP_URL` (z. B. `https://dxxxx.cloudfront.net`). Task 3 nutzt sie als `APP_URL`.

### Task 2: Alten Stand sichern und die App auf den Test zuschneiden

**Files:**
- Delete: `apps/web/app/c/`, `apps/web/app/dashboard/`, `apps/web/app/journey/`, `apps/web/components/ChannelPage.tsx`, `apps/web/components/Dashboard.tsx`, `apps/web/components/Journey.tsx`, `apps/web/components/JourneyStrecke.tsx`, `apps/web/content/channels/`, `apps/web/content/dashboard/`, `apps/web/content/journey/`, `apps/web/content/integrated-journey/`, `apps/web/test/channels.test.tsx`, `apps/web/test/dashboard.test.tsx`, `apps/web/test/journey.test.tsx`, `apps/web/test/integrated-journey.test.ts`
- Keep: `bestellung`, `zeitraffer`, `partner`, `installateur`, `kompatibilitaet`, `tarifrechner`, `feedback`, `components/feedback`, `lib/*` mit Tests, die noch gebraucht werden, `apps/api`, `infra`
- Modify: `README.md`, `CLAUDE.md` (Hinweis auf den Backup-Branch)

> Vor dem Löschen prüfen, ob Baukasten (`components/blocks/BaukastenConfigurator.tsx`, `lib/baukasten.ts`) und Chat außerhalb von `/c/` noch genutzt werden (`grep -rn "BaukastenConfigurator\|from '../Chat'" apps/web/app apps/web/components`). Wenn nicht, mitlöschen. Der Chat-Endpunkt der API bleibt, weil er nichts stört.

- [ ] **Step 1:** `git tag backup/2026-12-02-vor-testprototyp && git branch backup/alter-prototyp && git push origin backup/alter-prototyp backup/2026-12-02-vor-testprototyp`. Erwartet: Tag und Branch stehen in iteragit. Der Branch löst kein Deploy aus, weil `deploy:web` nur auf `main` läuft.
- [ ] **Step 2:** Die Dateien aus der Liste löschen. Ausgehende Links auf gelöschte Routen suchen: `grep -rn "/c/\|/journey/\|/dashboard/" apps/web/app apps/web/components`. Erwartet: kein Treffer.
- [ ] **Step 3:** `npm run check`. Erwartet: grün, nur noch die verbliebenen Testdateien.
- [ ] **Step 4:** Commit `refactor(web): App auf den Testprototyp zugeschnitten, alter Stand in backup/alter-prototyp`.

### Task 3: Landingpages und Mails in die App holen

**Files:**
- Create: `scripts/sync-landingpages.mjs` (im Repo `b2c-hypersprint`)
- Create (generiert, wird committet): `apps/web/public/_design-system/`, `apps/web/public/eyondhome-waerme/`, `apps/web/public/eyondhome-partner/`
- Test: `apps/web/test/landingpages.test.ts`

**Interfaces:**
- Consumes: `PROTOTYP_URL` aus Task 1. In `quick-landing`: `pnpm generate:waerme` (env `BESTELL_URL`), `pnpm generate:partner` (env `APP_URL`), `pnpm build` → `dist/`.
- Produces: `node scripts/sync-landingpages.mjs` mit den Umgebungsvariablen `QL_DIR` (Standard `../Hypersprint-TMH/quick-landing`), `APP_URL` (Pflicht) und `TESTMODUS` (`1` = Test-Fassung, siehe Task 4).

Die Pipeline in GitLab hat keinen Zugriff auf das GitHub-Repo. Deshalb wird das generierte HTML in `b2c-hypersprint` committet. Absolute URLs (`APP_URL`) halten den quick-landing-Validator grün, der Links auf Seitenpfade verbietet.

- [ ] **Step 1: Failing test** `apps/web/test/landingpages.test.ts`:
  - `public/eyondhome-waerme/index.html` existiert und enthält `hot-mit-sm-mail.html`.
  - Alle 13 Dateien unter `public/eyondhome-waerme/` und `public/eyondhome-partner/index.html` enthalten weder `localhost` noch `example.invalid/impressum`. Der zweite Punkt ist nur eine Warnung (`console.warn`), weil Impressums-Links Platzhalter bleiben dürfen.
  - Jeder `href` auf die App in den Landingpages beginnt mit `process.env.PROTOTYP_URL ?? 'https://'` und endet auf eine bekannte Route: `/bestellung/`, `/partner/`, `/kompatibilitaet/`, `/installateur/`, `/zeitraffer/`.
- [ ] **Step 2:** `npx vitest run test/landingpages.test.ts`. Erwartet: FAIL, weil die Datei fehlt.
- [ ] **Step 3:** `scripts/sync-landingpages.mjs` schreiben. Ablauf: In `QL_DIR` mit `BESTELL_URL=$APP_URL/bestellung/` und `APP_URL` beide Generatoren und `pnpm build` ausführen. Danach `dist/_design-system`, `dist/eyondhome-waerme` und `dist/eyondhome-partner` nach `apps/web/public/` kopieren (vorher löschen, dann kopieren). Bricht mit Exit 1 ab, wenn `APP_URL` fehlt oder mit `http://localhost` beginnt.
- [ ] **Step 4:** `APP_URL=$PROTOTYP_URL node scripts/sync-landingpages.mjs && npx vitest run test/landingpages.test.ts`. Erwartet: PASS.
- [ ] **Step 5:** In `apps/web/out/` nach `npm run build:web` prüfen, dass `eyondhome-waerme/index.html` und `_design-system/components.css` mitkopiert sind.
- [ ] **Step 6:** In `quick-landing` die neu generierten Seiten mit der AWS-URL committen (`factory: Landingpages auf Prototyp-URL umgestellt`). In `b2c-hypersprint` Skript, `public/`-Kopie und Test committen (`feat(web): Landingpages und Mails aus quick-landing eingebunden`).

### Task 4: Test-Fassung ohne Entwurfs- und Annahme-Hinweise

**Files (Repo `Hypersprint-TMH/quick-landing`):**
- Modify: `scripts/eyond/layout.ts`: `ENTWURF` nur anzeigen, wenn `process.env.TESTMODUS !== "1"`. Ausgabe über `export function entwurf(): string`.
- Modify: `scripts/waerme/inhalte.ts`, `scripts/waerme/seiten.ts`, `scripts/generate-partner.ts`: Annahme-Hinweise kommen aus dem Fließtext in ein eigenes Feld `annahme?: string`, das nur ohne `TESTMODUS` gerendert wird.
- Test: `tests/eyond-testmodus.test.ts`

**Files (Repo `b2c-hypersprint`):**
- Modify: `apps/web/components/bestellung/Abschluss.tsx`, `apps/web/components/bestellung/Erfassung.tsx`: Der Zusatz „(Annahme)“ und der Satz „Tarif: … ist noch offen“ erscheinen nicht mehr in der Oberfläche. Der Hinweis „Prototyp · nichts wird gespeichert“ bleibt.
- Test: `apps/web/test/bestellung.test.tsx` erweitern

- [ ] **Step 1: Failing test** `tests/eyond-testmodus.test.ts` (node:test): Mit `TESTMODUS=1` erzeugen `auswahl()`, `mail(SEGMENTE[0], "ohne", "x.html")` und `landingpage(SEGMENTE[0], "ohne", "https://x/bestellung/")` HTML, das weder `Vorschau-Entwurf` noch `Annahme` enthält. Ohne `TESTMODUS` enthält `landingpage(…)` beides.
- [ ] **Step 2:** `pnpm test`. Erwartet: FAIL.
- [ ] **Step 3:** Hinweise wie oben auslagern. Die Texte bleiben wortgleich, nur die Annahme-Sätze werden zu `annahme`.
- [ ] **Step 4:** `pnpm test && pnpm typecheck && pnpm validate`. Erwartet: PASS.
- [ ] **Step 5: Failing test** in `bestellung.test.tsx`: `renderToString(<Angebot p={…ohne Smart Meter…} />)` enthält nicht `Annahme`.
- [ ] **Step 6:** Die Texte in `Abschluss.tsx` und `Erfassung.tsx` anpassen, dann `npm run check`. Erwartet: PASS.
- [ ] **Step 7:** `TESTMODUS=1 APP_URL=$PROTOTYP_URL node scripts/sync-landingpages.mjs`, danach beide Repos committen (`factory: Testmodus ohne Entwurfshinweise`, `feat(web): Bestellstrecke ohne Annahme-Hinweise für den Test`).

### Task 5: Test-Hub und Leitfaden für die Moderation

**Files:**
- Create: `apps/web/content/test.ts`
- Create: `apps/web/lib/test.ts`
- Modify: `apps/web/app/page.tsx` (wird der Test-Hub)
- Create: `apps/web/app/test/[gruppe]/page.tsx` mit `generateStaticParams` für `endkunde` und `installateur`
- Create: `apps/web/components/test/Leitfaden.tsx`
- Test: `apps/web/test/test-hub.test.tsx`

**Interfaces:**
- Produces in `content/test.ts`:
  ```ts
  export type Gruppe = 'endkunde' | 'installateur';
  export interface Station { id: string; titel: string; link: string; aufgabe: string; fragen: string[]; dauerMin: number }
  export const STRECKEN: Record<Gruppe, { titel: string; einstieg: string; stationen: Station[] }>;
  ```
- Produces in `lib/test.ts`: `export function gesamtdauer(g: Gruppe): number` und `export const BEKANNTE_ROUTEN: readonly string[]`.

**Strecke Endkunde** (Ziel 40 Minuten):
1. Zielgruppe wählen: `/eyondhome-waerme/`. Die Moderation wählt das Segment passend zum Haus der Testperson.
2. Newsletter lesen. Frage: Würdest du klicken, und warum?
3. Landingpage. Frage: Was ist das Angebot in einem Satz? Was kostet es?
4. Bestellstrecke bis zum Dank, mit Beispieldaten.
5. Zeitraffer `/zeitraffer/`. Frage: Ist dir jetzt klarer, was Bidi bringt?
6. Abschluss: Würdest du eine Anfrage stellen? Was hält dich ab?

**Strecke Installateur** (Ziel 40 Minuten):
1. Installateur-Landingpage `/eyondhome-partner/`. Frage: Warum sollte dein Betrieb mitmachen?
2. Partner-App `/partner/#einladung` von der Einladung bis zu den Leads, mit dem Moderationspanel der App.
3. Kompatibilitätscheck `/kompatibilitaet/` mit einer echten Anlage der Testperson.
4. Zeitraffer `/zeitraffer/` als Kundentermin. Frage: Würdest du das beim Kunden zeigen?
5. Abschluss: Was fehlt dir, um das erste Bidi-Projekt zu verkaufen?

- [ ] **Step 1: Failing test** `test-hub.test.tsx`:
  - `renderToString(<Home />)` enthält „Endkunde“ und „Installateur“ und die Links `/test/endkunde/` und `/test/installateur/`.
  - Jede `Station.link` beginnt mit einem Eintrag aus `BEKANNTE_ROUTEN`.
  - Jede Station hat mindestens eine Frage, die auf `?` endet.
  - `gesamtdauer('endkunde') <= 45` und `gesamtdauer('installateur') <= 45`.
- [ ] **Step 2:** `npx vitest run test/test-hub.test.tsx`. Erwartet: FAIL.
- [ ] **Step 3:** Inhalte und Seiten bauen. `/` zeigt zwei große Kacheln und darunter den Hinweis auf das Feedback-Board (`/feedback/`). `/test/<gruppe>/` zeigt die Stationen als nummerierte Liste mit Link (öffnet in neuem Tab), Aufgabe, Fragen und Minuten. Notizen schreibt die Moderation über den vorhandenen Feedback-Modus, mit dem Kürzel der Testperson am Anfang (E1–E5, I1–I5).
- [ ] **Step 4:** `npm run check`. Erwartet: PASS.
- [ ] **Step 5:** Commit `feat(web): Test-Hub und Leitfaden für die Moderation`. Das Validation Lab prüft die Fragen bis Do 16:00. Änderungen gehen nur in `content/test.ts`.

### Task 6: Deploy, Smoke-Test, Probelauf

**Files:**
- Create: `docs/testtag-2026-12-04.md` (Smoke-Checkliste, Zugang, QR-Codes, Fallback)

- [ ] **Step 1:** Push auf `main`. Pipeline grün, `PROTOTYP_URL` lädt.
- [ ] **Step 2: Smoke-Test** auf iPhone (Safari), Android (Chrome), Tablet und Laptop. Je Gerät abhaken:
  - Login per Basic Auth
  - `/`, beide Leitfäden
  - alle 6 Mail-Seiten und Landingpages, Installer-Landingpage
  - Bestellstrecke bis zum Dank, Foto-Upload mit Kamera
  - Zeitraffer abspielen
  - Partner-App von der Einladung bis zu den Leads
  - Kompatibilitätscheck
  - Feedback-Modus: Screenshot erstellen und auf `/feedback/` sehen
  - Neuladen mitten in der Bestellstrecke
  - eine falsche URL zeigt die 404-Seite
- [ ] **Step 3:** In `docs/testtag-2026-12-04.md` eintragen: URL, Benutzer `tmhe` (Passwort nur mündlich bzw. per Zettel, nicht im Repo), QR-Code-Datei (z. B. `npx qrcode -o docs/qr-prototyp.png $PROTOTYP_URL`), Ablauf je Session, Fallback F1 und F2.
- [ ] **Step 4: Probelauf** Do 16:00 mit je einer internen Person pro Strecke. Befunde gehen als Karten aufs Feedback-Board, Prio-Karten werden bis 20:00 behoben.
- [ ] **Step 5:** Do 20:00 Freeze. Tag `test-2026-12-04` auf den deployten Commit setzen.

---

## Zeitplan

| Wann | Was | Task |
|---|---|---|
| Mi abend | Plan abstimmen, E1–E5 klären, Pipeline-Status ansehen | 1 (Step 1) |
| Do 09:00–11:00 | Deploy-Pfad grün, URL steht | 1 |
| Do 09:00–12:00 (parallel) | Backup und Zuschnitt, Testmodus | 2, 4 |
| Do 12:40 | Gate: 5+5, Tarif, Annahmen | E2, E3 |
| Do 13:00–15:30 | Landingpages einbinden, Test-Hub, Deploy | 3, 5 |
| Do 16:00 | Probelauf mit internen Testpersonen | 6 |
| Do 20:00 | Freeze, Tag | 6 |
| Fr 08:00 | Smoke-Test auf den Testgeräten | 6 (Step 2) |
| Fr | 10 Sessions in 2 parallelen Teams, Feedback auf dem Board | – |

## Fallback

- **F1 – Pipeline bis Do 11:00 nicht grün:** Daniel deployt manuell mit `npx cdk deploy WebStack` (statisch reicht für alles außer dem Feedback-Board). Danach wird die Pipeline in Ruhe repariert.
- **F2 – AWS am Freitag nicht erreichbar:** `npm run build:web` lokal, dann `npx serve apps/web/out` auf dem Laptop der Moderation. Feedback in dem Fall auf Papier oder im Miro.

## Bewusst nicht im Scope

- Odoo-Support-Agent, echte Installateur-Registrierung, Dashboard und Projektmanager im Portal, Kunden-PDF
- Eigene Domain, WAF
- Echte Tarif- oder Ersparnisformeln: Zeitraffer und Tarifrechner bleiben Beispiele
