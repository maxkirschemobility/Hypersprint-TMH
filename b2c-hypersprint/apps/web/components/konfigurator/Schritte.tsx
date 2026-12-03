'use client';

import {
  dezimal, ganz, haushaltSchaetzung, hatAuto, monatLabel, plzOk, type Ergebnis, type KonfigZustand, type SmartMeter,
} from '../../lib/konfigurator';
import { KONDITIONEN } from '../../lib/konditionen';
import { Auswahl, BILD, Block, FeldFehler, Hinweis, Icon, Regler, Seg, StatusZeile } from './bausteine';
import FahrzeugWahl from './FahrzeugWahl';
import GeraetCheck from './GeraetCheck';
import { lupe } from './HerstellerCombobox';
import { useTexte } from './variante';

export type Setze = (teil: Partial<KonfigZustand>) => void;
/** Inhalte, die im Fragebogen und im Setup-Editor des Ergebnisses vorkommen. */
export type Inhalt = 'house' | 'pv' | 'speicher' | 'wp' | 'auto' | 'hems' | 'tarif' | 'sm';

interface Props {
  inhalt: Inhalt; z: KonfigZustand; e: Ergebnis; setze: Setze; kompakt?: boolean;
  /** Nach „Weiter“ ohne Pflicht-Hersteller: Meldung am leeren Feld zeigen. */
  herstellerFehler?: boolean;
}

export default function SchrittInhalt(p: Props) {
  switch (p.inhalt) {
    case 'house': return <Zuhause {...p} />;
    case 'pv': return <Pv {...p} />;
    case 'speicher': return <Speicher {...p} />;
    case 'wp': return <Waermepumpe {...p} />;
    case 'auto': return <Auto {...p} />;
    case 'hems': return <Energiemanager {...p} />;
    case 'tarif': return <Tarif {...p} />;
    case 'sm': return <SmartMeterWahl {...p} />;
  }
}

function Zuhause({ z, setze }: Props) {
  const t = useTexte().zuhause;
  const ok = plzOk(z.plz);
  return (
    <>
      <div className="fgrid">
        <Block titel="Postleitzahl" cls="qb-plz">
          <div className="plz">
            <span className="plz-ic">{Icon.pin}</span>
            <input id="q-plz" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={5} autoComplete="postal-code" placeholder="12345"
              aria-label="Postleitzahl" aria-describedby="plz-hint" value={z.plz}
              onChange={(ev) => setze({ plz: ev.target.value.replace(/\D/g, '').slice(0, 5) })} />
            <span className="plz-ok" aria-hidden="true" hidden={!ok}>{Icon.check}</span>
          </div>
          <p className={`plz-hint${ok ? ' ok' : ''}`} id="plz-hint">{ok ? 'Postleitzahl erkannt' : t.plzHinweis}</p>
        </Block>
        <Block titel="Eigener Stellplatz?">
          <Seg cls="seg-tall" label="Eigener Stellplatz" aktiv={z.stellplatz} onWahl={(w) => setze({ stellplatz: w })}
            optionen={[{ wert: 'ja', text: 'Ja', sub: 'Garage, Carport oder Einfahrt' }, { wert: 'nein', text: 'Nein', sub: 'Kein fester Stellplatz' }]} />
        </Block>
      </div>
      <div className="box consumption">
        <div className="row"><label htmlFor="hh">{t.verbrauch}</label><span className="val">{ganz(z.haushaltKwh)} kWh</span></div>
        <Seg cls="seg-persons" label="Personen im Haushalt" aktiv={z.personen}
          onWahl={(n) => setze({ personen: n, haushaltKwh: haushaltSchaetzung(n) })}
          optionen={[1, 2, 3, 4, 5].map((n) => ({ wert: n, text: n === 5 ? '5+' : String(n), icon: Icon.person }))} />
        <input id="hh" type="range" min={1000} max={9000} step={100} value={z.haushaltKwh} aria-describedby="hh-hint"
          style={{ ['--p' as string]: `${(z.haushaltKwh - 1000) / 80}%` }}
          onChange={(ev) => setze({ haushaltKwh: parseFloat(ev.target.value), personen: null })} />
        <small id="hh-hint">{t.verbrauchHinweis}</small>
      </div>
      {z.stellplatz === 'nein' ? <Hinweis>{t.ohneStellplatz}</Hinweis> : null}
    </>
  );
}

