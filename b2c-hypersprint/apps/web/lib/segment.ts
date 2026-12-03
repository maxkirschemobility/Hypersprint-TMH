/**
 * Einstieg aus Newsletter und Kunden-Link: Segment, Smart-Meter-Variante und Quelle aus der URL
 * (?segment=hot&sm=mit&quelle=installateur). Der Konfigurator belegt damit seinen Startzustand vor.
 */
import type { Segment } from './eyond-home';

export type SmartMeterVariante = 'mit' | 'ohne';

const SEGMENTE: readonly Segment[] = ['hot', 'medium', 'cold'];
const VARIANTEN: readonly SmartMeterVariante[] = ['mit', 'ohne'];

/** Segment und Smart-Meter-Variante aus dem Link der Landingpage (?segment=hot&sm=mit). */
export function ausUrl(search: string): { segment: Segment | null; sm: SmartMeterVariante | null } {
  const q = new URLSearchParams(search);
  const s = q.get('segment');
  const sm = q.get('sm');
  return {
    segment: (SEGMENTE as readonly string[]).includes(s ?? '') ? (s as Segment) : null,
    sm: (VARIANTEN as readonly string[]).includes(sm ?? '') ? (sm as SmartMeterVariante) : null,
  };
}

/** Wer den Kunden geschickt hat (?quelle=installateur aus dem Kunden-Link im Zeitraffer), sonst null. */
export function quelleAusUrl(search: string): 'installateur' | null {
  return new URLSearchParams(search).get('quelle') === 'installateur' ? 'installateur' : null;
}
