import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Chat from '../components/Chat';
import { Danke } from '../components/bestellung/Abschluss';
import Faq from '../components/wissen/Faq';
import { fuerKanal, START_EINTRAEGE } from '../lib/wissensbasis';
import { startPassport } from '../lib/bestellung';

const ENTWURF = 'Kann mein Auto bidirektional laden?';

describe('Faq', () => {
  it('zeigt sofort den Startbestand: freigegebene Fragen, keine Entwürfe', () => {
    const html = renderToString(<Faq />);
    expect(html).toContain('Häufige Fragen');
    expect(html).toContain('Antworten aus der eyond Wissensbasis');
    expect(html).toContain('<details');
    expect(html).toContain('Brauche ich einen Smart Meter?');
    expect(html).not.toContain(ENTWURF);
    expect(html.match(/<details/g)).toHaveLength(fuerKanal(START_EINTRAEGE, 'faq').length);
  });

  it('erscheint auf der Dankeseite', () => {
    const p = startPassport('hot', 'mit');
    p.installateur = 'p1';
    expect(renderToString(<Danke p={p} />)).toContain('Häufige Fragen');
  });
});

describe('Chat: Beispielfragen', () => {
  it('zeigt Vorschläge als Knöpfe, solange noch nichts gefragt wurde', () => {
    const html = renderToString(<Chat vorschlaege={['Was passiert bei Stromausfall?']} />);
    expect(html).toContain('Beispielfragen');
    expect(html).toContain('Was passiert bei Stromausfall?');
  });

  it('ohne Vorschläge keine Liste', () => {
    expect(renderToString(<Chat />)).not.toContain('Beispielfragen');
  });
});