function Pv({ z, setze, kompakt, herstellerFehler }: Props) {
  const t = useTexte().pv;
  return (
    <>
      <Auswahl kompakt={kompakt} aktiv={z.pv} onWahl={(w) => setze({ pv: w })} optionen={[
        { wert: 'ja', titel: t.optionen.ja[0], text: t.optionen.ja[1], bild: BILD.pv },
        { wert: 'plan', titel: t.optionen.plan[0], text: t.optionen.plan[1], bild: BILD.pv },
        { wert: 'nein', titel: t.optionen.nein[0], text: t.optionen.nein[1], bild: BILD.pv, gedimmt: true },
      ]} />
      {z.pv === 'ja' || z.pv === 'plan' ? (
        <>
          <Regler id="kwp" label={t.leistung} wert={z.kwp} anzeige={`${dezimal(z.kwp)} kWp`} min={3} max={25} schritt={0.5}
            onWert={(n) => setze({ kwp: n })} hinweis="Schätzen reicht. Einfamilienhäuser liegen meist zwischen 7 und 12 kWp." />
          <GeraetCheck feld="pv" geraet={z.geraete.pv} onGeraet={(g) => setze({ geraete: { ...z.geraete, pv: g } })}
            pflicht={z.pv === 'ja'} fehler={herstellerFehler} />
        </>
      ) : null}
      {z.pv === 'nein' ? <Hinweis>{t.ohne}</Hinweis> : null}
    </>
  );
}

function Speicher({ z, setze, kompakt, herstellerFehler }: Props) {
  const t = useTexte().speicher;
  return (
    <>
      <Auswahl kompakt={kompakt} aktiv={z.speicher} onWahl={(w) => setze({ speicher: w })} optionen={[
        { wert: 'ja', titel: t.optionen.ja[0], text: t.optionen.ja[1], bild: BILD.speicher },
        { wert: 'nein', titel: t.optionen.nein[0], text: t.optionen.nein[1], bild: BILD.speicher, gedimmt: true },
      ]} />
      {z.speicher === 'ja' ? (
        <>
          <Regler id="kwh" label={t.kapazitaet} wert={z.speicherKwh} anzeige={`${dezimal(z.speicherKwh)} kWh`} min={3} max={20} schritt={0.5}
            onWert={(n) => setze({ speicherKwh: n })} />
          <GeraetCheck feld="speicher" geraet={z.geraete.speicher} onGeraet={(g) => setze({ geraete: { ...z.geraete, speicher: g } })}
            fehler={herstellerFehler} />
        </>
      ) : null}
    </>
  );
}

function Fahrzeug({ z, setze }: Props) {
  return <FahrzeugWahl wahl={{ marke: z.marke, modell: z.modell, markeAndere: z.markeAndere }} onWahl={setze} />;
}

