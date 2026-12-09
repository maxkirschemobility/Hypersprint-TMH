'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { KONDITIONEN as K } from '../../lib/konditionen';
import { zahl } from '../../lib/eyond-home';
import { BILD } from './bilder';
import HomeCheckLink from './HomeCheckLink';
import { IconSchliessen, PfeilRechts } from './Icons';

export type DetailArt = 'em' | 'cl' | 'tarif' | 'kompat' | 'kontrolle';

export const TARIF_DETAIL = 'Der eyond Stromtarif belohnt dich mit einem monatlichen Bonus, wenn dein Zuhause flexibel Strom nutzt. Der Bonus ist eine Gutschrift auf deiner Rechnung. Er startet mit der Belieferung und braucht ein Smart Meter.';
/** Hinweis im Tarif-Popup (Feedback 20261204T091807-2f1cd4): fester Arbeitspreis plus monatlicher Bonus. */
export const TARIF_PREIS = `Du zahlst einen festen Arbeitspreis von ${zahl(K.eyondCt)} ct pro Kilowattstunde (Arbeitsstand, Grundpreis ${zahl(K.grundpreis)} € im Monat). Dazu bekommst du jeden Monat einen Bonus.`;
/** Hinweis im ChargeLine-Popup (Feedback 20261204T091703-02ee1b). */
export const CL_DC = 'Die ChargeLine BiDi arbeitet mit DC-Technik: Sie lädt dein Auto mit Gleichstrom und holt den Strom auf demselben Weg zurück ins Haus. Der Wandler sitzt in der Wallbox, nicht im Auto.';
export const FAHRZEUGE = 'Heute: Mercedes-Benz GLC und C-Klasse, jeweils elektrisch. In Kürze folgen CLA, der neue EQS ab Baujahr 2026 und der VLE. Volkswagen, Škoda und Cupra sind bald verfügbar.';
export const CHECK_HINWEIS = 'Der Check gibt eine vorläufige Einschätzung auf Basis von Herstellerannahmen. Die konkrete Fahrzeug- und Gerätekombination bestätigt dein Installateur im ausführlichen Installationscheck.';
export const GERAETE = {
  pv: 'PV ist Voraussetzung. Hersteller und Modell des Wechselrichters werden im Installationscheck geprüft.',
  sp: 'Speicher sind optional. Lesen, Steuern und Bonusberechtigung werden getrennt geprüft.',
  wp: 'Eine Wärmepumpe kann eingebunden werden, sofern Modell und Schnittstelle passen.',
} as const;

const SPECS: [string, string][] = [
  ['Ladeleistung', '7 / 11 kW'], ['Ladekabel', 'CCS, 6 m'], ['Aufstellung', 'Innen und außen'], ['Verbindung', 'LAN, WLAN, 4G'],
  ['Fahrzeug', 'ISO 15118-20 / -2, DIN 70121'], ['Backend', 'OCPP 2.0.1 / 2.1'], ['Gehäuse', '575 × 352 × 135 mm'], ['Energiemanager', 'API, Modbus TCP/IP'],
];

function Feat({ items }: { items: [string, string][] }) {
  return <div className="feat">{items.map(([h, p]) => <div key={h}><h4>{h}</h4><p>{p}</p></div>)}</div>;
}

function Liste({ items }: { items: ReactNode[] }) {
  return <ul className="d-list">{items.map((t, i) => <li key={i}><span className="n">{i + 1}</span><span>{t}</span></li>)}</ul>;
}

function Berechnen({ onSchliessen }: { onSchliessen: () => void }) {
  return <HomeCheckLink onClick={onSchliessen} />;
}

