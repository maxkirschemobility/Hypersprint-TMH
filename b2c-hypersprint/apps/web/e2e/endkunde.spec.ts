import { readFile } from 'node:fs/promises';
import { START_ZUSTAND, ergebnisIndex, konfigLink, type KonfigZustand } from '../lib/konfigurator';
import { expect, test } from './api';

// Endkunden-Strecke laut Smoke-Checkliste: Landingpage → Home-Check → „Angebot bei Installateur einholen“ → „Installateur finden“.

test('Startseite: „Jetzt berechnen“ öffnet den Home-Check und reicht die Query weiter', async ({ page }) => {
  await page.goto('/eyond-home/?segment=hot&sm=mit');
  await page.getByRole('link', { name: 'Jetzt berechnen' }).first().click();
  await expect(page).toHaveURL(/\/eyond-home\/home-check\/\?segment=hot&sm=mit$/);
  await expect(page.getByText('Schritt 1 von 7')).toBeVisible();
});

test('Home-Check mit Fantasiedaten bis „Installateur finden“', async ({ page, gesendet }) => {
  await page.goto('/eyond-home/home-check/');
  const weiter = page.getByRole('button', { name: 'Weiter', exact: true });
  const option = (n: number) => page.locator('.c-q .opt').nth(n);

  // 1 Zuhause
  await expect(page.locator('label[for="hh"]')).toContainText('ohne E-Auto und Wärmepumpe');
  await page.getByLabel('Postleitzahl').fill('64331');
  await page.getByRole('group', { name: 'Eigener Stellplatz' }).getByRole('button', { name: /^Ja/ }).click();
  await page.getByRole('group', { name: 'Personen im Haushalt' }).getByRole('button', { name: '3' }).click();
  await weiter.click();

  // 2 PV: vorhanden, Hersteller ist Pflicht
  await expect(page.getByText('Schritt 2 von 7')).toBeVisible();
  await option(0).click();
  await weiter.click();
  await expect(page.locator('#kf-geraet-pv-fehler')).toHaveText('Bitte gib den Hersteller an.');
  await page.locator('#kf-geraet-pv').fill('SMA');
  await page.keyboard.press('Escape');
  await expect(page.locator('#kf-geraet-pv-fehler')).toHaveCount(0);
  await weiter.click();

  // 3 Speicher: nein, 4 Wärmepumpe: nein
  await expect(page.getByText('Schritt 3 von 7')).toBeVisible();
  await option(1).click();
  await weiter.click();
  await expect(page.getByText('Schritt 4 von 7')).toBeVisible();
  await option(1).click();
  await weiter.click();

  // 5 E-Auto: „Ich fahre elektrisch“ und Wallbox „Nein“ sind vorausgewählt, Fahrzeug per Freitext mit Vorschlägen
  await expect(page.getByText('Schritt 5 von 7')).toBeVisible();
  await expect(option(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('group', { name: 'Wallbox vorhanden' }).getByRole('button', { name: 'Nein' })).toHaveAttribute('aria-pressed', 'true');
  await expect(weiter).toBeDisabled();
  await page.locator('#q-fahrzeug').fill('GLC');
  await page.getByRole('option', { name: /Mercedes-Benz GLC elektrisch/ }).click();
  await expect(page.locator('#q-fahrzeug')).toHaveValue('Mercedes-Benz GLC elektrisch');
  await weiter.click();

  // 6 Energiemanager: nein (ohne Smart-Meter-Frage)
  await expect(page.getByText('Schritt 6 von 7')).toBeVisible();
  await expect(page.getByText('Hast du schon einen Smart Meter?')).toHaveCount(0);
  await option(1).click();
  await weiter.click();

  // 7 Tarif: Wechsel ist vorausgewählt, deshalb Smart Meter Pflicht (Ja / Nein, bei Nein Partner oder selbst)
  await expect(page.getByText('Schritt 7 von 7')).toBeVisible();
  const ergebnis = page.getByRole('button', { name: 'Ergebnis ansehen' });
  await expect(page.getByText('Für den eyond Home Stromtarif brauchst du einen Smart Meter.')).toBeVisible();
  await expect(ergebnis).toBeDisabled();
  await page.getByRole('group', { name: 'Smart Meter vorhanden' }).getByRole('button', { name: /^Nein/ }).click();
  await expect(ergebnis).toBeDisabled();
  await page.getByRole('group', { name: 'Smart Meter beantragen' }).getByRole('button', { name: /Über unseren Partner Metrify/ }).click();
  // Heutiger Strompreis ist eingeklappt
  await expect(page.locator('#q-ct')).toBeHidden();
  await ergebnis.click();
  await expect(page.getByText('Dein Setup ist kompatibel mit eyond Home')).toBeVisible();

  // Ergebnis → feste Leiste „Angebot bei Installateur einholen“ → „Partnerinstallateur finden“ → „Installateur finden“
  const leiste = page.getByRole('region', { name: 'Dein Ergebnis und nächster Schritt' });
  await expect(leiste.getByText('Stromkosten pro Jahr')).toBeVisible();
  await leiste.getByRole('button', { name: 'Angebot bei Installateur einholen' }).click();
  const wahl = page.getByRole('dialog', { name: 'Angebot bei Installateur einholen' });
  await expect(wahl.getByRole('button', { name: /Ich habe bereits einen Installateur/ })).toBeVisible();
  await wahl.getByRole('button', { name: /Partnerinstallateur finden/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Installateur finden' });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('Vorname').fill('Erika');
  await dialog.getByLabel('Nachname').fill('Mustermann');
  await dialog.getByLabel('E-Mail').fill('erika@example.de');
  await dialog.locator('#if-einwilligung').check();
  await dialog.getByRole('button', { name: 'Anfrage senden' }).click();

  await expect(page.locator('#kf-abschluss-titel')).toBeVisible();
  expect(gesendet['/api/leads']).toHaveLength(1);
  expect(gesendet['/api/leads'][0]).toMatchObject({ vorname: 'Erika', plz: '64331' });
});

/** Passendes Setup direkt im Ergebnis (Link wie aus „Angebot vormerken“), unabhängig von den Frage-Schritten. */
const ERGEBNIS_LINK = konfigLink({
  ...START_ZUSTAND, schritt: ergebnisIndex('kunde'), plz: '64331', stellplatz: 'ja', pv: 'ja', kwp: 9, speicher: 'nein', auto: 'ja',
  marke: 'mercedes', modell: 'glc', wallbox: 'nein', hems: 'nein', wp: 'nein', smartMeter: 'ja', wechsel: 'ja',
  geraete: { ...START_ZUSTAND.geraete, pv: { name: 'SMA', klasse: null } },
} satisfies KonfigZustand, '');

test('„Angebot als PDF speichern“: erst Name und E-Mail, dann PDF-Download', async ({ page, gesendet }) => {
  await page.goto(ERGEBNIS_LINK);
  await expect(page.getByRole('heading', { name: 'Mit bidirektionalem Laden wird dein Zuhause deutlich unabhängiger.' })).toBeVisible();
  await expect(page.getByText('Deine EEG-Einspeisevergütung bekommst du weiter.', { exact: true })).toBeVisible();
  await expect(page.getByText('Vergütung für eingespeisten')).toHaveCount(0);

  const leiste = page.getByRole('region', { name: 'Dein Ergebnis und nächster Schritt' });
  await leiste.getByRole('button', { name: 'Angebot als PDF speichern' }).click();
  const dialog = page.getByRole('dialog', { name: 'Angebot als PDF speichern' });
  await dialog.getByRole('button', { name: 'PDF herunterladen' }).click();
  await expect(dialog.getByText('Bitte trag deinen Vornamen ein.')).toBeVisible();
  await expect(dialog.getByText('Bitte trag deine E-Mail-Adresse ein.')).toBeVisible();

  await dialog.getByLabel('Vorname').fill('Erika');
  await dialog.getByLabel('Nachname').fill('Mustermann');
  await dialog.getByLabel('E-Mail').fill('erika@example.de');
  const download = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'PDF herunterladen' }).click();
  const datei = await download;
  expect(datei.suggestedFilename()).toMatch(/^eyond-Home-Check-\d{4}-\d{2}-\d{2}\.pdf$/);
  const pdf = await readFile((await datei.path())!);
  expect(pdf.subarray(0, 8).toString('latin1')).toBe('%PDF-1.4');
  expect(pdf.length).toBeGreaterThan(20_000);
  await expect(dialog).toBeHidden();
  expect(Object.keys(gesendet)).toHaveLength(0);
});

test('Home-Check ohne Tarifwechsel (nur Hardware): kein Smart Meter, keine Metrify-Kosten', async ({ page }) => {
  // Alle Angaben bis auf den Tarif per Link vorbelegt, Start im Tarif-Schritt nicht möglich: ab Schritt 1 durchklicken.
  await page.goto('/eyond-home/home-check/?plz=64331&stell=ja&pv=ja&kwp=9&gpv=SMA&bat=nein&wp=nein&ev=ja&marke=mercedes&modell=glc&wb=nein&hems=nein');
  const weiter = page.getByRole('button', { name: 'Weiter', exact: true });
  for (let i = 1; i <= 6; i++) {
    await expect(page.getByText(`Schritt ${i} von 7`)).toBeVisible();
    await weiter.click();
  }
  await expect(page.getByText('Schritt 7 von 7')).toBeVisible();
  await page.getByRole('button', { name: /^Noch nicht/ }).click();
  await expect(page.getByText('Hast du schon einen Smart Meter?')).toHaveCount(0);
  await expect(page.getByText('Ohne den eyond Home Stromtarif brauchst du keinen Smart Meter.')).toBeVisible();

  // Heutiger Strompreis: aufklappen, dynamischer Tarif wählbar
  await page.getByText('Dein heutiger Strompreis').click();
  await page.getByRole('group', { name: 'Art deines heutigen Stromtarifs' }).getByRole('button', { name: /Dynamischer Stromtarif/ }).click();
  await expect(page.getByText('Durchschnittlicher Arbeitspreis')).toBeVisible();
  await page.locator('#q-ct').fill('30');

  await page.getByRole('button', { name: 'Ergebnis ansehen' }).click();
  await expect(page.getByText('Dein Setup ist kompatibel mit eyond Home')).toBeVisible();
  await expect(page.getByText('Smart Meter über Metrify')).toHaveCount(0);
  await expect(page.getByText(/Dafür brauchst du einen Smart Meter\./)).toBeVisible();
});
