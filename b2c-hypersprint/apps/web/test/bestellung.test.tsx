import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import BestellungPage from '../app/bestellung/page';
import { Angebot, Danke, Installateur, Simulation } from '../components/bestellung/Abschluss';
import { Check, Objekt } from '../components/bestellung/Erfassung';
import StatusPill from '../components/StatusPill';
import { STATUS } from '../content/bestellung';
import {
  SCHRITTE, angebot, ausUrl, fehlend, installateure, naechster, pruefpunkte, quelleAusUrl, startPassport, vorbelegt, vorheriger, type Passport,
} from '../lib/bestellung';

const vollstaendig = (): Passport => {
  const p = startPassport('hot', 'mit');
  p.plz = '70173';
  p.objekt = { wohnsituation: 'efh', eigentum: 'eigentum', strom: 'ja', installationsort: 'garage', stellplatz: 'ja' };
  p.check = { ...p.check, pvKwp: '9,8', speicherKwh: '10', wallbox: 'nein', hems: 'nein', verbrauchKwh: '4500', fahrzeugBidi: 'ja' };
  p.installateur = 'p1';
  p.kontakt = { vorname: 'Erika', nachname: 'Muster', email: 'erika@example.org', telefon: '0711 123456', adresse: 'Musterweg 1' };
  p.einwilligungen = { weitergabe: true, vertrag: true, newsletter: false, werbung: false };
  return p;
};

describe('Bestellstrecke: Einstieg aus der Landingpage', () => {
  it('liest Segment und Smart Meter aus der URL, Unbekanntes wird ignoriert', () => {
    expect(ausUrl('?segment=hot&sm=mit')).toEqual({ segment: 'hot', sm: 'mit' });
    expect(ausUrl('segment=cold&sm=ohne')).toEqual({ segment: 'cold', sm: 'ohne' });
    expect(ausUrl('?segment=foo&sm=bar')).toEqual({ segment: null, sm: null });
    expect(ausUrl('')).toEqual({ segment: null, sm: null });
  });

  it('erkennt die Empfehlung durch den Installateur aus dem Kunden-Link', () => {
    expect(quelleAusUrl('?quelle=installateur')).toBe('installateur');
    expect(quelleAusUrl('?segment=hot&quelle=installateur')).toBe('installateur');
    expect(quelleAusUrl('?quelle=newsletter')).toBeNull();
    expect(quelleAusUrl('')).toBeNull();
  });

  it('belegt den Passport je Segment vor', () => {
    expect(startPassport('hot', 'mit').check).toMatchObject({ pv: 'ja', speicher: 'ja', smartMeter: 'ja' });
    expect(startPassport('medium', 'ohne').check).toMatchObject({ pv: 'ja', speicher: 'nein', smartMeter: 'nein' });
    expect(startPassport('cold', null).check).toMatchObject({ pv: 'nein', speicher: 'nein', smartMeter: '' });
    expect(startPassport(null, null).segment).toBeNull();
  });
});

describe('Bestellstrecke: Pflichtfelder', () => {
  it('Start nur mit gültiger deutscher PLZ', () => {
    const p = startPassport('hot', 'mit');
    expect(fehlend(p, 'plz')).toEqual(['Postleitzahl']);
    p.plz = '7017';
    expect(fehlend(p, 'plz')).toEqual(['Postleitzahl']);
    p.plz = '70173';
    expect(fehlend(p, 'plz')).toEqual([]);
  });

  it('Fotos sind optional', () => {
    expect(fehlend(startPassport(null, null), 'fotos')).toEqual([]);
  });

  it('fragt Details nur, wenn ein Gerät vorhanden ist', () => {
    const p = vollstaendig();
    expect(fehlend(p, 'check')).toEqual([]);
    p.check.pvKwp = '';
    expect(fehlend(p, 'check')).toContain('Leistung der PV-Anlage');
    p.check.pv = 'nein';
    expect(fehlend(p, 'check')).not.toContain('Leistung der PV-Anlage');
    p.check.wallbox = 'ja';
    expect(fehlend(p, 'check')).toContain('Ist deine Wallbox bidirektional?');
  });

  it('Anfrage nur mit Kontaktdaten und den beiden Pflicht-Einwilligungen', () => {
    const p = vollstaendig();
    expect(fehlend(p, 'kontakt')).toEqual([]);
    p.kontakt.email = 'keine-mail';
    p.einwilligungen.vertrag = false;
    expect(fehlend(p, 'kontakt')).toEqual(['E-Mail', 'Einwilligung Vertrag und Angebot']);
  });

  it('ohne Installateur keine Anfrage', () => {
    const p = vollstaendig();
    p.installateur = null;
    expect(fehlend(p, 'installateur')).toEqual(['Installateur']);
  });
});

describe('Bestellstrecke: Angebot', () => {
  it('ohne kompatible Wallbox: Paket aus BiDi-Wallbox und HEMS für 3.789 € UVP plus Monatsgebühr', () => {
    const a = angebot(vollstaendig());
    expect(a.id).toBe('paket');
    expect(a.summe).toBe(3789);
    expect(a.positionen.map((x) => x.preis)).toEqual([2990, 799]);
    expect(a.gebuehrMonat).toBe(6);
  });

  it('mit bidirektionaler Wallbox: nur HEMS', () => {
    const p = vollstaendig();
    p.check.wallbox = 'ja';
    p.check.wallboxBidi = 'ja';
    expect(angebot(p)).toMatchObject({ id: 'hems', summe: 799, gebuehrMonat: 6 });
  });

  it('ohne Smart Meter kommt der Metrify-Einbau dazu', () => {
    const p = vollstaendig();
    expect(angebot(p).smartMeter).toBe(false);
    p.check.smartMeter = 'nein';
    expect(angebot(p).smartMeter).toBe(true);
    p.check.smartMeter = 'unbekannt';
    expect(angebot(p).smartMeter).toBe(true);
  });
});

