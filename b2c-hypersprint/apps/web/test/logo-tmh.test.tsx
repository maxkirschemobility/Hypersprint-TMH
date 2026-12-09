import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import InstallateurLandingpagePage from '../app/eyond-home/installateur/page';
import EyondHomePage from '../app/eyond-home/page';
import PartnerPage from '../app/partner/page';
import SupportPage from '../app/support/page';
import { KOPF, PARTNER_WERDEN_HREF, PORTAL_HREF } from '../content/eyond-home-installateur';

const LOCKUP = 'aria-label="eyond by The Mobility House Energy"';
const kopf = (html: string) => html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';

describe('Logo „eyond by The Mobility House Energy“ auf den Installateur-Seiten', () => {
  it('/partner/: Kopf und Fuß zeigen das Lockup', () => {
    const html = renderToString(<PartnerPage />);
    expect(kopf(html)).toContain(LOCKUP);
    expect(html.match(/<footer[\s\S]*?<\/footer>/)?.[0]).toContain(LOCKUP);
  });

  it('Installateur-Landingpage: Kopf mit Lockup, Abschnitts-Navigation und CTAs, Footer mit Lockup und ©', () => {
    const html = renderToString(<InstallateurLandingpagePage />);
    const k = kopf(html);
    expect(k).toContain(LOCKUP);
    expect(k).toContain('href="#top"');
    for (const [href, text] of KOPF.nav) {
      expect(k).toContain(`href="${href}"`);
      expect(k).toContain(text);
      expect(html).toContain(`id="${href.slice(1)}"`);
    }
    expect(k).toContain(`href="${PORTAL_HREF}"`);
    expect(k).toContain(`href="${PARTNER_WERDEN_HREF}"`);
    expect(html).toContain('id="top"');
    const fuss = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    expect(fuss).toContain(LOCKUP);
    expect(fuss).toContain('© 2026 The Mobility House Energy GmbH');
  });

  it('Endkunden-Seiten zeigen in Kopf und Fuß nur das eyond-Logo, © und TMH-Abschnitt bleiben', () => {
    for (const Seite of [EyondHomePage, SupportPage]) {
      const html = renderToString(<Seite />);
      expect(html).not.toContain('aria-label="eyond by The Mobility House');
      expect(kopf(html)).toContain('aria-label="eyond"');
      expect(html.match(/<footer[\s\S]*?<\/footer>/)?.[0]).toContain('aria-label="eyond"');
      expect(html).toContain('© 2026 The Mobility House Energy GmbH');
    }
    expect(renderToString(<EyondHomePage />)).toContain('The Mobility House Energy');
  });
});
