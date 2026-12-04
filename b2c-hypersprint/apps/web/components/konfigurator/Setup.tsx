'use client';

import { useState } from 'react';
import { dezimal, fahrzeugName, ganz, monatLabel, smartMeterNoetig, type Ergebnis, type KonfigZustand } from '../../lib/konfigurator';
import { BILD, Icon } from './bausteine';
import SchrittInhalt, { type Inhalt, type Setze } from './Schritte';
import { useTexte, useVariante } from './variante';

/** Ohne Bild zeigt die Zeile ein Icon (Wärmepumpe, Smart Meter). */
export const SETUP_ZEILEN: { inhalt: Inhalt; bild: string | null; label: string }[] = [
  { inhalt: 'house', bild: BILD.haus, label: 'Zuhause' },
  { inhalt: 'pv', bild: BILD.pv, label: 'PV-Anlage' },
  { inhalt: 'speicher', bild: BILD.speicher, label: 'Heimspeicher' },
  { inhalt: 'wp', bild: null, label: 'Wärmepumpe' },
  { inhalt: 'auto', bild: BILD.auto, label: 'E-Auto' },
  { inhalt: 'hems', bild: BILD.em, label: 'Energiemanager' },
  { inhalt: 'tarif', bild: BILD.tarif, label: 'Stromtarif' },
  // Nur mit Tarifwechsel, siehe `sichtbareZeilen`.
  { inhalt: 'sm', bild: null, label: 'Smart Meter' },
];

const mitGeraet = (text: string, name: string) => (name ? `${text} · ${name}` : text);

export function zusammenfassung(inhalt: Inhalt, z: KonfigZustand, e: Ergebnis): string {
  switch (inhalt) {
    case 'house':
      return `${z.plz ? `${z.plz} · ` : ''}${z.stellplatz === 'ja' ? 'eigener Stellplatz' : z.stellplatz === 'nein' ? 'kein Stellplatz' : 'Stellplatz offen'} · ${ganz(z.haushaltKwh)} kWh`;
    case 'pv':
      return z.pv === 'nein' ? 'Keine PV-Anlage' : mitGeraet(`${dezimal(z.kwp)} kWp${z.pv === 'plan' ? ', geplant' : ''}`, z.geraete.pv.name);
    case 'speicher':
      return z.speicher === 'ja' ? mitGeraet(`${dezimal(z.speicherKwh)} kWh`, z.geraete.speicher.name) : 'Kein Heimspeicher';
    case 'auto':
      return e.auto ? `${fahrzeugName(z) || 'Marke offen'} · ${ganz(z.kmJahr)} km · ${Math.round(z.anteilZuhause)} % zu Hause` : 'Kein E-Auto';
    case 'wp':
      return z.wp === 'ja' ? mitGeraet(`${ganz(z.wpKwh)} kWh pro Jahr`, z.geraete.wp.name) : 'Keine Wärmepumpe';
    case 'hems':
      return z.hems === 'ja' ? mitGeraet('Vorhanden', z.hemsHersteller.trim()) : 'Kein Energiemanager vorhanden';
    case 'tarif':
      return `${z.wechsel === 'ja' ? `Wechsel bis ${monatLabel(e.tarifGrenze)}` : z.wechsel === 'nein' ? 'Bisherigen Tarif behalten' : 'Wechsel offen'} · heute ${z.tarifArt === 'dynamisch' ? 'dynamisch, Ø ' : ''}${dezimal(e.ct)} ct/kWh`;
    case 'sm':
      if (!smartMeterNoetig(z)) return 'Nicht nötig ohne Tarifwechsel';
      return z.smartMeter === 'metrify' ? 'Einbau über Metrify' : z.smartMeter === 'ja' ? 'Vorhanden' : z.smartMeter === 'selbst' ? 'Einbau in Eigenregie' : 'Noch offen';
  }
}

/** Kunde: Die Smart-Meter-Zeile gibt es nur mit Tarifwechsel (ohne Tarif braucht es keinen Smart Meter). */
export function sichtbareZeilen(z: KonfigZustand) {
  return SETUP_ZEILEN.filter((x) => x.inhalt !== 'sm' || smartMeterNoetig(z));
}

/** „Dein Setup“: Angaben direkt im Ergebnis ändern. Die Prüfliste gibt es nur in der Installateur-Variante (Empfehlung). */
export default function Setup({ z, e, setze }: { z: KonfigZustand; e: Ergebnis; setze: Setze }) {
  const [offen, setOffen] = useState<Inhalt | null>(null);
  const t = useTexte().setup;
  // Installateur: keine Tarifdaten des Kunden.
  const installateur = useVariante() === 'installateur';
  const zeilen = installateur ? SETUP_ZEILEN.filter((x) => x.inhalt !== 'tarif' && x.inhalt !== 'sm') : sichtbareZeilen(z);
  return (
    <section className="r-sec" id="kf-setup">
      <div className="r-sec-h"><h2>{t.titel}</h2><p>{t.text}</p></div>
      <div className="setup-list">
        {zeilen.map((x) => {
          const auf = offen === x.inhalt;
          const id = `kf-edit-${x.inhalt}`;
          return (
            <div key={x.inhalt} className={`srow${auf ? ' open' : ''}`}>
              <button type="button" className="srow-h" aria-expanded={auf} aria-controls={id} onClick={() => setOffen(auf ? null : x.inhalt)}>
                <span className="srow-ic">{x.bild ? <img src={x.bild} alt="" /> : x.inhalt === 'wp' ? Icon.heat : Icon.meter}</span>
                <span className="srow-t"><small>{x.label}</small><b>{zusammenfassung(x.inhalt, z, e)}</b></span>
                <span className="srow-a">{auf ? 'Fertig' : <>{Icon.edit}Ändern</>}</span>
              </button>
              {auf ? <div className="srow-b" id={id}><SchrittInhalt inhalt={x.inhalt} z={z} e={e} setze={setze} kompakt /></div> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
