'use client';

import { useState } from 'react';
import { BETRIEB, EYOND_LEAD } from '../../content/partner/onboarding';
import { ibnKundeId } from '../../content/partner/inbetriebnahme';
import { LEAD_BECKER, LEAD_NEUMANN, LEAD_YILMAZ, type BeispielLead } from '../../content/partner/leads';
import { begruessung } from '../../lib/begruessung';
import type { KonfigZustand } from '../../lib/konfigurator';
import { adresseText, kontaktAusKunde, ortZeile, vorbelegungAusStammdaten, type EigenerKunde } from '../../lib/eigener-kunde';
import { aktuellerStatus, aufteilen, istAbgeschlossen } from '../../lib/lead-details';
import { leadIbnProjekt, leadName, vorbelegungAusLead, type Lead } from '../../lib/leads';
import { EyondHomeLeads, LeadKarte, type HausLaden } from './EyondHomeLeads';
import { BEISPIEL_ID, anfrageBeispiel, anfrageHaus } from '../../lib/neue-anfragen';
import { AntwortKnoepfe, NeueAnfragen, klickbareKarte } from './NeueAnfragen';
import { AnfrageDetail, LeadDetail, checkZusammenfassung, type LeadEintrag } from './LeadDetail';
import { LeadKompatibilitaetsCheck } from './LeadKompatibilitaetsCheck';
import { IbnEinstieg, LeadZeile } from './LeadZeile';
import { Seitenkopf } from './Seitenkopf';

const ausBeispiel = (b: BeispielLead): LeadEintrag => ({ ...b, vorbelegung: b.check, ibnId: b.id });

const ausHausLead = (l: Lead): LeadEintrag => {
  const id = leadIbnProjekt(l).id;
  return {
    id, name: leadName(l, true), ort: `PLZ ${l.plz}`, herkunft: 'Anfrage über eyond Home', pille: 'Angenommen', pilleTon: 'gruen', tags: [],
    kontakt: [
      { label: 'E-Mail', wert: l.email, href: `mailto:${l.email}` },
      ...(l.telefon ? [{ label: 'Telefon', wert: l.telefon, href: `tel:${l.telefon.replace(/[^\d+]/g, '')}` }] : []),
      ...(l.nachricht ? [{ label: 'Nachricht', wert: l.nachricht }] : []),
    ],
    status: { art: 'neu' }, vorbelegung: vorbelegungAusLead(l.konfiguration), ibnId: id,
  };
};

/** Werkzeuge neben der Lead-Liste: Kompatibilität prüfen und Zeitraffer für den Kundentermin. */
function Werkzeuge({ pruefen }: { pruefen: () => void }) {
  return (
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
  );
}

