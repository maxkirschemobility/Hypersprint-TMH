'use client';

import { useState } from 'react';
import { AUSSTATTUNG, BETRIEB, ERSTPROJEKT, EYOND_LEAD, KUNDE_BEISPIEL } from '../../content/partner/onboarding';
import { IBN_EYOND_LEAD, ibnKundeId } from '../../content/partner/inbetriebnahme';
import { leadIbnProjekt, type Lead } from '../../lib/leads';
import Chips from './Chips';
import { EyondHomeLeads } from './EyondHomeLeads';
import { KundeHomeCheck } from './KundeHomeCheck';
import { LeadHomeCheck } from './LeadHomeCheck';
import { Seitenkopf } from './Seitenkopf';

export interface EigenerKunde { name: string; ort: string; tags: string[] }

/** Einstieg in die Inbetriebnahme aus dem Lead-Fluss: Knopf, nach dem Speichern eine Bestätigung. */
function IbnEinstieg({ fertig, start }: { fertig: boolean; start: () => void }) {
  return (
    <button type="button" className="btn pa-btn pa-btn--hell ibn-einstieg" onClick={start}>
      {fertig ? 'Inbetriebnahme dokumentiert ✓' : 'Inbetriebnahme dokumentieren'}
    </button>
  );
}

export function Leads({ lead, kunden, annehmen, abgeben, einbringen, pruefen, dokumentiert, dokumentieren, hausLeads = [], leadAnnehmen = () => {} }: {
  lead: 'offen' | 'angenommen' | 'abgegeben'; kunden: EigenerKunde[]; annehmen: () => void; abgeben: () => void; einbringen: () => void;
  /** Öffnet den Bereich Kompatibilitäts-Check. */
  pruefen: () => void;
  /** Projekt-IDs mit gespeichertem Inbetriebnahmeprotokoll. */
  dokumentiert: readonly string[]; dokumentieren: (projektId: string) => void;
  /** Angenommene Leads aus „Installateur finden“ (Seitenzustand im Portal). */
  hausLeads?: readonly Lead[]; leadAnnehmen?: (l: Lead) => void;
}) {
  const [homeCheck, setHomeCheck] = useState<Lead | null>(null);
  if (homeCheck) return <LeadHomeCheck lead={homeCheck} zuLeads={() => setHomeCheck(null)} />;
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="leads" titel="Deine Leads">
        Guten Morgen, {BETRIEB.vorname}. Hier landen Anfragen aus eyond Home in deiner Nähe und die Kunden, die du selbst einbringst.
      </Seitenkopf>
      <div className="pa-spalten">
      <div className="pa-stapel">
      <EyondHomeLeads angenommen={hausLeads.map((l) => l.id)} annehmen={leadAnnehmen} homeCheck={setHomeCheck}
        ibn={(l) => { const id = leadIbnProjekt(l).id; return <IbnEinstieg fertig={dokumentiert.includes(id)} start={() => dokumentieren(id)} />; }} />
      <h3>Neu für dich</h3>
      <ul className="pa-leads">
        <li className="pa-lead-item">
          <div className="pa-zeile"><div><b>{ERSTPROJEKT.kunde.split(',')[0]}</b><span className="pa-klein">{ERSTPROJEKT.herkunft.split(' · ')[0]}</span></div><span className="pa-pill pa-pill--gruen">Gemeinsam mit Coach</span></div>
          <div className="pa-tags"><span className="pa-pill">PV</span><span className="pa-pill">Bidi-Auto</span><span className="pa-pill">über eyond</span></div>
        </li>
        {lead !== 'abgegeben' ? (
          <li className="pa-lead-item">
            <div className="pa-zeile"><div><b>{EYOND_LEAD.name}</b><span className="pa-klein">{EYOND_LEAD.ort}</span></div><span className="pa-pill">{lead === 'angenommen' ? 'Angenommen' : 'Neu'}</span></div>
            <div className="pa-tags">{EYOND_LEAD.tags.map((t) => <span key={t} className="pa-pill">{t}</span>)}<span className="pa-pill">über eyond</span></div>
            <p className="pa-klein pa-passt">Passt zu dir, weil: {EYOND_LEAD.gruende.join(' · ')}</p>
            {lead === 'offen' ? (
              <div className="pa-aktionen">
                <button type="button" className="btn pa-btn" onClick={annehmen}>Annehmen</button>
                <button type="button" className="btn pa-btn pa-btn--hell" onClick={abgeben}>Passt nicht</button>
              </div>
            ) : (
              <>
                <span className="pa-pill pa-pill--gruen">Kontaktdaten freigeschaltet</span>
                <IbnEinstieg fertig={dokumentiert.includes(IBN_EYOND_LEAD.id)} start={() => dokumentieren(IBN_EYOND_LEAD.id)} />
              </>
            )}
          </li>
        ) : null}
        {kunden.map((k, i) => (
          <li key={`${k.name}-${i}`} className="pa-lead-item">
            <div className="pa-zeile"><div><b>{k.name}</b><span className="pa-klein">{k.ort}</span></div><span className="pa-pill pa-pill--gelb">Von dir</span></div>
            <div className="pa-tags">{k.tags.map((t) => <span key={t} className="pa-pill">{t}</span>)}</div>
            <IbnEinstieg fertig={dokumentiert.includes(ibnKundeId(i))} start={() => dokumentieren(ibnKundeId(i))} />
          </li>
        ))}
      </ul>
      <div className="pa-premium">
        <b>Ab Premium-Partner</b>
        <span>Vorqualifizierte Leads: Projektcheck, Fotos und Wunschtermin sind schon da, wenn die Anfrage bei dir ankommt.</span>
      </div>
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={einbringen}>Eigenen Kunden einbringen</button>
      </div>

      <aside className="pa-stapel" aria-label="Werkzeuge">
      <div className="pa-card">
        <h3>Vor dem Angebot</h3>
        <p className="pa-klein">Prüf mit Hersteller und Modell, ob Wechselrichter, Speicher, Wärmepumpe und Auto deines Kunden zu eyond Home passen.</p>
        <button type="button" className="btn pa-btn" onClick={pruefen}>Kompatibilität prüfen</button>
      </div>
      <div className="pa-card">
        <h3>Beim Kundentermin</h3>
        <p className="pa-klein">Zeig deinem Kunden in einer Minute, wie Auto, Haus und Flex-Tarif einen Tag lang zusammenarbeiten.</p>
        <a className="btn pa-btn" href="#kundentermin">Bidi-Zeitraffer zeigen</a>
      </div>
      </aside>
      </div>
    </section>
  );
}

