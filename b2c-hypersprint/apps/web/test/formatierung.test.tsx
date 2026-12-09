import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Formatiert, zeilenOhneAufzaehlung } from '../lib/formatierung';

const html = (t: string) => renderToString(<Formatiert text={t} />);

describe('Formatierung von KI-Text', () => {
  it('macht aus **text** echten Fettdruck und zeigt keine Sternchen', () => {
    const h = html('Vorhanden: **PV 9,8 kWp** und **Speicher**');
    expect(h).toContain('<strong>PV 9,8 kWp</strong>');
    expect(h).toContain('<strong>Speicher</strong>');
    expect(h).not.toContain('**');
  });

  it('lässt einzelne oder unpaarige Sternchen nicht stehen', () => {
    expect(html('Achtung **offen')).not.toContain('**');
  });

  it('entfernt Aufzählungszeichen und Überschriften-Rauten am Zeilenanfang', () => {
    expect(zeilenOhneAufzaehlung('- eins\n* zwei\n• drei\n## Titel\n\n1. vier')).toEqual(['eins', 'zwei', 'drei', 'Titel', 'vier']);
  });

  it('escaped HTML statt es auszuführen', () => {
    expect(html('<script>alert(1)</script> **ok**')).not.toContain('<script>');
  });
});
