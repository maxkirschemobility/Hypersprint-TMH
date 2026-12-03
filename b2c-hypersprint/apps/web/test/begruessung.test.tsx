import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Leads } from '../components/partner/Bereich';
import { begruessung } from '../lib/begruessung';

// Review Installateur-Portal: „Guten Morgen“ stand fest im Text, auch nachmittags.
describe('Begrüßung nach Uhrzeit', () => {
  it('bis 11 Uhr „Guten Morgen“', () => {
    expect(begruessung(0)).toBe('Guten Morgen');
    expect(begruessung(10)).toBe('Guten Morgen');
  });
  it('ab 11 bis 17 Uhr „Hallo“', () => {
    expect(begruessung(11)).toBe('Hallo');
    expect(begruessung(16)).toBe('Hallo');
  });
  it('ab 17 Uhr „Guten Abend“', () => {
    expect(begruessung(17)).toBe('Guten Abend');
    expect(begruessung(23)).toBe('Guten Abend');
  });

  it('die Leads-Seite grüßt nach der Uhrzeit', () => {
    const seite = (stunde: number) => renderToString(
      <Leads lead="offen" kunden={[]} annehmen={() => {}} abgeben={() => {}} einbringen={() => {}} pruefen={() => {}} dokumentiert={[]} dokumentieren={() => {}}
        heute={new Date(2026, 11, 3, stunde, 0)} />,
    ).replaceAll('<!-- -->', '');
    expect(seite(15)).toContain('Hallo, Markus.');
    expect(seite(15)).not.toContain('Guten Morgen');
    expect(seite(8)).toContain('Guten Morgen, Markus.');
    expect(seite(20)).toContain('Guten Abend, Markus.');
  });
});
