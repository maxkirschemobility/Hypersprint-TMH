'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from 'react';
import { TOUR, TOUR_SCHRITTE } from '../../content/partner/tour';
import { hatLeiste } from '../../lib/partner';
import { istSchmal, kartenLage, naechsterSchritt, schrittAnzeige, schrittText, vereinige, vorherigerSchritt, zielNamen, zielSelektor, type Rechteck, type TourSchritt } from '../../lib/tour';
import './tour.css';

/** Karte eines Tour-Schritts (ohne Lage und Hervorhebung, die setzt `Tour`). */
export function TourKarte({ schritt, index, anzahl, schmal, ortZeigen = schmal, weiter, zurueck, ueberspringen, karteRef, stil, titelId = 'pa-tour-titel' }: {
  schritt: TourSchritt; index: number; anzahl: number; schmal: boolean;
  /** Ohne Seitenleiste nennt die Karte den Bereich im Menü (dort ist nur der Menü-Knopf hervorgehoben). */
  ortZeigen?: boolean;
  weiter: () => void; zurueck: () => void; ueberspringen: () => void;
  karteRef?: Ref<HTMLDivElement>; stil?: CSSProperties; titelId?: string;
}) {
  const letzter = naechsterSchritt(index, anzahl) === null;
  const namen = zielNamen(schritt.ziele);
  return (
    <div ref={karteRef} className={`pa-tour__karte${schmal ? ' pa-tour__karte--schmal' : ''}`} style={stil}
      role="dialog" aria-modal="true" aria-labelledby={titelId} aria-describedby={`${titelId}-text`}>
      <div className="pa-tour__kopf">
        <span className="pa-tour__stand">{schrittAnzeige(index, anzahl)}</span>
        <button type="button" className="pa-link pa-tour__weg" onClick={ueberspringen}>{TOUR.ueberspringen}</button>
      </div>
      <h2 id={titelId} className="pa-tour__titel">{schritt.titel}</h2>
      {ortZeigen && namen.length ? <p className="pa-tour__ort">{TOUR.ort} {namen.map((n) => `„${n}“`).join(' und ')}</p> : null}
      <p id={`${titelId}-text`} className="pa-tour__text">{schrittText(schritt, ortZeigen)}</p>
      <div className="pa-tour__aktionen">
        {index > 0 ? <button type="button" className="btn pa-btn pa-btn--hell" onClick={zurueck}>{TOUR.zurueck}</button> : null}
        <button type="button" className="btn pa-btn" data-tour-weiter onClick={weiter}>{letzter ? TOUR.fertig : TOUR.weiter}</button>
      </div>
    </div>
  );
}

