import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Druckblatt } from '../components/konfigurator/Druckblatt';
import PdfSpeichern from '../components/konfigurator/PdfSpeichern';
import Weiter from '../components/konfigurator/Weiter';
import { START_ZUSTAND, berechne, ergebnisIndex, type KonfigZustand } from '../lib/konfigurator';
import { pdfAusBildern, seitenSchnitte } from '../lib/pdf';
import { LEERES_PDF_FORMULAR, pdfDateiname, pruefePdf, type PdfFormular } from '../lib/pdf-angebot';

const Z: KonfigZustand = {
  ...START_ZUSTAND, schritt: ergebnisIndex('kunde'), weitester: ergebnisIndex('kunde'), plz: '64347', stellplatz: 'ja', pv: 'ja', kwp: 9,
  speicher: 'nein', auto: 'ja', marke: 'mercedes', modell: 'glc', wallbox: 'nein', hems: 'nein', wp: 'nein', smartMeter: 'ja', wechsel: 'ja',
};
const HEUTE = new Date(2026, 11, 4);
const E = berechne(Z, HEUTE);
const GUT: PdfFormular = { vorname: ' Jana ', nachname: 'Muster', email: 'jana@example.de' };

const text = (b: Uint8Array) => new TextDecoder('latin1').decode(b);

describe('lib/pdf: PDF aus JPEG-Seiten (Feedback 20261204T102401-abda9b)', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 0xff, 0xd9]);
  const pdf = pdfAusBildern([{ jpeg, breitePx: 1000, hoehePx: 1400 }, { jpeg, breitePx: 1000, hoehePx: 500 }]);
  const s = text(pdf);

  it('ist ein PDF mit zwei A4-Seiten und eingebetteten JPEGs', () => {
    expect(s.startsWith('%PDF-1.4')).toBe(true);
    expect(s.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(s).toContain('/Count 2');
    expect(s.match(/\/Type \/Page\b/g)).toHaveLength(2);
    expect(s.match(/\/Filter \/DCTDecode/g)).toHaveLength(2);
    expect(s).toContain('/MediaBox [0 0 595.28 841.89]');
  });

  it('Querverweistabelle zeigt auf die Objekte', () => {
    const start = Number(/startxref\n(\d+)/.exec(s)![1]);
    expect(s.slice(start, start + 4)).toBe('xref');
    const eintraege = s.slice(start).split('\n').filter((l) => / 00000 n $/.test(l));
    eintraege.forEach((l, i) => expect(s.slice(Number(l.slice(0, 10)))).toMatch(new RegExp(`^${i + 1} 0 obj`)));
  });
});

describe('lib/pdf: Seiten schneiden', () => {
  it('eine Seite, wenn das Blatt passt oder nur wenig zu lang ist', () => {
    expect(seitenSchnitte(900, 1000)).toEqual([[0, 900]]);
    expect(seitenSchnitte(1100, 1000)).toEqual([[0, 1100]]);
  });
  it('sonst seitenweise', () => {
    expect(seitenSchnitte(2500, 1000)).toEqual([[0, 1000], [1000, 2000], [2000, 2500]]);
  });
});

describe('lib/pdf-angebot: Angaben vor dem Download', () => {
  it('verlangt Vorname, Nachname und E-Mail', () => {
    expect(Object.keys(pruefePdf(LEERES_PDF_FORMULAR)).sort()).toEqual(['email', 'nachname', 'vorname']);
    expect(pruefePdf(GUT)).toEqual({});
  });
  it('prüft das E-Mail-Format', () => {
    expect(pruefePdf({ ...GUT, email: 'kaputt' }).email).toContain('Das sieht nicht nach einer E-Mail-Adresse aus.');
  });
  it('Dateiname mit Datum, ohne persönliche Angaben', () => {
    expect(pdfDateiname(HEUTE)).toBe('eyond-Home-Check-2026-12-04.pdf');
  });
});

describe('Dialog „Angebot als PDF speichern“', () => {
  const zeige = (versucht = false, f = LEERES_PDF_FORMULAR) => renderToString(
    <PdfSpeichern z={Z} e={E} offen onSchliessen={() => {}} start={f} versuchtStart={versucht} />,
  );
  it('fragt Vorname, Nachname und E-Mail, mit Prototyp-Hinweis', () => {
    const html = zeige();
    for (const t of ['Angebot als PDF speichern', 'Vorname', 'Nachname', 'E-Mail', 'PDF herunterladen', 'Prototyp: Deine Angaben werden nicht gesendet oder gespeichert.']) expect(html).toContain(t);
  });
  it('zeigt Fehler am Feld nach dem Absendeversuch', () => {
    const html = zeige(true);
    expect(html).toContain('Bitte trag deinen Vornamen ein.');
    expect(html).toContain('Bitte trag deinen Nachnamen ein.');
    expect(html).toContain('Bitte trag deine E-Mail-Adresse ein.');
  });
  it('die Leiste öffnet den Dialog statt den Druck', () => {
    const html = renderToString(<Weiter z={Z} e={E} />);
    expect(html).toContain('Angebot als PDF speichern');
    expect(html).toContain('PDF herunterladen');
  });
});

describe('Druckblatt mit Empfänger', () => {
  it('nennt Name und E-Mail im Kopf', () => {
    const html = renderToString(<Druckblatt z={Z} e={E} link="https://x.de" datum={HEUTE} fuer={{ name: 'Jana Muster', email: 'jana@example.de' }} />);
    expect(html).toContain('Jana Muster');
    expect(html).toContain('jana@example.de');
  });
});
