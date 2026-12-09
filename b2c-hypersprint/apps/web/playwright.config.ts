import { defineConfig, devices } from '@playwright/test';

/**
 * E2E-Flows nach der Smoke-Checkliste (docs/testtag-2026-12-04.md) gegen den statischen Export (`out/`).
 * `npm run e2e` baut vorher; `npm run e2e:ohne-build` nutzt den vorhandenen Export. Die API wird in den Flows gestubbt.
 * Nicht Teil von `npm run check`.
 */
const PORT = Number(process.env.E2E_PORT ?? 3100);

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } }],
  webServer: {
    command: 'node e2e/server.mjs',
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    env: { E2E_PORT: String(PORT) },
  },
});