/** Sichtbare Elemente eines Schritts: je nach Breite die Seitenleiste oder der Menü-Knopf (das andere ist ausgeblendet). */
function zielElemente(schritt: TourSchritt): Element[] {
  const alle = schritt.ziele.flatMap((z) => Array.from(document.querySelectorAll(zielSelektor(z))));
  return [...new Set(alle)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
}

/** Rechteck der hervorgehobenen Elemente im Viewport, `null` ohne Ziel oder wenn nichts gefunden wird. */
function zielRechteck(schritt: TourSchritt): Rechteck | null {
  return vereinige(zielElemente(schritt).map((e) => {
    const r = e.getBoundingClientRect();
    return { top: r.top, left: r.left, width: r.width, height: r.height };
  }));
}

const LUFT = 6;

/**
 * Geführte Tour nach der Anmeldung: Hervorhebung des Navigationspunkts (Seitenleiste, ohne Leiste der Menü-Knopf), Karte daneben, Weiter/Zurück/Überspringen.
 * Escape = Überspringen, Tab bleibt in der Karte. Unter 720 px eine Karte unten ohne Hervorhebung.
 * Die Feedback-Knöpfe unten rechts liegen darüber und bleiben bedienbar.
 */
export default function Tour({ beenden }: { beenden: () => void }) {
  const [index, setIndex] = useState(0);
  const [schmal, setSchmal] = useState(false);
  const [ohneLeiste, setOhneLeiste] = useState(false);
  const [ziel, setZiel] = useState<Rechteck | null>(null);
  const [lage, setLage] = useState<{ top: number; left: number } | null>(null);
  const [takt, setTakt] = useState(0);
  const karte = useRef<HTMLDivElement>(null);
  const titelId = useId();
  const schritt = TOUR_SCHRITTE[index];
  const anzahl = TOUR_SCHRITTE.length;

  const weiter = useCallback(() => {
    const n = naechsterSchritt(index, anzahl);
    if (n === null) beenden(); else setIndex(n);
  }, [index, anzahl, beenden]);

  // Neu messen bei Größenänderung und Scrollen.
  useEffect(() => {
    const neu = () => setTakt((t) => t + 1);
    window.addEventListener('resize', neu);
    window.addEventListener('scroll', neu, true);
    return () => { window.removeEventListener('resize', neu); window.removeEventListener('scroll', neu, true); };
  }, []);

  // Schritt wechselt: Ziel in Sicht holen (die Navigation kann seitlich scrollen).
  useEffect(() => {
    zielElemente(schritt)[0]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }, [schritt]);

  useLayoutEffect(() => {
    const eng = istSchmal(window.innerWidth);
    setSchmal(eng);
    setOhneLeiste(!hatLeiste(window.innerWidth));
    const r = eng ? null : zielRechteck(schritt);
    setZiel(r);
    const k = karte.current?.getBoundingClientRect();
    if (!eng && k) {
      const umrandet = r ? { top: r.top - LUFT, left: r.left - LUFT, width: r.width + 2 * LUFT, height: r.height + 2 * LUFT } : null;
      setLage(kartenLage(umrandet, { breite: window.innerWidth, hoehe: window.innerHeight }, { breite: k.width, hoehe: k.height }));
    }
  }, [schritt, takt, schmal]);

  // Fokus in die Karte: beim Start und bei jedem Schritt auf „Weiter“. Danach zurück zum vorherigen Element.
  useEffect(() => {
    const vorher = document.activeElement as HTMLElement | null;
    return () => { if (vorher?.isConnected) vorher.focus?.(); };
  }, []);
  useEffect(() => { karte.current?.querySelector<HTMLElement>('[data-tour-weiter]')?.focus(); }, [index]);

  useEffect(() => {
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); beenden(); return; }
      if (e.key !== 'Tab' || !karte.current) return;
      const knoepfe = Array.from(karte.current.querySelectorAll<HTMLElement>('button'));
      if (!knoepfe.length) return;
      const erster = knoepfe[0], letzter = knoepfe[knoepfe.length - 1];
      const drin = karte.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === erster || !drin)) { e.preventDefault(); letzter.focus(); }
      else if (!e.shiftKey && (document.activeElement === letzter || !drin)) { e.preventDefault(); erster.focus(); }
    };
    document.addEventListener('keydown', taste);
    return () => document.removeEventListener('keydown', taste);
  }, [beenden]);

  const stil: CSSProperties | undefined = schmal ? undefined : lage ? { top: lage.top, left: lage.left } : { opacity: 0 };

  return (
    <div className="pa-tour" aria-label={TOUR.beschriftung}>
      {ziel ? (
        <div className="pa-tour__licht" aria-hidden="true"
          style={{ top: ziel.top - LUFT, left: ziel.left - LUFT, width: ziel.width + 2 * LUFT, height: ziel.height + 2 * LUFT }} />
      ) : <div className="pa-tour__dunkel" aria-hidden="true" />}
      <TourKarte schritt={schritt} index={index} anzahl={anzahl} schmal={schmal} ortZeigen={ohneLeiste} titelId={titelId}
        weiter={weiter} zurueck={() => setIndex(vorherigerSchritt(index))} ueberspringen={beenden} karteRef={karte} stil={stil} />
    </div>
  );
}
