import { describe, expect, it } from 'vitest';
import { zwischenwert } from '../lib/useHochzaehlen';

describe('zwischenwert', () => {
  it('startet beim Ausgangswert und endet beim Ziel', () => {
    expect(zwischenwert(100, 500, 0)).toBe(100);
    expect(zwischenwert(100, 500, 1)).toBe(500);
  });
  it('steigt monoton', () => {
    let vorher = zwischenwert(0, 1000, 0);
    for (let t = 0.1; t <= 1.0001; t += 0.1) {
      const w = zwischenwert(0, 1000, Math.min(t, 1));
      expect(w).toBeGreaterThanOrEqual(vorher);
      vorher = w;
    }
  });
  it('zählt auch abwärts monoton', () => {
    expect(zwischenwert(500, 100, 0.5)).toBeLessThan(500);
    expect(zwischenwert(500, 100, 0.5)).toBeGreaterThan(100);
  });
});