function Auto(p: Props) {
  const { z, e, setze, kompakt } = p;
  const t = useTexte().auto;
  return (
    <>
      <Auswahl kompakt={kompakt} aktiv={z.auto} onWahl={(w) => setze({ auto: w })} optionen={[
        { wert: 'ja', titel: t.optionen.ja[0], text: t.optionen.ja[1], bild: BILD.auto },
        { wert: 'bald', titel: t.optionen.bald[0], text: t.optionen.bald[1], bild: BILD.auto },
        { wert: 'nein', titel: t.optionen.nein[0], text: t.optionen.nein[1], bild: BILD.auto, gedimmt: true },
      ]} />
      {hatAuto(z) ? (
        <>
          <Fahrzeug {...p} />
          <Block titel="Fahrprofil">
            <div className="box drive">
              <Regler ohneBox id="km" label="Fahrleistung pro Jahr" wert={z.kmJahr} anzeige={`${ganz(z.kmJahr)} km`} min={5000} max={40000} schritt={1000} onWert={(n) => setze({ kmJahr: n })} />
              <div className="rule" />
              <Regler ohneBox id="homeShare" label="Davon zu Hause geladen" wert={z.anteilZuhause} anzeige={`${Math.round(z.anteilZuhause)} %`} min={0} max={100} schritt={5} onWert={(n) => setze({ anteilZuhause: n })} />
              <p className="drive-sum">{t.ladung[0]}<b>{ganz(e.nachher.ev)} kWh</b>{t.ladung[1]}</p>
            </div>
          </Block>
          <Block titel={t.wallboxFrage} hinweis="Für das Laden in beide Richtungen kommt die ChargeLine BiDi. Eine vorhandene Wallbox berücksichtigen wir im Vergleich.">
            <Seg label="Wallbox vorhanden" aktiv={z.wallbox} onWahl={(w) => setze({ wallbox: w })} optionen={[{ wert: 'ja', text: 'Ja' }, { wert: 'nein', text: 'Nein' }]} />
          </Block>
        </>
      ) : null}
      {z.auto === 'nein' ? <Hinweis>{t.ohne}</Hinweis> : null}
    </>
  );
}

function Waermepumpe({ z, setze, kompakt, herstellerFehler }: Props) {
  const t = useTexte().wp;
  return (
    <>
      <Auswahl kompakt={kompakt} aktiv={z.wp} onWahl={(w) => setze({ wp: w })} optionen={[
        { wert: 'ja', titel: t.optionen.ja[0], text: t.optionen.ja[1], icon: Icon.heat },
        { wert: 'nein', titel: t.optionen.nein[0], text: t.optionen.nein[1], icon: Icon.heat, gedimmt: true },
      ]} />
      {z.wp === 'ja' ? (
        <>
          <Regler id="wpKwh" label={t.verbrauch} wert={z.wpKwh} anzeige={`${ganz(z.wpKwh)} kWh`} min={500} max={10000} schritt={100}
            onWert={(n) => setze({ wpKwh: n })} hinweis="Zusätzlich zum Haushaltsstrom. Schätzen reicht." />
          <GeraetCheck feld="wp" geraet={z.geraete.wp} onGeraet={(g) => setze({ geraete: { ...z.geraete, wp: g } })}
            fehler={herstellerFehler} />
        </>
      ) : null}
    </>
  );
}

/** Vorhandener Energiemanager (HEMS) des Kunden; der Hersteller ist Pflicht und geht an den Installateur. */
function Energiemanager({ z, setze, kompakt, herstellerFehler }: Props) {
  const t = useTexte().hems;
  const fehlerId = herstellerFehler && !z.hemsHersteller.trim() ? 'kf-hems-hersteller-fehler' : undefined;
  return (
    <>
      <Auswahl kompakt={kompakt} aktiv={z.hems} onWahl={(w) => setze({ hems: w })} optionen={[
        { wert: 'ja', titel: t.optionen.ja[0], text: t.optionen.ja[1], bild: BILD.em },
        { wert: 'nein', titel: t.optionen.nein[0], text: t.optionen.nein[1], bild: BILD.em, gedimmt: true },
      ]} />
      {z.hems === 'ja' ? (
        <>
          <Block titel={t.titel} pflicht cls="qb-compat" hinweis={t.hinweis}>
            <div className="cx-field">
              {lupe}
              <input id="kf-hems-hersteller" className="cx-input" type="text" autoComplete="off" spellCheck={false} maxLength={60}
                aria-label={t.label} placeholder="Hersteller eingeben" value={z.hemsHersteller} aria-required
                aria-invalid={fehlerId ? true : undefined} aria-describedby={fehlerId}
                onChange={(ev) => setze({ hemsHersteller: ev.target.value })} />
            </div>
            {fehlerId ? <FeldFehler id={fehlerId}>{t.fehlt}</FeldFehler> : null}
          </Block>
          <Hinweis art="soft">{t.vorhanden}</Hinweis>
        </>
      ) : null}
    </>
  );
}

