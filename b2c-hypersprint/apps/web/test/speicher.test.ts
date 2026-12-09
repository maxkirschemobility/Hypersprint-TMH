import { afterEach, describe, expect, it, vi } from 'vitest';
import { lies, schreib } from '../lib/speicher';

afterEach(() => vi.unstubAllGlobals());

describe('Browser-Speicher abgesichert (Edge mit gesperrtem Website-Speicher)', () => {
  it('liest und schreibt normal, wenn Speicher verfügbar ist', () => {
    const daten = new Map<string, string>();
    vi.stubGlobal('window', { localStorage: { getItem: (k: string) => daten.get(k) ?? null, setItem: (k: string, v: string) => void daten.set(k, v) } });
    schreib('a', '1');
    expect(lies('a')).toBe('1');
  });
  it('wirft nie, wenn der Zugriff auf localStorage einen SecurityError auslöst', () => {
    const fenster = {};
    Object.defineProperty(fenster, 'localStorage', { get() { throw new DOMException('The operation is insecure.', 'SecurityError'); } });
    vi.stubGlobal('window', fenster);
    expect(lies('a')).toBeNull();
    expect(() => schreib('a', '1')).not.toThrow();
  });
  it('wirft nie ohne window (Server-Rendering)', () => {
    expect(lies('a')).toBeNull();
    expect(() => schreib('a', '1')).not.toThrow();
  });
});
