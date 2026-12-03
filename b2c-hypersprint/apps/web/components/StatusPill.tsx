/** Dezente Statusanzeige: der Energy Manager arbeitet gerade mit. */
export default function StatusPill({ text }: { text: string }) {
  return (
    <p className="status-pill" role="status">
      <span className="status-pill__punkt" aria-hidden="true" /> <b>Energy Manager aktiv</b> · {text}
    </p>
  );
}
