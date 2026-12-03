import { describe, expect, it } from 'vitest';
import { ausUrl, quelleAusUrl } from '../lib/segment';

describe('Einstieg aus Newsletter und Kunden-Link', () => {
  it('liest Segment und Smart Meter aus der URL, Unbekanntes wird ignoriert', () => {
    expect(ausUrl('?segment=hot&sm=mit')).toEqual({ segment: 'hot', sm: 'mit' });
    expect(ausUrl('segment=cold&sm=ohne')).toEqual({ segment: 'cold', sm: 'ohne' });
    expect(ausUrl('?segment=foo&sm=bar')).toEqual({ segment: null, sm: null });
    expect(ausUrl('')).toEqual({ segment: null, sm: null });
  });

  it('erkennt die Empfehlung durch den Installateur aus dem Kunden-Link', () => {
    expect(quelleAusUrl('?quelle=installateur')).toBe('installateur');
    expect(quelleAusUrl('?segment=hot&quelle=installateur')).toBe('installateur');
    expect(quelleAusUrl('?quelle=newsletter')).toBeNull();
    expect(quelleAusUrl('')).toBeNull();
  });
});