function Inhalt({ art, oeffne, onSchliessen }: { art: DetailArt; oeffne: (a: DetailArt) => void; onSchliessen: () => void }) {
  switch (art) {
    case 'em':
      return (<>
        <img className="d-img contain" src={BILD.app} alt="eyond Home App mit Energiefluss und Tagesverlauf" />
        <div className="d-body">
          <span className="pill">Teil 1 von eyond Home</span>
          <h2 id="d-title">eyond Energiemanager</h2>
          <p className="lead">Ganzheitliches Energiemanagement für dein Zuhause. Herstellerunabhängig und einfach zu bedienen.</p>
          <Feat items={[
            ['Eigenverbrauch optimieren', 'Dein Sonnenstrom wird dort genutzt, wo er gerade gebraucht wird.'],
            ['Einfachheit', 'Einrichten, einschalten, fertig. Den Rest erledigt eyond Home.'],
            ['Offenheit', 'Passt zu über 700 unterstützten Geräten, ohne Bindung an einen Hersteller.'],
            ['Visualisierung', 'Stromflüsse, Speicher, Auto und Daten in der App.'],
            ['Immer abfahrbereit', 'Das Einzige, was du für die intelligente Steuerung tun musst, ist eine voraussichtliche Abfahrtszeit und Batterieladung angeben. Alles Weitere übernimmt eyond Assistant. Du kannst die Steuerung auch jederzeit selbst übernehmen.'],
          ]} />
          <p className="eh-abstand"><button className="link-more" type="button" onClick={() => oeffne('kontrolle')}>Wer entscheidet, wann geladen wird? <PfeilRechts /></button></p>
          <Berechnen onSchliessen={onSchliessen} />
        </div>
      </>);
    case 'cl':
      return (<>
        <img className="d-img" src={BILD.wallboxHauswand} alt="ChargeLine BiDi an der Hauswand mit Ladekabel" />
        <div className="d-body">
          <span className="pill">Teil 2 von eyond Home</span>
          <h2 id="d-title">ChargeLine BiDi</h2>
          <p className="lead">Die Wallbox für bidirektionales Laden. Dein Mercedes-Benz wird zum Stromspeicher für dein Zuhause.</p>
          <Feat items={[
            ['DC-Technologie', CL_DC],
            ['Strom zurück ins Haus', 'Dein Auto versorgt abends dein Haus mit gespeichertem Sonnenstrom.'],
            ['Mehr eigener Strom', 'Dein Auto speichert tagsüber Sonnenstrom und versorgt abends dein Zuhause. So kaufst du weniger Strom aus dem Netz. Wie viel, hängt von deinem Haushalt ab.'],
            ['Deine Mobilität zählt', 'Ladegrenzen und Einstellungen vor der Inbetriebnahme gemeinsam prüfen.'],
            ['Strom fürs Haus, nicht fürs Netz', 'Dein Auto gibt Strom nur an dein Zuhause ab. Zum Start keine Einspeisung ins öffentliche Netz und kein Notstrom.'],
          ]} />
          <ul className="d-specs eh-specs">{SPECS.map(([k, v]) => <li key={k}><strong>{k}</strong> {v}</li>)}</ul>
          <p className="d-note">{FAHRZEUGE}</p>
          <Berechnen onSchliessen={onSchliessen} />
        </div>
      </>);
    case 'tarif':
      return (<>
        <img className="d-img" src={BILD.tmh} alt="Frau vor Windrädern" />
        <div className="d-body">
          <span className="pill">Teil 3 von eyond Home</span>
          <h2 id="d-title">eyond Home Stromtarif</h2>
          <p className="lead">Fester Arbeitspreis, dazu jeden Monat ein Bonus.</p>
          <p>{TARIF_PREIS}</p>
          <p>{TARIF_DETAIL}</p>
          <Liste items={[
            `Arbeitsstand: ${zahl(K.bonusSpeicher)} € pro Monat für einen steuerbaren Heimspeicher, ${zahl(K.bonusWp)} € pro Monat für eine steuerbare Wärmepumpe. Für die PV-Anlage selbst gibt es keinen Bonus.`,
            `Arbeitsstand: ${zahl(K.bonusAutoCt)} ct für jede Kilowattstunde, die du zu Hause ins Auto lädst, auch Sonnenstrom.`,
            'In der App siehst du den Bonus in Kilowattstunden, auf der Rechnung in Euro.',
          ]} />
          <img className="d-img2" src={BILD.virtualBattery} alt="Haus, Speicher und Auto als Teil der Virtual Battery" />
          <Feat items={[['100 % Ökostrom', 'Zertifiziert, für Haus und Auto.'], ['Ein Tarif für alles', 'Haus und Auto laufen über einen Vertrag.']]} />
          <Berechnen onSchliessen={onSchliessen} />
        </div>
      </>);
    case 'kompat':
      return (<>
        <img className="d-img" src={BILD.beratung} alt="Beratung beim Laden des E-Autos" />
        <div className="d-body">
          <span className="pill">Kompatibilität</span>
          <h2 id="d-title">Passt zu deiner Anlage.</h2>
          <p className="lead">Nachrüsten statt neu kaufen.</p>
          <p>Die bisherige Herstellerliste ist nur eine Annahme. Modell-, Software-, Steuer- und Bonusfreigaben müssen nachgereicht werden.</p>
          <Feat items={[
            ['PV-Anlage & Wechselrichter', 'Eine Herstellerangabe ist eine Orientierung, keine Freigabe jedes Wechselrichtermodells.'],
            ['Heimspeicher', GERAETE.sp],
            ['Wärmepumpe', GERAETE.wp],
            ['Wallbox & Auto', 'Damit dein Auto Strom ans Haus zurückgeben kann, gehört die ChargeLine BiDi zum Paket. Eine vorhandene Wallbox wird nicht automatisch übernommen.'],
          ]} />
          <p className="d-note">{CHECK_HINWEIS}</p>
          <div className="eh-knoepfe">
            <a className="btn" href="/kompatibilitaet/">Kompatibilität prüfen</a>
            <a className="link-more" href="/kompatibilitaet/">Typenschild fotografieren <PfeilRechts /></a>
          </div>
        </div>
      </>);
    case 'kontrolle':
      return (<>
        <img className="d-img eh-links" src={BILD.frauWallbox} alt="Frau mit Ladekabel an ihrer Wallbox" />
        <div className="d-body">
          <span className="pill">Ehrlich gesagt</span>
          <h2 id="d-title">Du gibst die Steuerung ab. Nicht die Kontrolle.</h2>
          <p className="lead">Die Grenzen setzt du.</p>
          <p>Dein Zuhause optimiert innerhalb deiner Einstellungen. Mindestladestand, Abfahrtszeit und manueller Eingriff werden bei der Übergabe geprüft. Auswirkungen auf Bonus und Garantie sind noch zu klären.</p>
          <Liste items={[
            <><b className="eh-navy">Abfahrtszeit:</b> wann du morgens losfährst</>,
            <><b className="eh-navy">Ziel-Ladestand:</b> wie voll das Auto dann sein soll</>,
            <><b className="eh-navy">Mindest-Ladestand:</b> der nie unterschritten wird</>,
          ]} />
          <Berechnen onSchliessen={onSchliessen} />
        </div>
      </>);
  }
}

/** Detail-Overlay (Drawer des Originals): Escape und Klick auf den Hintergrund schließen. */
export default function Details({ art, oeffne, onSchliessen }: {
  art: DetailArt | null; oeffne: (a: DetailArt) => void; onSchliessen: () => void;
}) {
  const scroll = useRef<HTMLDivElement>(null);
  const schliessen = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!art) return;
    scroll.current?.scrollTo?.(0, 0);
    schliessen.current?.focus();
    const taste = (e: KeyboardEvent) => { if (e.key === 'Escape') onSchliessen(); };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [art, onSchliessen]);

  return (
    <div className={`drawer${art ? ' open' : ''}`} aria-hidden={!art}>
      <div className="bd" onClick={onSchliessen} />
      <div className="panel" role="dialog" aria-modal="true" aria-labelledby="d-title">
        <button ref={schliessen} className="x" type="button" onClick={onSchliessen} aria-label="Schließen"><IconSchliessen /></button>
        <div className="pscroll" ref={scroll}>{art ? <Inhalt art={art} oeffne={oeffne} onSchliessen={onSchliessen} /> : null}</div>
      </div>
    </div>
  );
}
