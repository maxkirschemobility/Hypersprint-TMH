import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import InstallateurLandingpagePage from '../app/eyond-home/installateur/page';
import KompatibilitaetsCheck from '../components/konfigurator/KompatibilitaetsCheck';
import { KOMPATIBILITAET, TECHNIK } from '../content/eyond-home-installateur';
import { LEERE_FAHRZEUGWAHL, zusammenfassung, type CheckEingaben } from '../lib/kompatibilitaet/check';
import { START_ZUSTAND, pruefeGeraet } from '../lib/konfigurator';

const leer: CheckEingaben = { geraete: START_ZUSTAND.geraete, fahrzeug: LEERE_FAHRZEUGWAHL };
const text = (html: string) => html.replace(/<[^>]+>/g, ' ');

describe('Zusammenfassung des Kompatibilitäts-Checks', () => {
  it('ohne Eingaben ist alles noch offen', () => {
    const zeilen = zusammenfassung(leer);
    expect(zeilen.map((z) => z.geraet)).toEqual(['Wechselrichter', 'Heimspeicher', 'Wärmepumpe', 'E-Auto']);
    expect(zeilen.every((z) => z.status === 'Noch offen' && z.art === 'offen')).toBe(true);
  });

  it('kompatible Hersteller, unbekannte nach Zielgruppe formuliert, Fahrzeugstatus wie im Konfigurator', () => {
    const e: CheckEingaben = {
      geraete: { pv: pruefeGeraet('pv', 'SMA'), speicher: pruefeGeraet('speicher', 'Gibtsnicht GmbH'), wp: START_ZUSTAND.geraete.wp },
      fahrzeug: { marke: 'mercedes', modell: 'glc', markeAndere: '' },
    };
    const [pv, speicher, wp, auto] = zusammenfassung(e, 'installateur');
    expect(pv).toMatchObject({ wahl: 'SMA', status: 'Kompatibel', art: 'ok' });
    expect(speicher).toMatchObject({ wahl: 'Gibtsnicht GmbH', status: 'Prüfst du vor Ort', art: 'chk' });
    expect(wp.art).toBe('offen');
    expect(auto).toMatchObject({ wahl: 'Mercedes-Benz GLC elektrisch', status: 'Freigegeben', art: 'ok' });
    expect(zusammenfassung(e, 'kunde')[1].status).toBe('Prüft dein Installateur');
  });

  it('Fahrzeug: Mercedes ohne Modell offen, bald/nicht unterstützt, andere Marke mit Namen', () => {
    const auto = (f: CheckEingaben['fahrzeug']) => zusammenfassung({ ...leer, fahrzeug: f })[3];
    expect(auto({ marke: 'mercedes', modell: '', markeAndere: '' }).art).toBe('offen');
    expect(auto({ marke: 'vw', modell: '', markeAndere: '' })).toMatchObject({ status: 'Bald verfügbar', art: 'chk' });
    expect(auto({ marke: 'other', modell: '', markeAndere: 'Tesla' })).toMatchObject({ wahl: 'Tesla', status: 'Noch nicht unterstützt' });
  });
});

describe('Baustein KompatibilitaetsCheck', () => {
  it.each(['kunde', 'installateur'] as const)('rendert drei Geräte-Checks, Fahrzeug und Zusammenfassung (%s)', (zielgruppe) => {
    const html = renderToString(<KompatibilitaetsCheck zielgruppe={zielgruppe} />);
    for (const feld of ['pv', 'speicher', 'wp']) expect(html).toContain(`id="kf-geraet-${feld}"`);
    // Drei Geräte plus das Fahrzeug, alle als Freitext mit Vorschlägen.
    expect(html.match(/role="combobox"/g)).toHaveLength(4);
    expect(html).toContain('id="q-fahrzeug"');
    expect(html).toContain('Häufig:');
    expect(html).toContain('Mercedes-Benz');
    expect(html).toContain('class="i-kmock"');
    expect(html.match(/class="km-row"/g)).toHaveLength(4);
    expect(text(html)).toContain('Noch offen');
    const untertitel = zielgruppe === 'installateur' ? 'Die konkrete Modellfreigabe bestätigst du.' : 'Das genaue Modell bestätigt dein Installateur.';
    expect(html).toContain(untertitel);
  });
});

describe('Einbau', () => {
  it('Installateur-Landingpage: #i-kompat zeigt keine Beispielkarte und verweist auf den Partnerbereich (kein Live-Check)', () => {
    const html = renderToString(<InstallateurLandingpagePage />);
    const abschnitt = html.slice(html.indexOf('id="i-kompat"'));
    expect(abschnitt.slice(0, abschnitt.indexOf('</section>'))).not.toContain('i-kmock');
    expect(abschnitt).toContain('nach der Anmeldung im Partnerbereich');
    expect(abschnitt.slice(0, abschnitt.indexOf('</section>'))).toContain('href="/partner/#anmeldung"');
    expect(html).not.toContain('role="combobox"');
    expect(TECHNIK.link.href).toBe('/partner/#anmeldung');
  });
});
