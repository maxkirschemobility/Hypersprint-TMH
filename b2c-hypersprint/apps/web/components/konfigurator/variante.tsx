'use client';

import { createContext, useContext } from 'react';
import { TEXTE, type KonfiguratorTexte, type Variante } from '../../content/konfigurator-texte';

/** Variante des Konfigurators für alle Bausteine darunter. Ohne Provider gilt die Endkunden-Variante. */
export const VarianteKontext = createContext<Variante>('kunde');

export const useVariante = (): Variante => useContext(VarianteKontext);
export const useTexte = (): KonfiguratorTexte => TEXTE[useContext(VarianteKontext)];
