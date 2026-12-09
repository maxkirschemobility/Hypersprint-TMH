import { describe, expect, it } from 'vitest';
import { KONDITIONEN, PAKETPREIS } from '../lib/konditionen';

describe('Konditionen (Arbeitsstand Offering Studio)', () => {
  it('Paketpreis ist Wallbox plus Energiemanager', () => {
    expect(PAKETPREIS).toBe(KONDITIONEN.clPreis + KONDITIONEN.emPreis);
    expect(PAKETPREIS).toBe(3789);
  });
});