/** Bereich „Leads“: neue Anfragen, Leads in Arbeit, abgeschlossene Leads; Details, Anfrage-Details und Check je Lead. */
export function Leads({ lead, kunden, annehmen, abgeben, einbringen, pruefen, dokumentiert, dokumentieren,
  hausLaden = { art: 'ok', leads: [] }, aktualisieren = () => {}, hausLeads = [], offeneHausLeads = [], leadAnnehmen = () => {}, leadAbgeben = () => {},
  checks = {}, checkSpeichern = () => {}, kundentermin, heute, anfrageStart = null }: {
  lead: 'offen' | 'angenommen' | 'abgegeben'; kunden: EigenerKunde[]; annehmen: () => void; abgeben: () => void; einbringen: () => void;
  /** Öffnet den Bereich Kompatibilitäts-Check. */
  pruefen: () => void;
  /** Projekt-IDs mit gespeichertem Inbetriebnahmeprotokoll. */
  dokumentiert: readonly string[]; dokumentieren: (projektId: string) => void;
  /** Ladezustand der Leads aus „Installateur finden“ (GET /api/leads). */
  hausLaden?: HausLaden; aktualisieren?: () => void;
  /** Angenommene Leads aus „Installateur finden“ (Seitenzustand im Portal). */
  hausLeads?: readonly Lead[];
  /** Leads aus „Installateur finden“, die weder angenommen noch abgegeben sind. */
  offeneHausLeads?: readonly Lead[];
  leadAnnehmen?: (l: Lead) => void; leadAbgeben?: (l: Lead) => void;
  /** Bearbeitete Kompatibilitäts-Checks je Lead-ID (Seitenzustand im Portal). */
  checks?: Readonly<Record<string, Partial<KonfigZustand>>>; checkSpeichern?: (id: string, z: KonfigZustand) => void;
  /** Öffnet den Kundentermin (Zeitraffer), z. B. vom Ergebnis des Kompatibilitäts-Checks. */
  kundentermin?: () => void;
  /** Für Render-Tests: Datum einer frisch dokumentierten Inbetriebnahme. */
  heute?: Date;
  /** Für Render-Tests: ID der offenen Anfrage, deren Details gleich offen sind. */
  anfrageStart?: string | null;
}) {
  const [detail, setDetail] = useState<string | null>(null);
  const [anfrage, setAnfrage] = useState<string | null>(anfrageStart);
  const [bearbeiten, setBearbeiten] = useState(false);
  const tag = heute ?? new Date();
  const stand = (e: LeadEintrag): LeadEintrag => ({
    ...e, status: aktuellerStatus(e.status, dokumentiert.includes(e.ibnId), tag), vorbelegung: checks[e.id] ?? e.vorbelegung,
  });
  const eigene: LeadEintrag[] = [
    ausBeispiel(LEAD_NEUMANN),
    ...(lead === 'angenommen' ? [ausBeispiel(LEAD_YILMAZ)] : []),
    ...kunden.map((k, i): LeadEintrag => ({
      id: ibnKundeId(i), name: k.name, ort: ortZeile(k), adresse: adresseText(k), pille: 'Von dir', pilleTon: 'gelb', tags: k.tags, kontakt: kontaktAusKunde(k),
      status: { art: 'neu' }, vorbelegung: vorbelegungAusStammdaten(k), ibnId: ibnKundeId(i),
    })),
    ausBeispiel(LEAD_BECKER),
  ].map(stand);
  const haus = hausLeads.map((l) => ({ lead: l, eintrag: stand(ausHausLead(l)) }));
  const offen = aufteilen(eigene).laufend;
  const hausOffen = haus.filter((h) => !istAbgeschlossen(h.eintrag.status));
  const abgeschlossen = aufteilen([...eigene, ...haus.map((h) => h.eintrag)]).abgeschlossen;
  const ibnKnopf = (e: LeadEintrag) => <IbnEinstieg start={() => dokumentieren(e.ibnId)} />;
  const oeffne = (id: string, check = false) => { setDetail(id); setBearbeiten(check); window.scrollTo?.({ top: 0 }); };

  const gewaehlt = detail ? [...eigene, ...haus.map((h) => h.eintrag)].find((e) => e.id === detail) : undefined;
  if (gewaehlt && bearbeiten) {
    return <LeadKompatibilitaetsCheck name={gewaehlt.name} vorbelegung={gewaehlt.vorbelegung} zuLeads={() => setBearbeiten(false)} beiAenderung={(z) => checkSpeichern(gewaehlt.id, z)} kundentermin={kundentermin} />;
  }
  if (gewaehlt) {
    return (
      <LeadDetail eintrag={gewaehlt} zurueck={() => setDetail(null)} bearbeiten={() => { setBearbeiten(true); window.scrollTo?.({ top: 0 }); }}
        ibn={istAbgeschlossen(gewaehlt.status) ? null : ibnKnopf(gewaehlt)} />
    );
  }
  const anzahlOffen = (lead === 'offen' ? 1 : 0) + offeneHausLeads.length;
  const oeffneAnfrage = (id: string) => { setAnfrage(id); window.scrollTo?.({ top: 0 }); };
  /** Nach Annehmen oder Abgeben aus den Details zurück zur Liste. */
  const undZurueck = (aktion: () => void) => () => { aktion(); setAnfrage(null); window.scrollTo?.({ top: 0 }); };
  const offeneHaus = anfrage ? offeneHausLeads.find((l) => l.id === anfrage) : undefined;
  const anfrageDetails = anfrage === BEISPIEL_ID && lead === 'offen'
    ? { details: anfrageBeispiel(EYOND_LEAD, LEAD_YILMAZ.ort, LEAD_YILMAZ.check, checkZusammenfassung(LEAD_YILMAZ.check)), annehmen, abgeben }
    : offeneHaus ? { details: anfrageHaus(offeneHaus), annehmen: () => leadAnnehmen(offeneHaus), abgeben: () => leadAbgeben(offeneHaus) } : null;
  if (anfrageDetails) {
    return <AnfrageDetail details={anfrageDetails.details} zurueck={() => setAnfrage(null)}
      annehmen={undZurueck(anfrageDetails.annehmen)} abgeben={undZurueck(anfrageDetails.abgeben)} />;
  }
  return (
    <section className="pa-screen pa-screen--breit">
      <Seitenkopf screen="leads" titel="Deine Leads">
        {begruessung(tag.getHours())}, {BETRIEB.vorname}. Hier landen Anfragen aus eyond Home in deiner Nähe und die Kunden, die du selbst einbringst.
      </Seitenkopf>
      {anzahlOffen ? (
        <NeueAnfragen anzahl={anzahlOffen}>
          {lead === 'offen' ? (
            <li className="pa-lead-item na-klickbar" {...klickbareKarte(() => oeffneAnfrage(BEISPIEL_ID))}>
              <div className="pa-zeile"><div><b>{EYOND_LEAD.name}</b><span className="pa-klein">{EYOND_LEAD.ort}</span></div><span className="pa-pill">Neu</span></div>
              <div className="pa-tags">{EYOND_LEAD.tags.map((t) => <span key={t} className="pa-pill">{t}</span>)}<span className="pa-pill">über eyond</span></div>
              <p className="pa-klein pa-passt">Passt zu dir, weil: {EYOND_LEAD.gruende.join(' · ')}</p>
              <AntwortKnoepfe annehmen={annehmen} abgeben={abgeben} details={() => oeffneAnfrage(BEISPIEL_ID)} />
            </li>
          ) : null}
          {offeneHausLeads.map((l) => (
            <LeadKarte key={l.id} lead={l} angenommen={false} annehmen={() => leadAnnehmen(l)} abgeben={() => leadAbgeben(l)} anfrage={() => oeffneAnfrage(l.id)} />
          ))}
        </NeueAnfragen>
      ) : null}
      <div className="pa-spalten">
      <div className="pa-stapel">
      <h3>In Arbeit</h3>
      <ul className="pa-leads">
        {offen.map((e) => <LeadZeile key={e.id} e={e} details={() => oeffne(e.id)} check={() => oeffne(e.id, true)} ibn={ibnKnopf(e)} />)}
      </ul>
      <EyondHomeLeads laden={hausLaden} aktualisieren={aktualisieren} angenommen={hausOffen.map((h) => h.lead)} offen={offeneHausLeads.length}
        status={(l) => stand(ausHausLead(l)).status} details={(l) => oeffne(leadIbnProjekt(l).id)} check={(l) => oeffne(leadIbnProjekt(l).id, true)} ibn={(l) => ibnKnopf(ausHausLead(l))} />
      {abgeschlossen.length ? (
        <>
          <h3>Abgeschlossene Leads</h3>
          <ul className="pa-leads ld-abgeschlossen">
            {abgeschlossen.map((e) => <LeadZeile key={e.id} e={e} details={() => oeffne(e.id)} check={() => oeffne(e.id, true)} />)}
          </ul>
        </>
      ) : null}
      <button type="button" className="btn pa-btn pa-btn--hell" onClick={einbringen}>Eigenen Kunden einbringen</button>
      </div>

      <Werkzeuge pruefen={pruefen} />
      </div>
    </section>
  );
}
