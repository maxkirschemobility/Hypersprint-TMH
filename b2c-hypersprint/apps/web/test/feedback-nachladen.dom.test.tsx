import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import FeedbackListe from '../components/FeedbackListe';
import { NACHLADEN_MS } from '../lib/feedback';

const sichtbarkeit = (wert: 'visible' | 'hidden') => Object.defineProperty(document, 'visibilityState', { value: wert, configurable: true });

describe('Feedback-Board: automatisches Nachladen', () => {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ items: [] }), { status: 200 }));
  beforeEach(() => {
    fetchMock.mockClear();
    vi.useFakeTimers();
    vi.stubGlobal('fetch', fetchMock);
    sichtbarkeit('visible');
  });
  afterEach(() => { vi.useRealTimers(); sichtbarkeit('visible'); });

  it('lädt alle 20 Sekunden nach, solange der Tab sichtbar ist', async () => {
    expect(NACHLADEN_MS).toBe(20_000);
    render(<FeedbackListe />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await act(async () => { vi.advanceTimersByTime(NACHLADEN_MS - 1); });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await act(async () => { vi.advanceTimersByTime(1); });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('pausiert im Hintergrund und lädt sofort, wenn der Tab wieder sichtbar wird', async () => {
    render(<FeedbackListe />);
    sichtbarkeit('hidden');
    await act(async () => { vi.advanceTimersByTime(NACHLADEN_MS * 3); });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    sichtbarkeit('visible');
    await act(async () => { document.dispatchEvent(new Event('visibilitychange')); });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
