import { describe, expect, it } from 'vitest';
import { parseSse } from '../lib/sse';

describe('parseSse', () => {
  it('parst vollständige Events und behält den Rest', () => {
    const { events, rest } = parseSse('event: text\ndata: {"delta":"Hal"}\n\nevent: text\ndata: {"del');
    expect(events).toEqual([{ event: 'text', data: { delta: 'Hal' } }]);
    expect(rest).toBe('event: text\ndata: {"del');
  });

  it('setzt Chunks über Grenzen zusammen', () => {
    const a = parseSse('event: done\nda');
    const b = parseSse(a.rest + 'ta: {"stop":"end_turn"}\n\n');
    expect(b.events).toEqual([{ event: 'done', data: { stop: 'end_turn' } }]);
    expect(b.rest).toBe('');
  });

  it('verträgt Umlaute und mehrere Events in einem Chunk', () => {
    const { events } = parseSse('event: text\ndata: {"delta":"für"}\n\nevent: done\ndata: {}\n\n');
    expect(events.map((e) => e.event)).toEqual(['text', 'done']);
    expect((events[0].data as { delta: string }).delta).toBe('für');
  });
});
