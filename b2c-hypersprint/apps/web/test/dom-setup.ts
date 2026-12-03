import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Testing Library räumt ohne `globals: true` nicht selbst auf.
afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

// Neuere Node-Versionen bringen ein eigenes (ohne Datei leeres) localStorage mit, das jsdoms überdeckt: einfacher Ersatz im Speicher.
const daten = new Map<string, string>();
const speicher: Storage = {
  get length() { return daten.size; },
  clear: () => daten.clear(),
  getItem: (k) => daten.get(k) ?? null,
  key: (i) => [...daten.keys()][i] ?? null,
  removeItem: (k) => { daten.delete(k); },
  setItem: (k, v) => { daten.set(k, String(v)); },
};
Object.defineProperty(window, 'localStorage', { value: speicher, configurable: true });
Object.defineProperty(globalThis, 'localStorage', { value: speicher, configurable: true });

// jsdom kennt kein Scrollen; die Komponenten rufen es nach Schrittwechseln auf.
Element.prototype.scrollIntoView = () => {};
window.scrollTo = (() => {}) as typeof window.scrollTo;
