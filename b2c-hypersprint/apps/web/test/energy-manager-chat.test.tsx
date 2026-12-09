import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import HomeCheckPage from '../app/eyond-home/home-check/page';
import EyondHomePage from '../app/eyond-home/page';
import EnergyManagerChat from '../components/chat/EnergyManagerChat';
import Konfigurator from '../components/konfigurator/Konfigurator';
import { CHAT_AKTIV, abonniereChatFokus, chatPassport, leseChatFokus, setzeChatFokus } from '../lib/chatKontext';
import { START_ZUSTAND, ergebnisIndex } from '../lib/konfigurator';

describe('Frag den Energy Manager: schwebender Chat', () => {
  it('für den Nutzertest abgeschaltet: kein Knopf auf /eyond-home/ und /eyond-home/home-check/ (Feedback 20261203T160550-db98ae)', () => {
    expect(CHAT_AKTIV).toBe(false);
    for (const Seite of [EyondHomePage, HomeCheckPage]) {
      const html = renderToString(<Seite />);
      expect(html).not.toContain('emc-knopf');
      expect(html).not.toContain('Frag den Energy Manager');
    }
    expect(renderToString(<EnergyManagerChat anfangsOffen />)).toBe('');
  });

  it('eingeschaltet: Fenster mit Schließen-Knopf und Chat-Eingabe', () => {
    const html = renderToString(<EnergyManagerChat anfangsOffen aktiv />);
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-label="Chat schließen"');
    expect(html).toContain('aria-label="Nachricht"');
    expect(html).toContain('Wenn du den Home-Check machst');
  });

  it('Installateur-Variante im Portal: kein Chat im Ergebnis', () => {
    const ende = ergebnisIndex('installateur');
    const html = renderToString(<Konfigurator variante="installateur" vorbelegung={{ ...START_ZUSTAND, schritt: ende, weitester: ende }} />);
    expect(html).not.toContain('Frag den Energy Manager');
    expect(html).not.toContain('emc-knopf');
  });
});

describe('chatKontext', () => {
  it('meldet neuen Fokus an Abonnenten, gleicher Wert löst nichts aus', () => {
    const h = vi.fn();
    const ab = abonniereChatFokus(h);
    setzeChatFokus('Konfigurator: PV 9 kWp');
    setzeChatFokus('Konfigurator: PV 9 kWp');
    expect(h).toHaveBeenCalledTimes(1);
    expect(leseChatFokus()).toBe('Konfigurator: PV 9 kWp');
    ab();
    setzeChatFokus(null);
    expect(h).toHaveBeenCalledTimes(1);
    expect(leseChatFokus()).toBeNull();
  });

  it('Passport mit Fokus aus dem Konfigurator, sonst nur Quelle', () => {
    expect(chatPassport('X')).toEqual({ quelle: 'konfigurator', fokus: 'X' });
    expect(chatPassport(null)).toEqual({ quelle: 'eyond-home' });
  });
});
