import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import KlasseBadge from '../components/kompatibilitaet/KlasseBadge';
import StatusPill from '../components/StatusPill';
import Badge from '../components/ui/Badge';
import Dialog from '../components/ui/Dialog';
import Segmente from '../components/ui/Segmente';
import Toast from '../components/ui/Toast';

describe('ui/Segmente', () => {
  const html = renderToString(
    <Segmente beschriftung="Ansicht" wert="b" onWahl={() => {}} variante="leiste"
      optionen={[{ wert: 'a', label: 'A', zusatz: 3 }, { wert: 'b', label: 'B' }, { wert: 'c', label: 'C', aus: true }]} />,
  );
  it('ist eine Radiogruppe mit genau einer gewählten Option', () => {
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-label="Ansicht"');
    expect((html.match(/aria-checked="true"/g) ?? []).length).toBe(1);
    expect(html).toMatch(/aria-checked="true"[^>]*>B</);
  });
  it('zeigt Zusatz, sperrt ausgeschaltete Optionen und setzt die Variante', () => {
    expect(html).toContain('<small>3</small>');
    expect(html).toMatch(/disabled=""[^>]*>C</);
    expect(html).toContain('ui-segmente--leiste');
  });
});

describe('ui/Badge und KlasseBadge', () => {
  it('setzt den Ton als Klasse', () => {
    expect(renderToString(<Badge ton="fehler">X</Badge>)).toContain('ui-badge--fehler');
  });
  it('bildet Kompatibilitätsklassen auf Töne ab, ohne Klasse „Gemischte Treffer“', () => {
    expect(renderToString(<KlasseBadge klasse="kompatibel" />)).toMatch(/ui-badge--erfolg[^>]*>Kompatibel</);
    expect(renderToString(<KlasseBadge klasse="nicht-kompatibel" />)).toContain('ui-badge--fehler');
    expect(renderToString(<KlasseBadge />)).toContain('Gemischte Treffer');
  });
});

describe('ui/Toast und ui/Dialog', () => {
  it('Toast hat Rolle, Ort und optionale Aktion', () => {
    const html = renderToString(<Toast ort="oben" rolle="alert" aktion={<button>Neu laden</button>}>Hinweis</Toast>);
    expect(html).toContain('role="alert"');
    expect(html).toContain('ui-toast--oben');
    expect(html).toContain('Neu laden');
  });
  it('Dialog ist über den Titel beschriftet und zeigt Aktionen', () => {
    const html = renderToString(<Dialog offen={false} onSchliessen={() => {}} titel="Titel" aktionen={<button>OK</button>}><p>Text</p></Dialog>);
    const id = html.match(/aria-labelledby="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`id="${id}"`);
    expect(html).toContain('ui-dialog__aktionen');
  });
});

describe('StatusPill', () => {
  it('zeigt, dass der Energy Manager mitarbeitet', () => {
    expect(renderToString(<StatusPill text="sucht" />)).toContain('eyond Energiemanager aktiv');
  });
});
