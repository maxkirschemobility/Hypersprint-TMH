import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SoFunktionierts from '../components/eyond-home/SoFunktionierts';

const uhr = (c: HTMLElement) => c.querySelector('.how-sim')?.getAttribute('data-uhr');

// „So funktioniert's“: vier Standbilder, keine Zeit-Wiedergabe; nur der Stepper wechselt das Bild.
describe('So funktioniert\'s: Standbilder', () => {
  it('läuft nicht von selbst weiter (kein requestAnimationFrame, Bild bleibt stehen)', () => {
    vi.useFakeTimers();
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    const { container } = render(<SoFunktionierts />);
    expect(uhr(container)).toBe('12:00');
    act(() => { vi.advanceTimersByTime(60_000); });
    expect(uhr(container)).toBe('12:00');
    expect(screen.getByRole('tab', { selected: true }).getAttribute('aria-label')).toBe('Schritt 1 von 4: Verbinden');
    expect(raf).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('Stepper, Pfeile und Tastatur wechseln Text und Standbild gemeinsam', () => {
    const { container } = render(<SoFunktionierts />);
    fireEvent.click(screen.getByRole('tab', { name: /Zurückgeben/ }));
    expect(uhr(container)).toBe('22:30');
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Abends versorgt dein Auto das Haus.');
    fireEvent.click(screen.getByRole('button', { name: 'Vorheriger Schritt' }));
    expect(uhr(container)).toBe('14:00');
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'End' });
    expect(uhr(container)).toBe('02:30');
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Flexibilität wird belohnt.');
  });
});