/** Stammdaten des eigenen Kunden, nach dem Absenden direkt der Home-Check für ihn (überspringbar). */
export function KundeEinbringen({ anlegen, hinweis, zuLeads, start }: {
  anlegen: (k: EigenerKunde) => void; hinweis: (t: string) => void; zuLeads: () => void;
  /** Schon angelegter Kunde für Render-Tests: zeigt gleich den Home-Check. */
  start?: EigenerKunde;
}) {
  const [tags, setTags] = useState<string[]>([...KUNDE_BEISPIEL.tags]);
  const [angelegt, setAngelegt] = useState<EigenerKunde | null>(start ?? null);
  if (angelegt) return <KundeHomeCheck kunde={angelegt} zuLeads={zuLeads} />;
  return (
    <form
      className="pa-screen"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (!f.get('einverstanden')) { hinweis('Bitte bestätige, dass der Kunde einverstanden ist.'); return; }
        const k = { name: String(f.get('name') || 'Eigener Kunde'), ort: String(f.get('ort') || ''), tags };
        anlegen(k);
        setAngelegt(k);
        window.scrollTo?.({ top: 0 });
      }}
    >
      <Seitenkopf screen="kunde" titel="Kunden einbringen">
        Du hast Bestandskunden mit PV oder E-Auto? Leg sie hier an, danach machst du direkt den Home-Check für ihre Anlage. eyond kümmert sich um Angebot und Vertrag, du um die Installation.
      </Seitenkopf>
      <div className="pa-card">
        <label className="pa-field"><span>Name</span><input id="pa-k-name" name="name" defaultValue={KUNDE_BEISPIEL.name} /></label>
        <label className="pa-field"><span>PLZ und Ort</span><input id="pa-k-ort" name="ort" defaultValue={KUNDE_BEISPIEL.ort} /></label>
        <span className="pa-label">Was ist schon da?</span>
        <Chips optionen={AUSSTATTUNG} start={KUNDE_BEISPIEL.tags} onChange={setTags} />
        <label className="pa-check"><input id="pa-k-ok" name="einverstanden" type="checkbox" defaultChecked /> Kunde ist einverstanden, dass eyond sich meldet</label>
      </div>
      <button type="submit" className="btn pa-btn">Weiter zum Home-Check</button>
    </form>
  );
}
