import { expect, test } from './api';

test('eine falsche URL zeigt die 404-Seite', async ({ page }) => {
  const antwort = await page.goto('/gibt-es-nicht/');
  expect(antwort?.status()).toBe(404);
  await expect(page.getByText('Der Link ist veraltet oder falsch geschrieben.')).toBeVisible();
});

test('Support-Formular: Pflichtfelder, dann Absenden mit Ticketnummer', async ({ page, gesendet }) => {
  await page.goto('/support/?rolle=installateur');
  await expect(page.getByRole('radio', { name: 'Installateur' })).toHaveAttribute('aria-checked', 'true');

  await page.getByRole('button', { name: 'Anfrage an den Support senden' }).click();
  await expect(page.getByText('Bitte prüf die markierten Felder.')).toBeVisible();
  await expect(page.locator('#sk-name-info')).toHaveText('Bitte trag deinen Namen ein.');
  await expect(page.locator('#sk-geraet')).toBeFocused();
  expect(gesendet['/api/support/kontakt']).toBeUndefined();

  await page.getByRole('radio', { name: 'Wallbox (ChargeLine BiDi)' }).click();
  await page.getByLabel('Habe ich gerade nicht zur Hand').check();
  await page.locator('#sk-name').fill('Max Probe');
  await page.locator('#sk-anschrift').fill('Testweg 7, 64283 Darmstadt');
  await page.locator('#sk-handy').fill('0170 1234567');
  await page.locator('#sk-email').fill('max@example.de');
  await page.locator('#sk-seriennummer').fill('CLB-2611-004718');
  await page.locator('#sk-beschreibung').fill('Die Wallbox lädt seit gestern nicht mehr, die LED blinkt rot.');
  await page.getByRole('button', { name: 'Anfrage an den Support senden' }).click();

  await expect(page.getByRole('heading', { name: 'Danke für deine Anfrage.' })).toBeVisible();
  await expect(page.getByText('SUP-E2E-1')).toBeVisible();
  expect(gesendet['/api/support/kontakt']).toHaveLength(1);
});