function wechselStatus(z: KonfigZustand, e: Ergebnis): { titel: string; text: string } {
  if (z.wechsel === 'ja') return { titel: 'Wir rechnen mit dem eyond Stromtarif.', text: `Vorsichtig gerechnet ab ${monatLabel(e.tarifGrenze)}. Bis dahin zahlst du keine Gebühr für den Energiemanager. Der Bonus startet mit der Belieferung.` };
  return { titel: 'Du behältst vorerst deinen Tarif.', text: 'Wallbox und Energiemanager funktionieren auch so. Den Bonus gibt es nur mit dem eyond Stromtarif, der Wechsel ist später jederzeit möglich.' };
}

function Tarif(p: Props) {
  const { z, e, setze, kompakt } = p;
  return (
    <>
      <Block>
        <Seg cls="seg-tall" label="Stromtarif in den nächsten sechs Monaten wechseln" aktiv={z.wechsel} onWahl={(w) => setze({ wechsel: w })}
          optionen={[{ wert: 'ja', text: 'Ja', sub: 'Mit eyond Stromtarif rechnen' }, { wert: 'nein', text: 'Nein', sub: 'Mit meinem bisherigen Tarif rechnen' }]} />
      </Block>
      {z.wechsel ? <StatusZeile ok={e.tarifAktiv} titel={wechselStatus(z, e).titel} text={wechselStatus(z, e).text} /> : null}
      {kompakt ? null : (
        <Block titel="Smart Meter" hinweis="Er misst deinen Verbrauch viertelstündlich. Das ist Voraussetzung für den Bonus.">
          <SmartMeterWahl {...p} />
        </Block>
      )}
      <Block titel="Dein heutiger Strompreis" optional
        hinweis={`Nur zur Vergleichbarkeit: So stellen wir deine heutigen Kosten den Kosten mit eyond Home gegenüber. Ohne Angabe rechnen wir mit ${dezimal(KONDITIONEN.vergleichCt)} ct/kWh und ${dezimal(KONDITIONEN.vergleichGrundpreis)} € pro Monat.`}>
        <div className="numrow">
          <label className="numf"><span className="numf-l">Arbeitspreis</span><span className="numf-in">
            <input id="q-ct" type="text" inputMode="decimal" placeholder={String(KONDITIONEN.vergleichCt)} value={z.ctEingabe} aria-label="Arbeitspreis in Cent pro Kilowattstunde"
              onChange={(ev) => setze({ ctEingabe: ev.target.value })} /><em>ct/kWh</em></span></label>
          <label className="numf"><span className="numf-l">Grundpreis</span><span className="numf-in">
            <input id="q-base" type="text" inputMode="decimal" placeholder={String(KONDITIONEN.vergleichGrundpreis)} value={z.grundpreisEingabe} aria-label="Grundpreis in Euro pro Monat"
              onChange={(ev) => setze({ grundpreisEingabe: ev.target.value })} /><em>€/Monat</em></span></label>
        </div>
      </Block>
    </>
  );
}

const SM_OPTIONEN: { wert: SmartMeter; text: string; sub: string }[] = [
  { wert: 'metrify', text: 'Über Metrify einbauen', sub: `Einbau kostenfrei, ${KONDITIONEN.meterJahr} € pro Jahr` },
  { wert: 'ja', text: 'Habe ich schon', sub: 'Keine Zusatzkosten' },
  { wert: 'nein', text: 'Ohne Smart Meter', sub: 'Dann ohne Bonus' },
];

function SmartMeterWahl({ z, setze }: Props) {
  return <Seg cls="seg-tall" label="Smart Meter" aktiv={z.smartMeter} onWahl={(w) => setze({ smartMeter: w })} optionen={SM_OPTIONEN} />;
}
