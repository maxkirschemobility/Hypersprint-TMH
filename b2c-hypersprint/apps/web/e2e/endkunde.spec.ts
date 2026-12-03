import { expect, test } from './api';

// Endkunden-Strecke laut Smoke-Checkliste: Landingpage → Home-Check → „So geht es weiter“ → „Installateur finden“.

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
  await page.getByLabel('Postleitzahl').fill('64331');
  await page.getByRole('group', { name: 'Eigener Stellplatz' }).getByRole('button', { name: /^Ja/ }).click();
  await page.getByRole('group', { name: 'Personen im Haushalt' }).getByRole('button', { name: '3' }).click();
  await weiter.click();

  // 2 PV: vorhanden, Hersteller ist Pflicht
  await expect(page.getByText('Schritt 2 von 7')).toBeVisible();
  await option(0).click();
  await weiter.click();
  await expect(page.locator('#kf-geraet-pv-fehler')).toHaveText('Bitte gib den Hersteller an oder fotografiere das Typenschild.');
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

  // 5 E-Auto: Mercedes mit Modell, keine Wallbox
  await expect(page.getByText('Schritt 5 von 7')).toBeVisible();
  await option(0).click();
  await page.getByRole('radio', { name: /Mercedes-Benz/ }).click();
  await page.getByLabel('Modell').selectOption({ index: 1 });
  await page.getByRole('group', { name: 'Wallbox vorhanden' }).getByRole('button', { name: 'Nein' }).click();
  await weiter.click();

  // 6 Energiemanager: nein, 7 Tarif: überspringen
  await expect(page.getByText('Schritt 6 von 7')).toBeVisible();
  await option(1).click();
  await weiter.click();
  await expect(page.getByText('Schritt 7 von 7 · optional')).toBeVisible();
  await page.getByRole('button', { name: 'Überspringen' }).click();

  // Ergebnis → „So geht es weiter“ → „Installateur finden“
  await expect(page.getByRole('heading', { name: 'So geht es weiter' })).toBeVisible();
  await page.getByRole('button', { name: /Installateur finden/ }).click();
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
