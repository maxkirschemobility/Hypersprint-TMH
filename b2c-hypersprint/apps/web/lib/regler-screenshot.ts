/**
 * html2canvas(-pro) kennt keine Schieberegler: Es malt jedes `input` außer Checkbox/Radio als Textfeld
 * und schreibt dessen Wert hinein (z. B. „4000“ statt des Reglers). Im Browser selbst sehen die Regler
 * richtig aus. Für den Feedback-Screenshot ersetzen wir sie deshalb in der Kopie des Dokuments
 * durch ein gezeichnetes Abbild aus Spur und Griff.
 */

/** Füllstand eines Reglers in Prozent (0–100), robust gegen leere oder verdrehte Grenzen. */
export function reglerAnteil(wert: number, min: number, max: number): number {
  if (!Number.isFinite(wert) || !Number.isFinite(min) || !Number.isFinite(max) || max <= min) return 50;
  return Math.min(100, Math.max(0, ((wert - min) / (max - min)) * 100));
}

const FARBE = '#0066FF';
const SPUR = '#DCDCE6';
const GRIFF = 24;

/** Inline-Stile für Spur und Griff eines Reglers (Optik wie `offering.css`). */
export function reglerAbbildStile(anteil: number, breite: number, hoehe: number, farbe = FARBE) {
  const h = Math.max(hoehe, GRIFF);
  return {
    huelle: `display:block;position:relative;width:${breite}px;height:${h}px;`,
    spur: `position:absolute;left:0;right:0;top:${(h - 6) / 2}px;height:6px;border-radius:99px;background:linear-gradient(90deg,${farbe} ${anteil}%,${SPUR} ${anteil}%);`,
    griff: `position:absolute;top:${(h - GRIFF) / 2}px;left:${(anteil / 100) * Math.max(0, breite - GRIFF)}px;width:${GRIFF}px;height:${GRIFF}px;box-sizing:border-box;border-radius:50%;background:#fff;border:2px solid ${farbe};`,
  };
}

/** Ersetzt alle `input[type=range]` in `doc` (der Kopie von html2canvas, `onclone`) durch ihr Abbild. */
export function reglerFuerScreenshotErsetzen(doc: Document): void {
  doc.querySelectorAll<HTMLInputElement>('input[type=range]').forEach((el) => {
    const r = el.getBoundingClientRect();
    const blau = doc.defaultView?.getComputedStyle(el).getPropertyValue('--blue').trim() || FARBE;
    const s = reglerAbbildStile(reglerAnteil(Number(el.value), Number(el.min || 0), Number(el.max || 100)), r.width, r.height, blau);
    const huelle = doc.createElement('span');
    huelle.setAttribute('style', s.huelle + (el.style.margin ? `margin:${el.style.margin};` : ''));
    huelle.className = el.className;
    const spur = doc.createElement('span');
    spur.setAttribute('style', s.spur);
    const griff = doc.createElement('span');
    griff.setAttribute('style', s.griff);
    huelle.append(spur, griff);
    el.replaceWith(huelle);
  });
}

/**
 * Bereitet die Kopie für den Screenshot vor: Regler ersetzen und Animationen abschalten.
 * Sonst startet z. B. das Einblenden eines Konfigurator-Schritts in der Kopie neu und Chromium
 * nimmt ihn halb durchsichtig oder leer auf.
 */
export function kopieFuerScreenshot(doc: Document): void {
  reglerFuerScreenshotErsetzen(doc);
  const stil = doc.createElement('style');
  stil.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}';
  doc.head.append(stil);
}
