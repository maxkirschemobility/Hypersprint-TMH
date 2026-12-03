'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import './ui.css';

/** Modaler Dialog auf Basis von <dialog>: Escape und Klick auf den Hintergrund schließen. */
export default function Dialog({ offen, onSchliessen, titel, children, aktionen, className = '' }: {
  offen: boolean; onSchliessen: () => void; titel: ReactNode; children?: ReactNode; aktionen?: ReactNode; className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titelId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (offen && !d.open) d.showModal?.();
    if (!offen && d.open) d.close?.();
  }, [offen]);

  return (
    <dialog ref={ref} className={`ui-dialog ${className}`.trim()} aria-labelledby={titelId}
      onClose={onSchliessen} onClick={(e) => { if (e.target === ref.current) onSchliessen(); }}>
      <div className="ui-dialog__inhalt">
        <h2 id={titelId} className="ui-dialog__titel">{titel}</h2>
        {children}
        {aktionen ? <div className="ui-dialog__aktionen">{aktionen}</div> : null}
      </div>
    </dialog>
  );
}
