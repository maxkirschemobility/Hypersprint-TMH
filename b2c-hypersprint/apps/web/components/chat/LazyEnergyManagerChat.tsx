import dynamic from 'next/dynamic';
import { CHAT_AKTIV } from '../../lib/chatKontext';

/**
 * „Frag den Energy Manager“ für die Endkunden-Seiten: Der Chat-Code wird nur bei `CHAT_AKTIV` (lib/chatKontext.ts)
 * nachgeladen; abgeschaltet rendert die Stelle nichts und kein Chat-Code landet im Seiten-Bundle.
 */
const LazyEnergyManagerChat = CHAT_AKTIV ? dynamic(() => import('./EnergyManagerChat')) : () => null;

export default LazyEnergyManagerChat;
