import type { Page } from '@playwright/test';
import { expect, test } from './api';

// Installateur-Portal laut Smoke-Checkliste. Die Anmeldung lebt nur im Seitenzustand, deshalb meldet sich jeder Flow selbst an.

/** Direktlink öffnen, anmelden und die Tour überspringen: danach steht das Ziel des Hashs. */
async function anmelden(page: Page, ziel: string) {
  await page.goto(`/partner/#${ziel}`);
  await page.getByRole('button', { name: 'Anmelden' }).click();
  await page.getByRole('button', { name: 'Überspringen' }).click();
  await expect(page).toHaveURL(new RegExp(`#${ziel}$`));
}

const inArbeit = (page: Page) => page.getByRole('heading', { name: 'In Arbeit' }).locator('xpath=following-sibling::ul[1]');
const karte = (bereich: ReturnType<Page['locator']>, name: string) => bereich.locator('li').filter({ hasText: name });

test('Anmeldung → Tour überspringen → Lead annehmen → Details → Kompatibilitäts-Check → Kundentermin', async ({ page }) => {
  await anmelden(page, 'leads');
  await expect(page.getByRole('heading', { level: 1, name: 'Deine Leads' })).toBeVisible();

  const anfrage = karte(page.locator('#neue-anfragen'), 'Herr Yilmaz');
  await anfrage.getByRole('button', { name: 'Details ansehen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Neue Anfrage: Herr Yilmaz' })).toBeVisible();
  await expect(page.getByText('yilmaz@example.de')).toHaveCount(0);
  await page.getByRole('button', { name: 'Annehmen' }).click();

  await expect(page.getByText('Lead angenommen. Seine Kontaktdaten findest du in den Details.')).toBeVisible();
  const yilmaz = karte(inArbeit(page), 'Herr Yilmaz');
  await yilmaz.getByRole('button', { name: 'Details ansehen' }).click();
  await expect(page.getByText('yilmaz@example.de')).toBeVisible();
  await expect(page.getByText('0170 5523871')).toBeVisible();

  await page.getByRole('button', { name: 'Kompatibilitäts-Check bearbeiten' }).click();
  await expect(page.getByRole('heading', { name: 'Kompatibilitäts-Check für Herr Yilmaz' })).toBeVisible();
  await page.getByRole('button', { name: 'Weiter zum Kundentermin' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Ein Tag mit Bidi' })).toBeVisible();
  await expect(page).toHaveURL(/#kundentermin$/);
});

test('Kunden einbringen mit Adresse → Kompatibilitäts-Check für den Kunden', async ({ page }) => {
  await anmelden(page, 'uebersicht');
  await page.getByRole('button', { name: 'Kunden einbringen' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Kunden einbringen' })).toBeVisible();

  await page.locator('#pa-k-name').fill('Familie Probe');
  await page.locator('#pa-k-strasse').fill('Testweg 7');
  await page.locator('#pa-k-plz').fill('64283');
  await page.locator('#pa-k-ort').fill('Darmstadt');
  await page.getByRole('button', { name: 'Weiter zum Kompatibilitäts-Check' }).click();

  await expect(page.getByRole('heading', { name: 'Kompatibilitäts-Check für Familie Probe' })).toBeVisible();
  await expect(page.getByLabel('Postleitzahl')).toHaveValue('64283');
  await page.getByRole('button', { name: 'Später konfigurieren' }).click();
  await expect(karte(inArbeit(page), 'Familie Probe')).toContainText('Testweg 7');
});

test('Inbetriebnahme dokumentieren → Lead steht unter „Abgeschlossene Leads“', async ({ page }) => {
  await anmelden(page, 'leads');
  await karte(inArbeit(page), 'Familie Neumann').getByRole('button', { name: 'Inbetriebnahme dokumentieren' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Inbetriebnahme dokumentieren' })).toBeVisible();

  for (const knopf of await page.getByRole('button', { name: 'Beispiel einsetzen' }).all()) await knopf.click();
  for (const haken of await page.locator('.ibn-liste input[type="checkbox"]').all()) await haken.check();
  await page.getByRole('button', { name: 'Protokoll speichern' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Inbetriebnahme dokumentiert' })).toBeVisible();
  await page.getByRole('button', { name: 'Zurück zu meinen Leads' }).click();
  const abgeschlossen = page.getByRole('heading', { name: 'Abgeschlossene Leads' }).locator('xpath=following-sibling::ul[1]');
  await expect(karte(abgeschlossen, 'Familie Neumann')).toBeVisible();
  await expect(karte(inArbeit(page), 'Familie Neumann')).toHaveCount(0);
});

test('Seitenleiste einklappen und wieder ausklappen', async ({ page }) => {
  await anmelden(page, 'uebersicht');
  const leiste = page.locator('.pa-leiste');
  const knopf = page.getByRole('button', { name: 'Menü einklappen' });
  await expect(knopf).toHaveAttribute('aria-expanded', 'true');
  const breit = (await leiste.boundingBox())!.width;

  await knopf.click();
  const aus = page.getByRole('button', { name: 'Menü ausklappen' });
  await expect(aus).toHaveAttribute('aria-expanded', 'false');
  await expect.poll(async () => (await leiste.boundingBox())!.width).toBeLessThan(breit);

  await aus.click();
  await expect(page.getByRole('button', { name: 'Menü einklappen' })).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(async () => (await leiste.boundingBox())!.width).toBe(breit);
});
