import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import TestdatenZuruecksetzen from '../components/test/TestdatenZuruecksetzen';
import { LEISTE_SCHLUESSEL } from '../lib/partner';
import { FEEDBACK_NAME_KEY } from '../lib/feedback';

// jsdom kennt showModal nicht: Dialog öffnet sich dann über das open-Attribut nicht, der Inhalt ist trotzdem im DOM.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.removeAttribute('open'); };

const knopf = () => screen.getByRole('button', { name: 'Daten für neues Interview zurücksetzen' });

describe('Knopf „Daten für neues Interview zurücksetzen“', () => {
  it('fragt im eigenen Dialog nach, ruft erst nach Bestätigung die API und zeigt das Ergebnis', async () => {
    const geloescht = { leads: 3, angebote: 1, support_anfragen: 2, uebergaben: 0 };
    const f = vi.fn(async () => new Response(JSON.stringify({ geloescht }), { status: 200 }));
    vi.stubGlobal('fetch', f);
    const confirm = vi.spyOn(window, 'confirm');
    window.localStorage.setItem(LEISTE_SCHLUESSEL, '1');
    window.localStorage.setItem(FEEDBACK_NAME_KEY, 'Moderation');
    const user = userEvent.setup();
    render(<TestdatenZuruecksetzen />);

    await user.click(knopf());
    expect(f).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
    expect(screen.getByText(/Leads, vorgemerkten Angebote, Support-Anfragen/)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Ja, zurücksetzen' }));
    expect(await screen.findByText('3 Leads, 1 Angebot, 2 Support-Anfragen gelöscht, Browser zurückgesetzt.')).toBeTruthy();
    expect(screen.getByText(/Portal und Home-Check in allen offenen Tabs neu laden/)).toBeTruthy();
    expect(f).toHaveBeenCalledOnce();
    expect(window.localStorage.getItem(LEISTE_SCHLUESSEL)).toBeNull();
    expect(window.localStorage.getItem(FEEDBACK_NAME_KEY)).toBe('Moderation');
  });

  it('Abbrechen lässt alles, wie es ist', async () => {
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    window.localStorage.setItem(LEISTE_SCHLUESSEL, '1');
    const user = userEvent.setup();
    render(<TestdatenZuruecksetzen />);
    await user.click(knopf());
    await user.click(screen.getByRole('button', { name: 'Abbrechen' }));
    expect(f).not.toHaveBeenCalled();
    expect(window.localStorage.getItem(LEISTE_SCHLUESSEL)).toBe('1');
  });

  it('meldet, wenn die API nicht erreichbar ist (Browser ist trotzdem zurückgesetzt)', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('Failed to fetch'); }));
    window.localStorage.setItem(LEISTE_SCHLUESSEL, '1');
    const user = userEvent.setup();
    render(<TestdatenZuruecksetzen />);
    await user.click(knopf());
    await user.click(screen.getByRole('button', { name: 'Ja, zurücksetzen' }));
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toContain('API nicht erreichbar');
    expect(window.localStorage.getItem(LEISTE_SCHLUESSEL)).toBeNull();
  });
});
