import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ChangelogPage from '../app/changelog/page';
import Home from '../app/page';
import { CHANGELOG, BEREICHE } from '../content/changelog';
import { nachTag } from '../lib/changelog';

describe('Changelog', () => {
  it('jeder Eintrag hat Datum, Uhrzeit, Titel, Text und einen bekannten Bereich', () => {
    expect(CHANGELOG.length).toBeGreaterThan(5);
    for (const e of CHANGELOG) {
      expect(e.datum).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(e.uhrzeit).toMatch(/^\d{2}:\d{2}$/);
      expect(e.titel.length).toBeGreaterThan(3);
      expect(e.text.length).toBeGreaterThan(10);
      expect(BEREICHE).toContain(e.bereich);
    }
  });

  it('gruppiert nach Tag, neueste zuerst, innerhalb des Tages neueste zuerst', () => {
    const tage = nachTag([
      { datum: '2026-12-01', uhrzeit: '10:00', titel: 'A alt', text: 'xxxxxxxxxxxx', bereich: 'Technik' },
      { datum: '2026-12-02', uhrzeit: '09:00', titel: 'B früh', text: 'xxxxxxxxxxxx', bereich: 'Technik' },
      { datum: '2026-12-02', uhrzeit: '18:00', titel: 'C spät', text: 'xxxxxxxxxxxx', bereich: 'Technik' },
    ]);
    expect(tage.map((t) => t.datum)).toEqual(['2026-12-02', '2026-12-01']);
    expect(tage[0].eintraege.map((e) => e.titel)).toEqual(['C spät', 'B früh']);
  });

  it('Seite zeigt Einträge, Test-Hub verlinkt auf das Changelog', () => {
    const html = renderToString(<ChangelogPage />);
    expect(html).toContain('Was ist neu');
    expect(html).toContain(CHANGELOG[0].titel);
    expect(renderToString(<Home />)).toContain('/changelog/');
  });
});
