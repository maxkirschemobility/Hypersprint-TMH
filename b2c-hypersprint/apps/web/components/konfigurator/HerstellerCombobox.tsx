'use client';

import { herstellerVorschlaege } from '../../lib/konfigurator';
import type { Category } from '../../lib/kompatibilitaet';
import { Tag } from './bausteine';
import Combobox from './Combobox';

export { lupe } from './Combobox';

interface Props {
  id: string;
  kategorie: Category;
  wert: string;
  platzhalter: string;
  label: string;
  onEingabe: (text: string) => void;
  onWahl: (name: string) => void;
  /** Pflichtangabe (vorhandenes Gerät). */
  pflicht?: boolean;
  /** Id der Fehlermeldung am Feld, wenn nach „Weiter“ der Hersteller fehlt. */
  fehlerId?: string;
}

/** Hersteller-Auswahl der Geräte: Vorschläge aus der Kompatibilitätsliste, freie Eingabe als „anderer Hersteller“. */
export default function HerstellerCombobox({ kategorie, wert, ...rest }: Props) {
  const { vorschlaege, frei } = herstellerVorschlaege(kategorie, wert);
  return (
    <Combobox {...rest} wert={wert}
      optionen={vorschlaege.map((v) => ({ name: v.name, tag: v.kompatibel ? <Tag art="ok">Kompatibel</Tag> : <Tag art="check">Wird geprüft</Tag> }))}
      frei={frei ? { name: frei, text: `„${frei}“ als anderen Hersteller übernehmen`, tag: <Tag art="check">Wird geprüft</Tag> } : null} />
  );
}
