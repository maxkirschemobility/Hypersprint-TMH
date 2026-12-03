import type { ReactNode } from 'react';
import { NUTZEN } from '../../lib/tarifrechner';
import { anteileBis, autarkie, ersparnisBis, stundeBei, uhrBei, type Einstellungen, type Tag } from '../../lib/zeitraffer';
import StatusPill from '../StatusPill';
import { NEUER_TAB, NeuerTabHinweis } from '../ui/NeuerTabHinweis';
import { eur2, uhrzeit } from './format';

function planText(tag: Tag, e: Einstellungen, t: number): string {
  const s = stundeBei(tag, t);
  const plan = `plant für deine Abfahrt um ${uhrzeit(e.abfahrt)}`;
  if (!s.zuhause) return plan;
  if (s.entladenKw > 0) return 'lässt das Auto das Haus versorgen';
  if (s.ladenKw > 0) return s.quelle === 'pv' ? 'lädt mit Sonnenstrom' : 'lädt gerade günstig';
  return plan;
}

/** Seitenspalte: Euro-Zähler, Autarkie, Abfahrbereitschaft, Einstellungen (`regler`) und Hinweise. */
export default function Seitenkarten({ tag, e, t, regler }: { tag: Tag; e: Einstellungen; t: number; regler: ReactNode }) {
  const selbstversorgt = autarkie(tag);
  const mitSpeicher = (e.anlage?.speicherKwh ?? 0) > 0;
  const anteile = anteileBis(tag, t);
  return (
    <aside className="zr-seite" aria-label="Ergebnis und Einstellungen">
      <StatusPill name="eyond Energiemanager" text={planText(tag, e, t)} />
      <div className="zr-karte zr-karte--zaehler" aria-live="off">
        <span>{t >= 24 ? 'Am ganzen Tag gespart' : `Gespart bis ${uhrzeit(uhrBei(t))}`}</span>
        <b className="zr-zaehler">{eur2.format(ersparnisBis(tag, t))}</b>
        <small>gegenüber normaler Wallbox mit festem Tarif</small>
        <ul className="zr-anteile">
          <li><span>Flex-Tarif und smartes Laden</span><b>{eur2.format(anteile.flex)}</b></li>
          <li><span>Bidi: Auto versorgt das Haus</span><b>{eur2.format(anteile.bidi)}</b></li>
        </ul>
      </div>
      <div className="k-autarkie">
        <span>Selbst versorgt heute: <b>{selbstversorgt} %</b></span>
        <small>So viel von deinem Hausverbrauch kommt nicht aus dem Netz, sondern von der Sonne{mitSpeicher ? ', aus dem Speicher' : ''} oder aus deinem Auto.</small>
        {e.saison === 'sommer' && selbstversorgt >= 80 ? <small>Im Sommer kommt dein Haus fast ohne Netzstrom aus.</small> : null}
      </div>
      <div className={`zr-karte zr-bereit${tag.zielErreicht ? '' : ' zr-bereit--nein'}`}>
        <b>{tag.zielErreicht ? '✓' : '!'} Um {uhrzeit(e.abfahrt)} abfahrbereit: {Math.round(tag.akkuBeiAbfahrt)} %</b>
        <span>Der eyond Energiemanager plant rückwärts von deiner Abfahrt.</span>
      </div>
      {regler}
      <p className="k-hinweis">Du behältst die Kontrolle: Unter deinem Mindest-Akku ({e.minAkku} %) holt sich das Haus nie Strom aus dem Auto.</p>
      <p className="notice">
        Beispieltag mit Mock-Kurven für Strompreis, PV und Verbrauch. Der Flex-Preis schwankt über den Tag und liegt im Tagesmittel beim
        Arbeitspreis des eyond Stromtarifs. Gerechnet ohne Ladeverluste{mitSpeicher ? '' : ' und Heimspeicher'}. Kein Jahreswert:
        Für ein ganzes Jahr nennen Studien {NUTZEN.konservativ} bis {NUTZEN.optimistisch} € Nutzen durch V2H/V2G (<a href="/tarifrechner/" {...NEUER_TAB}>Tarifrechner<NeuerTabHinweis /></a>).
      </p>
    </aside>
  );
}
