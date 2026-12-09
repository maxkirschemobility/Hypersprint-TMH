import { test as basis, type Page, type Route } from '@playwright/test';

/** Was die Flows an die (gestubbte) API geschickt haben, je Endpunkt. */
export type Gesendet = Record<string, unknown[]>;

const json = (route: Route, daten: unknown, status = 200) =>
  route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(daten) });

/**
 * Stubbt /api/* im Browser, damit kein Backend nötig ist: GET liefert leere Listen, POST nimmt an und antwortet wie die API.
 * Gesendete Leads erscheinen beim nächsten GET /api/leads (wie die In-Memory-API).
 */
async function apiStubben(page: Page, gesendet: Gesendet) {
  await page.route('**/api/**', async (route) => {
    const req = route.request();
    const pfad = new URL(req.url()).pathname;
    if (req.method() === 'POST') {
      (gesendet[pfad] ??= []).push(req.postDataJSON());
      if (pfad === '/api/leads') return json(route, { id: `lead-${gesendet[pfad].length}` });
      if (pfad === '/api/support/kontakt') return json(route, { ticket: 'SUP-E2E-1' });
      if (pfad === '/api/angebote') return json(route, { id: 'angebot-1' });
      return json(route, { ok: true });
    }
    if (pfad === '/api/leads') {
      const leads = (gesendet['/api/leads'] ?? []).map((l, i) => ({ ...(l as object), id: `lead-${i + 1}`, zeit: new Date().toISOString() }));
      return json(route, { leads });
    }
    if (pfad === '/api/wissen') return json(route, { eintraege: [] }, 503);
    return json(route, {}, 404);
  });
}

export const test = basis.extend<{ gesendet: Gesendet }>({
  gesendet: [async ({ page }, use) => {
    const gesendet: Gesendet = {};
    await apiStubben(page, gesendet);
    await use(gesendet);
  }, { auto: true }],
});

export { expect } from '@playwright/test';
