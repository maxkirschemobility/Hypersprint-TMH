import { ANGABE_LABEL, label, WEITERLEITUNG_LABEL, type Vorschlag } from '../../lib/supportagent';

/** Wichtigster nächster Schritt: an wen der Support die Anfrage weitergibt. Ohne Feld (alte API) nichts. */
export function Weiterleitung({ vorschlag }: { vorschlag: Vorschlag }) {
  const ziel = label(WEITERLEITUNG_LABEL, vorschlag.weiterleitung?.an);
  if (!ziel) return null;
  return (
    <div className="af-karte af-weiterleitung" role="note">
      <small className="af-weiterleitung-titel">Nächster Schritt</small>
      <h3>{`Weiterleiten an: ${ziel}`}</h3>
      {vorschlag.weiterleitung?.grund ? <p>{vorschlag.weiterleitung.grund}</p> : null}
    </div>
  );
}

/** Angaben, die für die Ticketbearbeitung noch fehlen (Board „Infos zur Ticketbearbeitung“). */
export function FehlendeAngaben({ vorschlag }: { vorschlag: Vorschlag }) {
  const angaben = (vorschlag.fehlende_angaben ?? []).map((a) => label(ANGABE_LABEL, a)).filter((a): a is string => Boolean(a));
  if (!angaben.length) return null;
  return (
    <div className="af-karte af-fehlt" role="note">
      <h3>Fehlt noch für die Bearbeitung</h3>
      <ul className="af-fehlt-liste">{angaben.map((a) => <li key={a}>{a}</li>)}</ul>
      <p className="af-leer">Der Antwortentwurf fragt danach.</p>
    </div>
  );
}
