import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SupportFormular from '../components/support/SupportFormular';

const absenden = () => screen.getByRole('button', { name: 'Anfrage an den Support senden' });
const fehlerVon = (id: string) => document.getElementById(`${id}-info`)?.textContent ?? '';

describe('Support-Formular: Pflichtfelder', () => {
  it('leer abgeschickt: Meldungen an allen Pflichtfeldern, Fokus auf „Ich bin“, nichts wird gesendet', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<SupportFormular />);
    expect(screen.queryByText('Bitte prüf die markierten Felder.')).toBeNull();

    await user.click(absenden());
    expect(screen.getByText('Bitte prüf die markierten Felder.')).toBeTruthy();
    expect(fehlerVon('sk-rolle')).toBe('Bitte wähl aus, ob du Installateur oder Endkunde bist.');
    expect(fehlerVon('sk-geraet')).toContain('Bitte wähl aus, was betroffen ist');
    expect(fehlerVon('sk-name')).toBe('Bitte trag deinen Namen ein.');
    expect(fehlerVon('sk-anschrift')).toBe('Bitte trag die Anschrift ein, an der das Gerät steht.');
    for (const feld of ['sk-nummer', 'sk-email', 'sk-seriennummer', 'sk-beschreibung']) expect(fehlerVon(feld), feld).not.toBe('');
    expect(document.getElementById('sk-name')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement?.id).toBe('sk-rolle');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('beim Tarif entfällt die Seriennummer und der Platzhalter nennt keine Gerätehinweise; vollständig ausgefüllt kommt die Ticketnummer', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ticket: 'SK-1234' }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<SupportFormular />);

    await user.click(screen.getByRole('radio', { name: 'Endkunde' }));
    await user.click(screen.getByRole('radio', { name: 'Tarif (eyond Stromtarif)' }));
    expect(document.getElementById('sk-seriennummer')).toBeNull();
    const text = document.getElementById('sk-beschreibung') as HTMLTextAreaElement;
    expect(text.placeholder).toBe('Worum geht es? Zum Beispiel deine Rechnung, deinen Abschlag oder den Bonus.');
    expect(text.placeholder).not.toMatch(/LED|Fehlercode/);

    await user.click(screen.getByLabelText('Habe ich gerade nicht zur Hand'));
    await user.type(document.getElementById('sk-name')!, 'Erika Muster');
    await user.type(document.getElementById('sk-anschrift')!, 'Musterweg 1, 12345 Musterstadt');
    await user.type(document.getElementById('sk-email')!, 'erika@example.de');
    await user.type(document.getElementById('sk-handy')!, '0170 1234567');
    await user.type(text, 'Mein Abschlag ist doppelt abgebucht worden.');
    await user.click(absenden());

    expect(await screen.findByText('Danke für deine Anfrage.')).toBeTruthy();
    expect(screen.getByText('SK-1234')).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
