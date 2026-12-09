import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PartnerPortal from '../components/partner/PartnerPortal';
import type { ScreenId } from '../lib/partner';

/** Angemeldetes Portal auf einer Ansicht. Der Hash ist das Ziel, wie beim Direktlink. GET /api/leads liefert keine Leads. */
function portal(screenId: ScreenId) {
  window.history.replaceState(null, '', `/partner/#${screenId}`);
  render(<PartnerPortal start={{ angemeldet: true, screen: screenId }} />);
  return userEvent.setup();
}

/** Karte in einer Liste („In Arbeit“, „Neue Anfragen“) mit diesem Namen. */
const karte = (liste: HTMLElement, name: string) => within(liste).getByText(name).closest('li') as HTMLElement;
const inArbeit = () => screen.getByRole('heading', { name: 'In Arbeit' }).nextElementSibling as HTMLElement;
const neueAnfragen = () => document.getElementById('neue-anfragen') as HTMLElement;
const plzFeld = () => document.getElementById('pa-k-plz') as HTMLInputElement;

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ leads: [] }), { status: 200 })));
});

describe('Portal: neue Anfrage annehmen', () => {
  it('„Details ansehen“ zeigt die Anfrage ohne Kontaktdaten', async () => {
    const user = portal('leads');
    await user.click(within(karte(neueAnfragen(), 'Herr Yilmaz')).getByRole('button', { name: 'Details ansehen' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Neue Anfrage: Herr Yilmaz');
    expect(screen.getAllByText('Kontaktdaten siehst du, sobald du annimmst.').length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toContain('yilmaz@example.de');
    expect(document.body.textContent).not.toContain('0170 5523871');
  });

  it('„Annehmen“ meldet die Annahme, der Lead steht unter „In Arbeit“ und die Details zeigen den Kontakt', async () => {
    const user = portal('leads');
    expect(within(inArbeit()).queryByText('Herr Yilmaz')).toBeNull();

    await user.click(within(karte(neueAnfragen(), 'Herr Yilmaz')).getByRole('button', { name: 'Annehmen' }));
    expect(screen.getByText('Lead angenommen. Seine Kontaktdaten findest du in den Details.')).toBeTruthy();
    expect(document.getElementById('neue-anfragen')).toBeNull();

    const yilmaz = karte(inArbeit(), 'Herr Yilmaz');
    expect(within(yilmaz).getByText('Kontaktdaten freigeschaltet')).toBeTruthy();
    await user.click(within(yilmaz).getByRole('button', { name: 'Details ansehen' }));
    expect(screen.getByText('yilmaz@example.de')).toBeTruthy();
    expect(screen.getByText('0170 5523871')).toBeTruthy();
  });

  it('vom Kompatibilitäts-Check des Leads führt „Weiter zum Kundentermin“ zum Kundentermin', async () => {
    const user = portal('leads');
    await user.click(within(karte(inArbeit(), 'Familie Neumann')).getByRole('button', { name: 'Kompatibilitäts-Check öffnen' }));
    expect(screen.getByRole('heading', { name: 'Kompatibilitäts-Check für Familie Neumann' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Weiter zum Kundentermin' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Ein Tag mit Bidi' })).toBeTruthy();
    expect(window.location.hash).toBe('#kundentermin');
  });
});

describe('Portal: Kunden einbringen', () => {
  it('nach dem Anlegen kommt der Check für den Kunden, „Später konfigurieren“ führt zu den Leads mit dem neuen Kunden', async () => {
    const user = portal('kunde');
    await user.click(screen.getByRole('button', { name: 'Weiter zum Kompatibilitäts-Check' }));
    expect(screen.getByText('Kunde angelegt.')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Kompatibilitäts-Check für Familie Brandt' })).toBeTruthy();
    expect((screen.getByLabelText('Postleitzahl') as HTMLInputElement).value).toBe('64331');

    await user.click(screen.getByRole('button', { name: 'Später konfigurieren' }));
    expect(window.location.hash).toBe('#leads');
    expect(within(inArbeit()).getByText('Familie Brandt')).toBeTruthy();
  });

  it('ohne PLZ bleibt das Formular stehen und markiert das Feld', async () => {
    const user = portal('kunde');
    await user.clear(plzFeld());
    await user.click(screen.getByRole('button', { name: 'Weiter zum Kompatibilitäts-Check' }));
    expect(screen.getByText('Bitte prüf die markierten Felder.')).toBeTruthy();
    expect(plzFeld().getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('heading', { level: 1, name: 'Kunden einbringen' })).toBeTruthy();
  });
});

describe('Portal: Seitenleiste', () => {
  it('lässt sich einklappen und wieder ausklappen (aria-expanded), der Zustand bleibt gespeichert', async () => {
    const user = portal('uebersicht');
    const knopf = screen.getByRole('button', { name: 'Menü einklappen' });
    expect(knopf.getAttribute('aria-expanded')).toBe('true');
    expect(knopf.getAttribute('aria-controls')).toBe('pa-leiste-nav');

    await user.click(knopf);
    expect(knopf.getAttribute('aria-expanded')).toBe('false');
    expect(knopf.getAttribute('aria-label')).toBe('Menü ausklappen');
    expect(window.localStorage.getItem('pa-leiste-eingeklappt')).toBe('1');

    await user.click(knopf);
    expect(knopf.getAttribute('aria-expanded')).toBe('true');
    expect(window.localStorage.getItem('pa-leiste-eingeklappt')).toBe('0');
  });
});
