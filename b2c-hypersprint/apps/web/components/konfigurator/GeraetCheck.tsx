'use client';

import { useState, type ReactNode } from 'react';
import {
  GERAET_KATEGORIE, geraetAusFoto, haeufigeHersteller, pruefeGeraet, type Geraet, type GeraetFeld,
} from '../../lib/konfigurator';
import TypenschildFoto from '../typenschild/TypenschildFoto';
import { Block, Icon } from './bausteine';
import HerstellerCombobox from './HerstellerCombobox';
import AutoBenachrichtigung from './AutoBenachrichtigung';
import { useTexte } from './variante';

/** Kompatibilitäts-Check wie im Offering Studio: Hersteller wählen (Combobox) oder Typenschild fotografieren. */
export default function GeraetCheck({ feld, geraet, onGeraet }: { feld: GeraetFeld; geraet: Geraet; onGeraet: (g: Geraet) => void }) {
  const texte = useTexte().geraet;
  const t = texte.felder[feld];
  const id = `kf-geraet-${feld}`;
  const haeufig = haeufigeHersteller(feld);
  // Eigener Text nur während des Tippens; nach Auswahl/Foto zeigt das Feld den übernommenen Hersteller.
  const [text, setText] = useState<string | null>(null);
  const uebernimm = (g: Geraet) => { setText(null); onGeraet(g); };
  return (
    <Block titel={t.titel} optional cls="qb-compat"
      hinweis={texte.hinweis(t.dein)}>
      <div className="cx">
        <HerstellerCombobox id={id} kategorie={GERAET_KATEGORIE[feld]} wert={text ?? geraet.name}
          platzhalter={`Hersteller eingeben, etwa ${haeufig[0] ?? ''}`.trim()} label={t.label}
          onEingabe={(v) => { setText(v || null); onGeraet(pruefeGeraet(feld, v)); }}
          onWahl={(name) => uebernimm(pruefeGeraet(feld, name))} />
        <div className="cx-status" aria-live="polite">
          {geraet.name ? <GeraetStatus geraet={geraet} dein={t.dein} /> : (
            <div className="cx-quick"><span>Häufig:</span>
              {haeufig.map((name) => (
                <button key={name} type="button" className="cx-pick" onClick={() => uebernimm(pruefeGeraet(feld, name))}>{name}</button>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="kf-oder">Oder Typenschild fotografieren</p>
      <TypenschildFoto onErkannt={(e) => uebernimm(geraetAusFoto(feld, e))} />
    </Block>
  );
}

function Meldung({ ok, titel, children }: { ok: boolean; titel: string; children: ReactNode }) {
  return (
    <div className={`cx-msg ${ok ? 'ok' : 'check'}`}>
      <span className="cx-dot">{ok ? Icon.check : Icon.info}</span>
      <span><b>{titel}</b> {children}</span>
    </div>
  );
}

function GeraetStatus({ geraet, dein }: { geraet: Geraet; dein: string }) {
  const { geraet: t, benachrichtigung } = useTexte();
  const modell = geraet.modell ? `Erkanntes Modell: ${geraet.modell}. ` : '';
  if (geraet.klasse === 'kompatibel') {
    return <Meldung ok titel={`${geraet.name} ist kompatibel.`}>
      {`${modell}${t.kompatibel(dein)}`}
    </Meldung>;
  }
  if (geraet.klasse === 'nicht-kompatibel') {
    return <Meldung ok={false} titel={`${[geraet.name, geraet.modell].filter(Boolean).join(' ')} lässt sich nach unserem Stand nicht einbinden.`}>
      {t.nichtKompatibel}
    </Meldung>;
  }
  // Hersteller nicht in der Liste: kein Abbruch. Angabe bleibt stehen, der Installateur prüft – und wer mag, lässt sich benachrichtigen.
  return (
    <>
      <Meldung ok={false} titel={t.unbekanntTitel(geraet.name)}>
        {`${modell}${t.unbekannt}`}
      </Meldung>
      {benachrichtigung ? <AutoBenachrichtigung key={geraet.name} fahrzeug={geraet.name} art="kompatibel" /> : null}
    </>
  );
}
