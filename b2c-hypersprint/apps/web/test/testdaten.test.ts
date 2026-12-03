import { afterEach, describe, expect, it, vi } from 'vitest';
import { LEISTE_SCHLUESSEL } from '../lib/partner';
import { FEEDBACK_NAME_KEY } from '../lib/feedback';
import { NAME_KEY as WISSEN_NAME_KEY } from '../lib/wissenseditor';
import { BEHALTEN, BESTAETIGUNG, BROWSER_SCHLUESSEL, browserZuruecksetzen, ergebnisText, testdatenZuruecksetzen } from '../lib/testdaten';

afterEach(() => vi.unstubAllGlobals());

function speicher(start: Record<string, string>): Storage {
  const d = new Map(Object.entries(start));
  return {
    get length() { return d.size; }, clear: () => d.clear(), getItem: (k) => d.get(k) ?? null,
    key: (i) => [...d.keys()][i] ?? null, removeItem: (k) => { d.delete(k); }, setItem: (k, v) => { d.set(k, v); },
  };
}

describe('Testdaten: Browser-Schlüssel zentral gelistet', () => {
  it('kennt die Seitenleiste des Portals und behält Feedback-Name und Wissens-Name', () => {
    expect(BROWSER_SCHLUESSEL.map((s) => s.schluessel)).toContain(LEISTE_SCHLUESSEL);
    expect(BEHALTEN).toEqual(expect.arrayContaining([FEEDBACK_NAME_KEY, WISSEN_NAME_KEY]));
    for (const b of BEHALTEN) expect(BROWSER_SCHLUESSEL.map((s) => s.schluessel)).not.toContain(b);
  });

  it('löscht localStorage und sessionStorage außer den Moderationsdaten und zählt', () => {
    const local = speicher({ [LEISTE_SCHLUESSEL]: '1', [FEEDBACK_NAME_KEY]: 'Moderation', [WISSEN_NAME_KEY]: 'Team', 'unbekannt-neu': 'x' });
    const session = speicher({ 'irgendwas': '1' });
    vi.stubGlobal('window', { localStorage: local, sessionStorage: session });
    expect(browserZuruecksetzen()).toBe(3);
    expect(local.getItem(LEISTE_SCHLUESSEL)).toBeNull();
    expect(local.getItem('unbekannt-neu')).toBeNull();
    expect(local.getItem(FEEDBACK_NAME_KEY)).toBe('Moderation');
    expect(local.getItem(WISSEN_NAME_KEY)).toBe('Team');
    expect(session.length).toBe(0);
  });

  it('wirft nie bei gesperrtem Speicher oder ohne window', () => {
    expect(browserZuruecksetzen()).toBe(0);
    const fenster = {};
    Object.defineProperty(fenster, 'localStorage', { get() { throw new DOMException('insecure', 'SecurityError'); } });
    Object.defineProperty(fenster, 'sessionStorage', { get() { throw new DOMException('insecure', 'SecurityError'); } });
    vi.stubGlobal('window', fenster);
    expect(browserZuruecksetzen()).toBe(0);
  });
});

describe('Testdaten: API-Aufruf und Ergebnistext', () => {
  it('schickt das Bestätigungswort und liefert die Zähler', async () => {
    const geloescht = { leads: 3, angebote: 1, support_anfragen: 2, uebergaben: 0 };
    const f = vi.fn(async () => new Response(JSON.stringify({ geloescht }), { status: 200 }));
    vi.stubGlobal('fetch', f);
    expect(await testdatenZuruecksetzen()).toEqual({ art: 'ok', geloescht });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/testdaten/zuruecksetzen');
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toEqual({ bestaetigung: BESTAETIGUNG });
  });

  it('meldet Fehler bei HTTP-Fehler und ohne Netz', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('x', { status: 502 })));
    expect((await testdatenZuruecksetzen()).art).toBe('fehler');
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch'); }));
    expect((await testdatenZuruecksetzen()).art).toBe('fehler');
  });

  it('formuliert Einzahl/Mehrzahl und lässt Nullen weg', () => {
    expect(ergebnisText({ leads: 3, angebote: 1, support_anfragen: 2, uebergaben: 0 }))
      .toBe('3 Leads, 1 Angebot, 2 Support-Anfragen gelöscht, Browser zurückgesetzt.');
    expect(ergebnisText({ leads: 1, angebote: 2, support_anfragen: 1, uebergaben: 1 }))
      .toBe('1 Lead, 2 Angebote, 1 Support-Anfrage, 1 Typenschild-Übergabe gelöscht, Browser zurückgesetzt.');
    expect(ergebnisText({ leads: 0, angebote: 0, support_anfragen: 0, uebergaben: 0 }))
      .toBe('Keine Testdaten in der API, Browser zurückgesetzt.');
  });
});
