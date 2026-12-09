import { describe, expect, it } from 'vitest';
import { WIDGET_TAGS, mitFeedback } from '../scripts/feedback-widget.mjs';

describe('Feedback-Widget auf Landingpages', () => {
  it('hängt Stylesheet und Skript direkt vor </body> ein', () => {
    expect(mitFeedback('<html><body><p>x</p></body></html>')).toBe(`<html><body><p>x</p>${WIDGET_TAGS}\n</body></html>`);
  });
  it('baut nicht doppelt ein', () => {
    const einmal = mitFeedback('<body></body>');
    expect(mitFeedback(einmal)).toBe(einmal);
  });
  it('lässt Dateien ohne </body> unverändert', () => {
    expect(mitFeedback('<p>Teil</p>')).toBe('<p>Teil</p>');
  });
});
