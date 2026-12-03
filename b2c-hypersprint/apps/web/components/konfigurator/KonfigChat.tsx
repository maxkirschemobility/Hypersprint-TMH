'use client';

import { chatPassport } from '../../lib/chatKontext';
import Chat from '../Chat';
import { useWissen } from '../wissen/useWissen';

const MAX_VORSCHLAEGE = 3;

/** Inhalt von „Frag den Energy Manager“; mit `fokus` (Konfigurator-Ergebnis) kennt der Chat die Angaben aus dem Check. */
export default function KonfigChat({ fokus }: { fokus: string | null }) {
  const vorschlaege = useWissen('assistent').slice(0, MAX_VORSCHLAEGE).map((w) => w.frage);
  return (
    <Chat
      passport={chatPassport(fokus)}
      intro={fokus
        ? 'Frag mich zu deinem Zuhause, zur Wallbox oder zum Smart Meter. Ich kenne deine Angaben aus dem Check.'
        : 'Frag mich zu eyond Home, zur Wallbox oder zum Smart Meter. Wenn du den Home-Check machst, kenne ich auch deine Angaben.'}
      hinweis="Antworten aus der eyond Wissensbasis, automatisch erstellt · Prototyp"
      vorschlaege={vorschlaege}
    />
  );
}
