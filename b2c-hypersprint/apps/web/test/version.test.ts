import { describe, expect, it } from 'vitest';
import { istNeuer } from '../lib/version';

describe('Neue Version erkennen', () => {
  it('meldet eine andere ausgelieferte Version', () => {
    expect(istNeuer('abc123', { version: 'def456' })).toBe(true);
  });
  it('schweigt bei gleicher Version, im Dev-Server und bei kaputter Antwort', () => {
    expect(istNeuer('abc123', { version: 'abc123' })).toBe(false);
    expect(istNeuer('dev', { version: 'def456' })).toBe(false);
    expect(istNeuer('abc123', null)).toBe(false);
    expect(istNeuer('abc123', { version: '' })).toBe(false);
    expect(istNeuer('abc123', 'kaputt')).toBe(false);
  });
});
