import type { Saison } from '../../content/zeitraffer';
import { dunkelheit, preisStufe, preisText, sonnenstand, status, type Stunde } from '../../lib/zeitraffer';
import { uhrzeit } from './format';
import './zeitraffer-preis.css';

/** Energieflüsse in Bildkoordinaten von baukasten.jpg (1672 × 941). */
const PFADE = {
  pv: 'M640 330 C 700 420 800 430 845 482',
  netz: 'M1470 300 C 1440 380 1300 412 1100 412 C 980 412 920 440 885 485',
  haus: 'M835 525 C 740 545 640 560 560 560',
  wallbox: 'M890 525 C 960 520 1010 520 1055 525',
  kabel: 'M1075 560 C 1095 610 1140 612 1170 595',
  speicher: 'M858 560 C 860 650 700 690 552 725',
} as const;

const FARBE = { pv: '#f5b700', netz: '#0066ff', haus: '#0066ff', laden: '#19c37d', bidi: '#8b5cf6', speicher: '#14b8a6' } as const;

const kw = (n: number) => `${n.toLocaleString('de-DE', { maximumFractionDigits: 1 })} kW`;

function Fluss({ d, leistung, farbe, rueckwaerts = false }: { d: string; leistung: number; farbe: string; rueckwaerts?: boolean }) {
  if (leistung < 0.05) return null;
  return (
    <path d={d} fill="none" stroke={farbe} strokeLinecap="round" strokeWidth={4 + Math.min(leistung, 11) * 0.9}
      className={`zr-fluss${rueckwaerts ? ' zr-fluss--zurueck' : ''}`} />
  );
}

function Wert({ x, y, text, farbe }: { x: number; y: number; text: string; farbe: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-52} y={-20} width={104} height={40} rx={20} fill="#fff" stroke={farbe} strokeWidth={3} />
      <text textAnchor="middle" y={8} fontSize={22} fontWeight={700} fill="#000022">{text}</text>
    </g>
  );
}

/** Heimspeicher im Keller: Fluss vom/zum eyond Energiemanager und Füllstand, im Lauf der Stunde linear. */
function Speicher({ s, kapazitaet, anteil, anzeige = true }: { s: Stunde; kapazitaet: number; anteil: number; anzeige?: boolean }) {
  const start = s.speicherKwh - s.speicherLadenKw + s.speicherEntladenKw;
  const stand = start + (s.speicherKwh - start) * anteil;
  const kw = s.speicherLadenKw > 0 ? s.speicherLadenKw : s.speicherEntladenKw;
  return (
    <>
      <Fluss d={PFADE.speicher} leistung={kw} farbe={FARBE.speicher} rueckwaerts={s.speicherEntladenKw > 0} />
      {anzeige ? <g transform="translate(478 790)">
        <rect x={-120} y={-36} width={240} height={72} rx={36} fill="#fff" opacity={0.95} />
        <text x={-96} y={-4} fontSize={20} fill="#5b5b5b">Speicher</text>
        <text x={96} y={-2} textAnchor="end" fontSize={24} fontWeight={700} fill="#000022">{Math.round((stand / kapazitaet) * 100)} %</text>
        <rect x={-96} y={10} width={192} height={10} rx={5} fill="#e1e1e6" />
        <rect x={-96} y={10} width={1.92 * Math.max(0, Math.min(100, (stand / kapazitaet) * 100))} height={10} rx={5} fill={FARBE.speicher} />
      </g> : null}
    </>
  );
}