describe('Bestellstrecke: Installateure und Navigation', () => {
  it('fünf Partner, Premium zuerst, dann nach Entfernung', () => {
    const liste = installateure();
    expect(liste).toHaveLength(5);
    const premium = liste.filter((i) => i.premium);
    expect(liste.slice(0, premium.length).every((i) => i.premium)).toBe(true);
    const rest = liste.slice(premium.length).map((i) => i.km);
    expect(rest).toEqual([...rest].sort((a, b) => a - b));
  });

  it('läuft durch alle Schritte bis zum Dank', () => {
    expect(SCHRITTE[0]).toBe('plz');
    expect(naechster('kontakt')).toBe('danke');
    expect(naechster('danke')).toBe('danke');
    expect(vorheriger('objekt')).toBe('plz');
    expect(vorheriger('plz')).toBe('plz');
  });
});

describe('Bestellstrecke: Seite', () => {
  it('startet mit der Postleitzahl', () => {
    const html = renderToString(<BestellungPage />);
    expect(html).toContain('Postleitzahl');
    expect(html).toContain('Angebot für dein Haus');
  });
});

describe('Bestellstrecke: keine internen Hinweise in der Oberfläche', () => {
  it('Angebot, Simulation, Installateur und Danke enthalten weder "Annahme" noch "noch offen"', () => {
    const p = vollstaendig();
    p.check.smartMeter = 'nein';
    p.objekt.eigentum = 'miete';
    const seiten = [
      renderToString(<Angebot p={p} />),
      renderToString(<Simulation p={p} />),
      renderToString(<Installateur p={p} aendern={() => {}} />),
      renderToString(<Danke p={p} />),
      renderToString(<Objekt p={p} aendern={() => {}} />),
    ];
    for (const html of seiten) {
      expect(html).not.toMatch(/Annahme/);
      expect(html).not.toMatch(/noch offen/);
      expect(html).not.toMatch(/Offering Studio/);
    }
  });
});

describe('Bestellstrecke: Prüfpunkte, Vorbelegung, Status', () => {
  it('pruefpunkte liefert vier Punkte in fester Reihenfolge', () => {
    const p = vollstaendig();
    expect(pruefpunkte(p)).toEqual([
      { text: 'PV-Anlage erkannt (9,8 kWp)', ok: true },
      { text: 'ChargeLine BiDi eingeplant', ok: true },
      { text: 'Smart Meter vorhanden', ok: true },
      { text: 'Dein Auto kann bidirektional laden', ok: true },
    ]);
    p.check.smartMeter = 'nein';
    expect(pruefpunkte(p)[2]).toEqual({ text: 'Smart Meter fehlt – Einbau über Metrify eingeplant', ok: false });
  });

  it('pruefpunkte deckt die anderen Zweige ab', () => {
    const p = startPassport('cold', null);
    p.check.wallbox = 'ja'; p.check.wallboxBidi = 'ja'; p.check.fahrzeugBidi = 'geplant';
    expect(pruefpunkte(p).map((x) => x.text)).toEqual([
      'Keine PV-Anlage – das System funktioniert auch so',
      'Bidirektionale Wallbox vorhanden – du brauchst nur das HEMS',
      'Smart Meter fehlt – Einbau über Metrify eingeplant',
      'Neues Auto geplant – die Wallbox ist vorbereitet',
    ]);
    p.check.fahrzeugBidi = 'unbekannt';
    expect(pruefpunkte(p)[3]).toEqual({ text: 'Fahrzeug prüft dein Installateur', ok: false });
  });

  it('vorbelegt nennt die vorbelegten Felder', () => {
    expect(vorbelegt('hot', 'mit')).toEqual(expect.arrayContaining(['pv', 'speicher', 'smartMeter']));
    expect(vorbelegt('cold', null)).toEqual(['pv', 'speicher']);
    expect(vorbelegt(null, null)).toEqual([]);
  });

  it('STATUS hat für jeden Schritt einen Text', () => {
    for (const s of [...SCHRITTE, 'danke' as const]) expect(STATUS[s].trim()).not.toBe('');
  });

  it('rendert Marke „aus deinen Angaben“ und die Status-Pille', () => {
    expect(renderToString(<Check p={startPassport('hot', 'mit')} aendern={() => {}} />)).toContain('aus deinen Angaben');
    expect(renderToString(<Check p={startPassport(null, null)} aendern={() => {}} />)).not.toContain('aus deinen Angaben');
    expect(renderToString(<StatusPill text="sucht" />)).toContain('Energy Manager aktiv');
  });
});

describe('Bestellstrecke: Wortwahl', () => {
  it('Angebot heißt Empfehlung für dein Haus', () => {
    const html = renderToString(<Angebot p={startPassport(null, null)} />);
    expect(html).toContain('Deine Empfehlung');
    expect(html).toContain('Empfehlung für dein Haus');
    expect(html).not.toContain('Dein Angebot');
  });
});

describe('Bestellstrecke: Nutzen und Hilfe', () => {
  it('Empfehlung nennt den Nutzen, Dankeseite die Hilfe', () => {
    expect(renderToString(<Angebot p={startPassport('hot', 'mit')} />)).toContain('Was du davon hast');
    expect(renderToString(<Angebot p={startPassport('cold', null)} />)).toContain('Günstig laden');
    const danke = renderToString(<Danke p={vollstaendig()} />);
    expect(danke).toContain('Wir sind für dich da');
    expect(danke).toContain('tel:');
  });
});
