import { STRECKEN, type Gruppe } from '../content/test';

export const BEKANNTE_ROUTEN: readonly string[] = [
  '/eyondhome-waerme/',
  '/eyond-home/',
  '/partner/',
  '/kompatibilitaet/',
  '/zeitraffer/',
  '/tarifrechner/',
  '/feedback/',
];

export function gesamtdauer(g: Gruppe): number {
  return STRECKEN[g].stationen.reduce((summe, s) => summe + s.dauerMin, 0);
}
