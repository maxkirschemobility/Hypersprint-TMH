import type { Metadata } from 'next';
import { Section, Seite } from '../../components/blocks/Shell';
import SupportAnfrageBearbeiten from '../../components/service/SupportAnfrageBearbeiten';
import EingegangeneSupportAnfragen from '../../components/service/EingegangeneSupportAnfragen';
import OffeneThemen from '../../components/service/OffeneThemen';
import VorgemerkteAngebote from '../../components/service/VorgemerkteAngebote';
import Wissensbasis from '../../components/service/Wissensbasis';
import './service.css';

export const metadata: Metadata = { title: 'Support von morgen – eyond Home hyperSPRINT', robots: { index: false } };

const HEUTE = ['Word und PDF in mehreren Versionen', 'Fragen landen im Mail-Postfach', 'Wissen steckt in Köpfen', 'Änderungen müssen überall einzeln nachgezogen werden'];
const MORGEN = ['Ein Eintrag pro Thema', 'Mit Owner, Status, Gültigkeit, Zielgruppe und Quelle', 'FAQ, Portal, Schulung und Kunden-PDF werden generiert', 'Agenten antworten nur aus freigegebenem Wissen'];
const QUELLEN = ['Produkt', 'Installation', 'Tarif', 'Prozesse', 'Tickets'];
const AGENTEN: [string, string][] = [
  ['Kunden-Assistent', 'Website und App'],
  ['Installateur-Assistent', 'Portal, Fehlercodes, IBN-Checkliste'],
  ['Support-Copilot', 'in Odoo'],
  ['Wissens-Kurator', 'findet Lücken in Tickets'],
  ['Briefing-Agent', 'wöchentlich an Product und Ops'],
];
const AUSGABEN = ['FAQ', 'Portal', 'Schulung', 'Kunden-PDF'];
const SYSTEME = ['Odoo', 'SDK (GETEC/DAM)', 'Solarmanager', 'Asset-Management'];
const BRAUCHT: [string, string][] = [
  ['Wissensbasis als einzige Quelle', 'Kein Wissen mehr in Mails und Köpfen.'],
  ['Freigabe-Workflow', 'Der Owner gibt Einträge frei, bevor Kund:innen sie sehen.'],
  ['Ausgabe-Pipeline', 'Aus einem Eintrag entstehen FAQ, Portal, Schulung und PDF.'],
  ['Suche mit Quellenangabe', 'Jede Antwort nennt ihren Eintrag.'],
  ['Systemanbindung', 'Odoo, SDK und Solarmanager liefern und lesen Daten.'],
  ['Agenten', 'Kleine Helfer mit klarer Aufgabe je Zielgruppe.'],
  ['Regeln und Kontrolle', 'Was Agenten dürfen, Protokoll, Datenschutz, Testfragen-Set.'],
  ['Organisation', 'Ein Owner je Wissensgebiet, Operations als Redaktion.'],
];
const STUFEN: [string, string][] = [
  ['Go-live', 'FAQ, Fehlercodes und IBN für BiDi und HEMS in die Basis. Der Support-Copilot schreibt Entwürfe.'],
  ['Installateur-Assistent', 'Im Portal, mit Odoo-Anbindung.'],
  ['Kunden-Assistent', 'Auf Website und in der App, mit Übergabe an den Support.'],
];

export default function ServicePage() {
  return (
    <Seite>
      <Section title="Support von morgen: eine Wissensbasis, viele Agenten">
        <p className="sv-lead">Du änderst Wissen einmal, und es ist überall aktuell. Antworten nennen ihre Quelle, und ein Mensch gibt frei.</p>
      </Section>
      <Section title="Heute und morgen" grey>
        <div className="sv-zwei">
          <div className="card sv-card"><h3>Heute</h3><ul>{HEUTE.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="card sv-card"><h3>Morgen</h3><ul>{MORGEN.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </Section>
      <Section title="So hängt es zusammen">
        <div className="sv-arch">
          <div className="sv-spalte">
            <h3>Quellen</h3>
            {QUELLEN.map((q) => <div className="sv-box" key={q}>{q}</div>)}
          </div>
          <div className="sv-spalte">
            <div className="sv-box sv-freigabe">Freigabe durch Owner</div>
            <div className="sv-pfeil" aria-hidden="true">↓</div>
            <div className="sv-box sv-kern"><strong>Wissensbasis</strong><small>freigegeben und Entwurf</small></div>
            <h3>Ausgaben</h3>
            {AUSGABEN.map((a) => <div className="sv-box" key={a}>{a}</div>)}
          </div>
          <div className="sv-spalte">
            <h3>Agenten</h3>
            {AGENTEN.map(([n, d]) => <div className="sv-box" key={n}><strong>{n}</strong><small>{d}</small></div>)}
          </div>
        </div>
        <div className="sv-systeme"><strong>Systemanbindung:</strong>{SYSTEME.map((s) => <span key={s}>{s}</span>)}</div>
      </Section>
      <Section id="wissensbasis" title="Die Wissensbasis – live" grey>
        <p className="sv-lead">Ein Eintrag speist alle Kanäle: FAQ und Energy Manager für Kund:innen, Einwände und Briefing für Installateure. Entwürfe siehst nur du hier, erst die Freigabe macht sie sichtbar.</p>
        <Wissensbasis />
      </Section>
      <Section id="eingegangen" title="Eingegangene Support-Anfragen">
        <EingegangeneSupportAnfragen />
      </Section>
      <Section id="angebote" title="Vorgemerkte Angebote" grey>
        <VorgemerkteAngebote />
      </Section>
      <Section id="anfrage" title="Support-Anfrage bearbeiten – der Support-Agent">
        <p className="sv-lead">Füg eine Kundenanfrage ein: Der Agent liest sie, ordnet sie ein und schlägt Schritte und einen Antwortentwurf vor. Er nutzt nur freigegebenes Wissen, und du entscheidest, was rausgeht.</p>
        <SupportAnfrageBearbeiten />
      </Section>
      <Section id="offene-themen" title="Offene Themen aus Anfragen" grey>
        <OffeneThemen />
      </Section>
      <Section title="KI zuerst, Mensch immer erreichbar">
        <div className="card sv-card k-mensch">
          <p>Kund:innen und Installateure erreichen immer eine Person: über das Support-Kontaktformular oder per E-Mail. Der Agent übergibt die Anfrage mit allen Daten, niemand muss sich wiederholen. Eine Hotline gibt es nur für den Energietarif; für Hardware und Installateure ist keine geplant.</p>
          <p><small>Beleg aus den Interviews: Installateure wollen im Zweifel einen Menschen sprechen.</small></p>
        </div>
      </Section>
      <Section title="Was man dafür braucht" grey>
        <div className="sv-karten">
          {BRAUCHT.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </Section>
      <Section title="Einstieg in drei Stufen">
        <div className="sv-stufen">
          {STUFEN.map(([t, d], i) => (
            <div className="card" key={t}><div className="sv-stufe-nr">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>
      <Section>
        <p className="notice">Vision zur Diskussion mit Service &amp; Operations. Grundlage: Prozess-Board des Operations-Teams (02.12.).</p>
      </Section>
    </Seite>
  );
}
