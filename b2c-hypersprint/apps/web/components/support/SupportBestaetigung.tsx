import { GERAET_LABEL, groesseText, NUMMER_LABEL, ROLLE_LABEL, type Kontaktanfrage } from '../../lib/supportkontakt';

/** Bestätigung nach dem Absenden: Ticketnummer, Zusammenfassung und ehrlicher Hinweis, was im Prototyp (nicht) passiert. */
export default function SupportBestaetigung({ anfrage, neu }: { anfrage: Kontaktanfrage; neu: () => void }) {
  const zeilen: [string, string][] = [
    ['Ich bin', ROLLE_LABEL[anfrage.rolle]],
    ['Betrifft', GERAET_LABEL[anfrage.geraet]],
    [NUMMER_LABEL[anfrage.rolle], anfrage.nummer ?? 'nicht angegeben'],
    ['Seriennummer', anfrage.seriennummer ?? 'nicht angegeben'],
    ['Name', anfrage.name],
    ['Anschrift', anfrage.anschrift],
    ['Handynummer', anfrage.handy],
    ['E-Mail', anfrage.email],
    ['Beschreibung', anfrage.beschreibung],
    ['Dateien', anfrage.dateien.length ? anfrage.dateien.map((d) => `${d.name} (${groesseText(d.groesse)})`).join(', ') : 'keine'],
  ];
  return (
    <div className="sk sk-fertig" role="status">
      <h2>Danke für deine Anfrage.</h2>
      <p className="sk-melden">Wir werden uns schnellstmöglich bei dir melden.</p>
      <p className="sk-ticket">Deine Ticketnummer: <strong>{anfrage.ticket}</strong></p>
      <p>Im Prototyp wird keine E-Mail verschickt. Deine Anfrage landet im Service-Bereich und wird dort bearbeitet. Dateien wurden nicht hochgeladen, nur ihr Name und ihre Größe.</p>
      <dl className="sk-angaben">
        {zeilen.map(([name, wert]) => <div key={name}><dt>{name}</dt><dd>{wert}</dd></div>)}
      </dl>
      <button type="button" className="btn sk-senden" onClick={neu}>Weitere Anfrage stellen</button>
    </div>
  );
}
