import { readFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Chat from '../components/chat/Chat';
import LazyEnergyManagerChat from '../components/chat/LazyEnergyManagerChat';
import { CHAT_AKTIV } from '../lib/chatKontext';

describe('Chat', () => {
  it('zeigt Eingabe, Senden-Button, Intro und Hinweis', () => {
    const html = renderToString(<Chat passport={{}} intro="Hallo" hinweis="Prototyp" />);
    expect(html).toContain('aria-label="Nachricht"');
    expect(html).toContain('Senden');
    expect(html).toContain('Hallo');
    expect(html).toContain('Prototyp');
  });
});

describe('LazyEnergyManagerChat', () => {
  it('lädt bei CHAT_AKTIV = false keinen Chat und rendert nichts (Feedback 20261203T160550-db98ae)', () => {
    expect(CHAT_AKTIV).toBe(false);
    expect(renderToString(<LazyEnergyManagerChat />)).toBe('');
  });
});

describe('Chat-Einbindung', () => {
  it('Endkunden-Seiten laden den Chat nur über LazyEnergyManagerChat (next/dynamic)', () => {
    for (const datei of ['../components/eyond-home/EyondHome.tsx', '../components/eyond-home/HomeCheck.tsx']) {
      const quelle = readFileSync(new URL(datei, import.meta.url), 'utf8');
      expect(quelle).toContain("from '../chat/LazyEnergyManagerChat'");
      expect(quelle).not.toMatch(/from '\.\.\/chat\/(EnergyManagerChat|KonfigChat|Chat)'/);
    }
    expect(readFileSync(new URL('../components/chat/LazyEnergyManagerChat.tsx', import.meta.url), 'utf8')).toContain("dynamic(() => import('./EnergyManagerChat'))");
  });
});
