/** Dezente Statusanzeige: der Energiemanager arbeitet gerade mit. `name` z. B. „eyond Energiemanager“ im Zeitraffer. */
export default function StatusPill({ text, name = 'eyond Energiemanager' }: { text: string; name?: string }) {
  return (
    <p className="status-pill" role="status">
      <span className="status-pill__punkt" aria-hidden="true" /> <b>{`${name} aktiv`}</b> · {text}
    </p>
  );
}
