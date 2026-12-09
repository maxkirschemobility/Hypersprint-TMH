'use client';

import { useState } from 'react';
import '../ui/ui.css';

/** Mehrfachauswahl als Umschalt-Chips. `onChange` meldet die gewählten Optionen in Reihenfolge der Optionen. */
export default function Chips({ optionen, start, onChange }: { optionen: readonly string[]; start: readonly string[]; onChange?: (gewaehlt: string[]) => void }) {
  const [gewaehlt, setGewaehlt] = useState<string[]>([...start]);
  const umschalten = (o: string) => {
    const neu = optionen.filter((x) => (x === o ? !gewaehlt.includes(x) : gewaehlt.includes(x)));
    setGewaehlt(neu);
    onChange?.(neu);
  };
  return (
    <div className="ui-segmente ui-segmente--grau">
      {optionen.map((o) => <button key={o} type="button" className="ui-segmente__option" aria-pressed={gewaehlt.includes(o)} onClick={() => umschalten(o)}>{o}</button>)}
    </div>
  );
}
