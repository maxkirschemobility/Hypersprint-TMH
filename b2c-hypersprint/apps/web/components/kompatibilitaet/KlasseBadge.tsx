import { KLASSE_LABEL, type Klasse } from '../../lib/kompatibilitaet';
import Badge, { type BadgeTon } from '../ui/Badge';

const TON: Record<Klasse, BadgeTon> = { kompatibel: 'erfolg', 'nicht-gelistet': 'neutral', 'nicht-kompatibel': 'fehler' };

/** Ergebnis des Kompatibilitäts-Checks als Badge. Ohne Klasse: „Gemischte Treffer“. */
export default function KlasseBadge({ klasse }: { klasse?: Klasse | null }) {
  return klasse ? <Badge ton={TON[klasse]}>{KLASSE_LABEL[klasse]}</Badge> : <Badge ton="neutral">Gemischte Treffer</Badge>;
}
