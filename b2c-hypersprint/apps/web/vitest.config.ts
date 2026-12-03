import { defineConfig } from 'vitest/config';

/**
 * Zwei Projekte: die bestehenden Tests laufen unverändert in Node (renderToString, reine Logik),
 * Interaktionstests (`*.dom.test.tsx`) in jsdom mit Testing Library. Kein globaler Umstieg.
 * Playwright-Flows liegen in `e2e/` und laufen nur über `npm run e2e`.
 */
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    projects: [
      { extends: true, test: { name: 'node', include: ['test/**/*.test.{ts,tsx}'], exclude: ['test/**/*.dom.test.tsx'] } },
      { extends: true, test: { name: 'dom', include: ['test/**/*.dom.test.tsx'], environment: 'jsdom', setupFiles: ['test/dom-setup.ts'] } },
    ],
  },
});
