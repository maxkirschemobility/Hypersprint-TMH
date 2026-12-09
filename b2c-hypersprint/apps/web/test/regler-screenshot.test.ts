import { describe, expect, it } from 'vitest';
import { reglerAbbildStile, reglerAnteil } from '../lib/regler-screenshot';

describe('Schieberegler im Feedback-Screenshot', () => {
  it('Füllstand aus Wert und Grenzen', () => {
    expect(reglerAnteil(4000, 2000, 8000)).toBeCloseTo(33.33, 1);
    expect(reglerAnteil(9000, 2000, 8000)).toBe(100);
    expect(reglerAnteil(1000, 2000, 8000)).toBe(0);
    expect(reglerAnteil(5, 10, 10)).toBe(50);
  });
  it('Abbild zeichnet Spur mit Füllung und Griff an der richtigen Stelle', () => {
    const s = reglerAbbildStile(50, 324, 28);
    expect(s.spur).toContain('linear-gradient(90deg,#0066FF 50%,#DCDCE6 50%)');
    expect(s.griff).toContain('left:150px');
    expect(s.huelle).toContain('height:28px');
  });
});
