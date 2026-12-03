import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import HomeCheck from '../components/eyond-home/HomeCheck';

// Interaktion im Home-Check: Schritt 1 ausfüllen, Schritt 2 mit Pflicht-Hersteller.
describe('Home-Check: Schritt 1 → 2', () => {
  it('„Weiter“ ist erst mit PLZ und Stellplatz klickbar und führt zu Schritt 2', async () => {
    const user = userEvent.setup();
    render(<HomeCheck />);
    expect(screen.getByText('Schritt 1 von 7')).toBeTruthy();
    const weiter = screen.getByRole('button', { name: 'Weiter' }) as HTMLButtonElement;
    expect(weiter.disabled).toBe(true);

    await user.type(screen.getByLabelText('Postleitzahl'), '64331');
    expect(screen.getByText('Postleitzahl erkannt')).toBeTruthy();
    await user.click(within(screen.getByRole('group', { name: 'Eigener Stellplatz' })).getByRole('button', { name: /^Ja/ }));
    expect(weiter.disabled).toBe(false);

    await user.click(weiter);
    expect(screen.getByText('Schritt 2 von 7')).toBeTruthy();
  });

  it('PV „ja“ ohne Hersteller: „Weiter“ bleibt bei Schritt 2 und zeigt die Meldung am Feld', async () => {
    const user = userEvent.setup();
    render(<HomeCheck />);
    await user.type(screen.getByLabelText('Postleitzahl'), '64331');
    await user.click(within(screen.getByRole('group', { name: 'Eigener Stellplatz' })).getByRole('button', { name: /^Ja/ }));
    await user.click(screen.getByRole('button', { name: 'Weiter' }));

    const optionen = screen.getAllByRole('button').filter((b) => b.classList.contains('opt'));
    await user.click(optionen[0]);
    expect(screen.queryByRole('alert')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Weiter' }));

    expect(screen.getByText('Schritt 2 von 7')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('Bitte gib den Hersteller an oder fotografiere das Typenschild.');

    // Mit einem häufigen Hersteller verschwindet die Meldung, es geht weiter.
    const haeufig = screen.getAllByRole('button').find((b) => b.classList.contains('cx-pick'))!;
    await user.click(haeufig);
    expect(screen.queryByText('Bitte gib den Hersteller an oder fotografiere das Typenschild.')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(screen.getByText('Schritt 3 von 7')).toBeTruthy();
  });
});
