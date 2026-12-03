"""Übergabe Handy -> Desktop: Das Handy legt das Erkennungsergebnis eines Typenschild-Fotos unter einem Code ab,
der Desktop holt es einmalig ab. Gespeichert wird nur das Ergebnis, nie das Bild.

Bewusst im Arbeitsspeicher (Fargate läuft mit einer Instanz, das reicht für den Nutzertest): Einträge verfallen
nach 15 Minuten, bei mehr als MAX_EINTRAEGE fliegen die ältesten raus. Code-Format gespiegelt in apps/web/lib/uebergabe.ts.
"""
import threading
import time
from typing import Callable

CODE_MUSTER = r"^[A-Za-z0-9_-]{16,64}$"
VERFALL_SEKUNDEN = 15 * 60
MAX_EINTRAEGE = 500


class Uebergabe:
    def __init__(self, uhr: Callable[[], float] = time.monotonic, verfall: float = VERFALL_SEKUNDEN, max_eintraege: int = MAX_EINTRAEGE):
        self._uhr = uhr
        self._verfall = verfall
        self._max = max_eintraege
        self._eintraege: dict[str, tuple[float, dict]] = {}  # Einfügereihenfolge = Alter
        self._sperre = threading.Lock()

    def _aufraeumen(self, jetzt: float) -> None:
        for code in [c for c, (zeit, _) in self._eintraege.items() if jetzt - zeit >= self._verfall]:
            del self._eintraege[code]

    def ablegen(self, code: str, ergebnis: dict) -> None:
        jetzt = self._uhr()
        with self._sperre:
            self._aufraeumen(jetzt)
            self._eintraege.pop(code, None)
            self._eintraege[code] = (jetzt, ergebnis)
            while len(self._eintraege) > self._max:
                del self._eintraege[next(iter(self._eintraege))]

    def abholen(self, code: str) -> dict | None:
        """Einmalig: Ein abgeholtes Ergebnis ist danach weg."""
        jetzt = self._uhr()
        with self._sperre:
            self._aufraeumen(jetzt)
            eintrag = self._eintraege.pop(code, None)
        return eintrag[1] if eintrag else None

    def leeren(self) -> int:
        """Vor jedem Interview: alle offenen Übergaben weg (abgelaufene zählen nicht mit)."""
        jetzt = self._uhr()
        with self._sperre:
            self._aufraeumen(jetzt)
            anzahl = len(self._eintraege)
            self._eintraege.clear()
            return anzahl