export default function Buehne({ stunde, uhr: t, akku, saison, rueckkehr, speicherKwh = 0, nurBuehne = false }: {
  stunde: Stunde; uhr: number; akku: number; saison: Saison; rueckkehr: number;
  /** Kapazität des Heimspeichers; 0 = keiner (dann keine Anzeige). */
  speicherKwh?: number;
  /** Nur Bild, Tageslicht und Stromflüsse: ohne Uhrzeit, Strompreis, kW-Werte, Akku-/Speicheranzeige und Garagen-Text. */
  nurBuehne?: boolean;
}) {
  const angaben = !nurBuehne;
  const dunkel = dunkelheit(t, saison);
  const daemmerung = dunkel * (1 - dunkel) * 4;
  const sonne = sonnenstand(t, saison);
  const s = stunde;
  const autoFarbe = s.entladenKw > 0 ? FARBE.bidi : FARBE.laden;
  const autoKw = s.entladenKw > 0 ? s.entladenKw : s.ladenKw;

  return (
    <div className="zr-buehne">
      <img src="/img/baukasten.jpg" alt="Querschnitt eines Hauses mit PV-Anlage, eyond Energiemanager, Heimspeicher, Wallbox, Elektroauto und Stromnetz" />
      <svg viewBox="0 0 1672 941" aria-hidden="true">
        <defs>
          <linearGradient id="zr-garage" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9c8ca" /><stop offset="0.8" stopColor="#c3c2c4" /><stop offset="1" stopColor="#b6b5b9" />
          </linearGradient>
          <radialGradient id="zr-lampe"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
          <radialGradient id="zr-sonne"><stop offset="0.45" stopColor="#ffc83d" /><stop offset="1" stopColor="#ffc83d" stopOpacity="0" /></radialGradient>
        </defs>

        <rect width="1672" height="941" fill="#0b1a4a" opacity={dunkel * 0.6} style={{ mixBlendMode: 'multiply' }} />
        <rect width="1672" height="941" fill="#ff8a3d" opacity={daemmerung * 0.22} style={{ mixBlendMode: 'multiply' }} />
        <ellipse cx="505" cy="545" rx="230" ry="110" fill="url(#zr-lampe)" opacity={dunkel * 0.7} style={{ mixBlendMode: 'screen' }} />

        {sonne != null ? (
          <circle cx={120 + sonne * 1430} cy={230 - Math.sin(sonne * Math.PI) * 170} r={70} fill="url(#zr-sonne)" />
        ) : (
          <g opacity={dunkel}>
            <circle cx="1150" cy="95" r="30" fill="#f4f1de" />
            <circle cx="1165" cy="85" r="27" fill="#3a4466" />
          </g>
        )}

        <g className="zr-weg" opacity={s.zuhause ? 0 : 1}>
          <rect x="1088" y="515" width="335" height="148" fill="url(#zr-garage)" />
          {angaben ? <text x="1255" y="600" textAnchor="middle" fontSize="26" fill="#5b5b5b">Unterwegs · zurück um {uhrzeit(rueckkehr)}</text> : null}
        </g>

        <Fluss d={PFADE.pv} leistung={s.pvKw} farbe={FARBE.pv} />
        <Fluss d={PFADE.netz} leistung={Math.abs(s.netzKw)} farbe={FARBE.netz} rueckwaerts={s.netzKw < 0} />
        <Fluss d={PFADE.haus} leistung={s.hausKw} farbe={FARBE.haus} />
        <Fluss d={PFADE.wallbox} leistung={autoKw} farbe={autoFarbe} rueckwaerts={s.entladenKw > 0} />
        <Fluss d={PFADE.kabel} leistung={autoKw} farbe={autoFarbe} rueckwaerts={s.entladenKw > 0} />
        {speicherKwh > 0 ? <Speicher s={s} kapazitaet={speicherKwh} anteil={t - Math.floor(t)} anzeige={angaben} /> : null}

        {angaben && s.pvKw >= 0.05 ? <Wert x={735} y={405} text={kw(s.pvKw)} farbe={FARBE.pv} /> : null}
        {angaben && Math.abs(s.netzKw) >= 0.05 ? <Wert x={1250} y={380} text={kw(Math.abs(s.netzKw))} farbe={FARBE.netz} /> : null}
        {angaben && autoKw >= 0.05 ? <Wert x={968} y={485} text={kw(autoKw)} farbe={autoFarbe} /> : null}

        {angaben && s.zuhause ? (
          <g transform="translate(1260 470)">
            <rect x={-105} y={-36} width={210} height={72} rx={36} fill="#fff" opacity={0.95} />
            <text x={-80} y={-4} fontSize={20} fill="#5b5b5b">Akku</text>
            <text x={80} y={-2} textAnchor="end" fontSize={26} fontWeight={700} fill="#000022">{Math.round(akku)} %</text>
            <rect x={-80} y={10} width={160} height={10} rx={5} fill="#e1e1e6" />
            <rect x={-80} y={10} width={1.6 * Math.max(0, Math.min(100, akku))} height={10} rx={5} fill={s.entladenKw > 0 ? FARBE.bidi : FARBE.laden} />
          </g>
        ) : null}
      </svg>

      {angaben ? (
        <>
          <div className="zr-uhr" aria-live="off">
            <span className="zr-uhr__zeit">{uhrzeit(t)}</span>
            <span className="zr-uhr__status">{status(s)}</span>
          </div>
          <div className={`zr-preis zr-preis--${preisStufe(s.preisCt)}`}>
            <span>Strompreis jetzt</span>
            <b>{preisText(s.preisCt)}</b>
          </div>
        </>
      ) : null}
    </div>
  );
}
