import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Chat from '../components/Chat';
import FragEnergyManager from '../components/bestellung/FragEnergyManager';
import { startPassport } from '../lib/bestellung';

describe('Chat', () => {
  it('zeigt Eingabe, Senden-Button, Intro und Hinweis', () => {
    const html = renderToString(<Chat passport={{}} intro="Hallo" hinweis="Prototyp" />);
    expect(html).toContain('aria-label="Nachricht"');
    expect(html).toContain('Senden');
    expect(html).toContain('Hallo');
    expect(html).toContain('Prototyp');
  });
});

describe('FragEnergyManager', () => {
  it('ist eingeklappt ein Knopf', () => {
    const html = renderToString(<FragEnergyManager p={startPassport('hot', 'mit')} />);
    expect(html).toContain('Frag den Energy Manager');
    expect(html).not.toContain('aria-label="Nachricht"');
  });
});
