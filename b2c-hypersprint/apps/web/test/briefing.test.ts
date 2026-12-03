import { describe, expect, it } from 'vitest';
import { holeBriefing } from '../lib/briefing';
import { passportFuerApi, startPassport } from '../lib/bestellung';

const antwort = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe('passportFuerApi', () => {
  it('entfernt Kontakt und Einwilligungen, Fotos werden zu Booleans', () => {
    const p = startPassport('hot', 'mit');
    p.kontakt.email = 'geheim@example.de';
    p.fotos.installationsort = 'data:image/jpeg;base64,AAAA';
    const out = passportFuerApi(p);
    expect(JSON.stringify(out)).not.toContain('geheim@example.de');
    expect(out).not.toHaveProperty('kontakt');
    expect(out).not.toHaveProperty('einwilligungen');
    expect(out.fotos).toEqual({ installationsort: true, zaehlerschrank: false });
  });
});

describe('holeBriefing', () => {
  it('200 liefert das Objekt', async () => {
    const r = await holeBriefing({}, antwort(200, { text: '- a', quelle: 'llm' }));
    expect(r).toEqual({ text: '- a', quelle: 'llm' });
  });
  it('500 liefert null', async () => {
    expect(await holeBriefing({}, antwort(500, {}))).toBeNull();
  });
  it('Exception liefert null', async () => {
    const f = (async () => { throw new Error('netz'); }) as unknown as typeof fetch;
    expect(await holeBriefing({}, f)).toBeNull();
  });
});
