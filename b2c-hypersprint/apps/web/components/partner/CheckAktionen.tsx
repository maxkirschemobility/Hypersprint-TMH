/**
 * Knöpfe am Ergebnis des Kompatibilitäts-Checks im Portal: weiter zum Kundentermin (Zeitraffer) oder zurück zu Lead bzw. Leads.
 * Das Ergebnis bleibt am Lead bzw. Kunden gespeichert (Seitenzustand im Portal).
 */
export function CheckAktionen({ kundentermin, zurueck, zurueckText = 'Zurück zu den Leads' }: {
  kundentermin?: () => void; zurueck?: () => void; zurueckText?: string;
}) {
  return (
    <>
      {kundentermin ? <button type="button" className="btn pa-btn" onClick={kundentermin}>Weiter zum Kundentermin</button> : null}
      {zurueck ? <button type="button" className="btn pa-btn pa-btn--hell" onClick={zurueck}>{zurueckText}</button> : null}
    </>
  );
}
