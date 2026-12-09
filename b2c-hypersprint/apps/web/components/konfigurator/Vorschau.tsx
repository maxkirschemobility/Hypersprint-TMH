import type { ReactNode } from 'react';
import { SCHRITTE, STATUS_LABEL, dezimal, ganz, markenName, prozent, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { BILD, Icon, Tag } from './bausteine';
import { useTexte } from './variante';

/** Ab diesem Schritt (Energiemanager) zeigt die Seitenleiste die grobe Autarkie. */
const METRIK_AB_SCHRITT = SCHRITTE.indexOf('hems');
/** Das E-Auto ist im Home-Check vorausgewählt: erst zeigen, wenn der Schritt erreicht ist. */
const AUTO_SCHRITT = SCHRITTE.indexOf('auto');

interface Eintrag { bild: string | ReactNode; label: string; wert: string }

function eintraege(z: KonfigZustand, e: Ergebnis): Eintrag[] {
  const liste: Eintrag[] = [];
  if (/^\d{5}$/.test(z.plz) || z.stellplatz) liste.push({ bild: BILD.haus, label: 'Zuhause', wert: `${z.plz ? `${z.plz} · ` : ''}${ganz(z.haushaltKwh)} kWh` });
  if (z.pv) liste.push({ bild: BILD.pv, label: 'PV-Anlage', wert: z.pv === 'nein' ? 'keine' : `${dezimal(z.kwp)} kWp${z.pv === 'plan' ? ' geplant' : ''}` });
  if (z.speicher) liste.push({ bild: BILD.speicher, label: 'Heimspeicher', wert: z.speicher === 'ja' ? `${dezimal(z.speicherKwh)} kWh` : 'keiner' });
  if (z.wp) liste.push({ bild: Icon.heat, label: 'Wärmepumpe', wert: z.wp === 'ja' ? `${ganz(z.wpKwh)} kWh` : 'keine' });
  if (z.auto && z.weitester >= AUTO_SCHRITT) liste.push({ bild: BILD.auto, label: 'E-Auto', wert: e.auto ? markenName(z) || 'Marke offen' : 'keins' });
  if (z.hems) liste.push({ bild: BILD.em, label: 'Energiemanager', wert: z.hems === 'ja' ? z.hemsHersteller.trim() || 'vorhanden' : 'keiner' });
  return liste;
}

/** Seitenleiste „Dein Zuhause“: wächst mit den Antworten. */
export default function Vorschau({ z, e }: { z: KonfigZustand; e: Ergebnis }) {
  const liste = eintraege(z, e);
  const t = useTexte().vorschau;
  return (
    <aside className="prev ux-preview" aria-label={t.titel}>
      <span className="ux-preview-tag">eyond Home</span>
      <img className="ux-preview-house" src={BILD.haus} alt="" />
      <h2>{t.titel}</h2>
      <p>{t.text}</p>
      {liste.length ? (
        <div className="ux-preview-assets">
          {liste.map((a) => <div key={a.label} className="as">{typeof a.bild === 'string' ? <img src={a.bild} alt="" /> : <span className="as-ic">{a.bild}</span>}<span>{a.label}</span><span>{a.wert}</span></div>)}
        </div>
      ) : <p className="ux-preview-empty">{t.leer}</p>}
      {e.fahrzeugStatus && e.auto ? <div className="prev-status"><Tag art={e.fahrzeugStatus}>{STATUS_LABEL[e.fahrzeugStatus]}</Tag></div> : null}
      {!e.passtNicht && z.schritt >= METRIK_AB_SCHRITT ? (
        <div className="ux-preview-metric"><span>Grobe Modellrechnung</span><b>{prozent(e.nachher.autarkie)}</b><small>Autarkiegrad mit eyond Home</small></div>
      ) : null}
      <p className="ux-preview-footer">{t.fuss}</p>
    </aside>
  );
}
