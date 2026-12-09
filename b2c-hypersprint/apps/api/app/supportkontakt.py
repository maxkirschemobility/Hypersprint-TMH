"""Support-Kontaktformular (/support/): Kund:innen und Installateure melden ein Problem mit Wallbox oder Energiemanager.

Bewusst im Arbeitsspeicher (Fargate läuft mit einer Instanz, das reicht für den Nutzertest): höchstens MAX_ANFRAGEN,
die ältesten fliegen raus, nach einem Neustart ist die Liste leer. Es wird keine E-Mail verschickt, und Dateien werden
nicht übertragen: Es kommen nur Name und Größe an. Grenzen gespiegelt in apps/web/lib/supportkontakt.ts (GRENZEN).
"""
import re
import secrets
import string
import threading
from collections import deque
from datetime import datetime, timezone
from typing import Literal

from pydantic import BaseModel, Field, field_validator

MAX_ANFRAGEN = 200
NUMMER_MAX = 30
NAME_MAX = 80
ANSCHRIFT_MAX = 200
EMAIL_MAX = 120
BESCHREIBUNG_MIN = 10
BESCHREIBUNG_MAX = 2000
DATEIEN_MAX = 5
DATEI_MAX_BYTES = 5 * 1024 * 1024
DATEINAME_MAX = 200
HANDY_MUSTER = r"^\+?[0-9 ()/-]{6,25}$"
EMAIL_MUSTER = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"
# Wie apps/web/lib/inbetriebnahme.ts: 8–20 Zeichen aus A–Z, 0–9 und Bindestrich (mindestens eine Ziffer prüft der Validator).
SN_MUSTER = r"^[A-Z0-9-]{8,20}$"
_TICKET_ZEICHEN = string.ascii_uppercase + string.digits


class DateiIn(BaseModel):
    """Nur Name und Größe: Der Inhalt wird im Prototyp nicht hochgeladen."""
    name: str = Field(min_length=1, max_length=DATEINAME_MAX)
    groesse: int = Field(ge=0, le=DATEI_MAX_BYTES)


class KontaktIn(BaseModel):
    rolle: Literal["endkunde", "installateur"]
    geraet: Literal["wallbox", "hems", "tarif"]
    # Kunden- bzw. Partnernummer; None = „Habe ich gerade nicht zur Hand“.
    nummer: str | None = Field(None, min_length=1, max_length=NUMMER_MAX)
    name: str = Field(min_length=1, max_length=NAME_MAX)
    anschrift: str = Field(min_length=1, max_length=ANSCHRIFT_MAX)
    handy: str = Field(max_length=30)
    email: str = Field(max_length=EMAIL_MAX)
    # None = „Ich komme gerade nicht an die Seriennummer“.
    seriennummer: str | None = None
    beschreibung: str
    dateien: list[DateiIn] = Field(default_factory=list, max_length=DATEIEN_MAX)

    @field_validator("nummer", "name", "anschrift", "handy", "email", "seriennummer", "beschreibung", mode="before")
    @classmethod
    def _strip(cls, v):
        if not isinstance(v, str):
            return v
        return v.strip()

    @field_validator("nummer", "seriennummer", mode="before")
    @classmethod
    def _leer_ist_keine(cls, v):
        return None if v == "" else v

    @field_validator("handy")
    @classmethod
    def _handy(cls, v: str):
        if not re.match(HANDY_MUSTER, v) or sum(z.isdigit() for z in v) < 6:
            raise ValueError("Bitte gib eine gültige Handynummer an.")
        return v

    @field_validator("email")
    @classmethod
    def _email(cls, v: str):
        if not re.match(EMAIL_MUSTER, v):
            raise ValueError("Bitte gib eine gültige E-Mail-Adresse an.")
        return v

    @field_validator("seriennummer")
    @classmethod
    def _seriennummer(cls, v: str | None):
        if v is None:
            return v
        v = re.sub(r"[–—_]", "-", re.sub(r"\s+", "", v.upper()))
        if not re.match(SN_MUSTER, v) or not any(z.isdigit() for z in v):
            raise ValueError("Die Seriennummer hat 8 bis 20 Zeichen aus Buchstaben, Ziffern und Bindestrichen.")
        return v

    @field_validator("beschreibung")
    @classmethod
    def _beschreibung(cls, v: str):
        if len(v) < BESCHREIBUNG_MIN:
            raise ValueError(f"Bitte beschreib dein Anliegen mit mindestens {BESCHREIBUNG_MIN} Zeichen.")
        if len(v) > BESCHREIBUNG_MAX:
            raise ValueError(f"Die Beschreibung ist zu lang (höchstens {BESCHREIBUNG_MAX} Zeichen).")
        return v


def _jetzt() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


NICHT_AUSLIEFERN = ("anschrift", "handy", "email")


class Kontaktanfragen:
    def __init__(self, max_anfragen: int = MAX_ANFRAGEN):
        self._anfragen: deque[dict] = deque(maxlen=max_anfragen)  # älteste fallen von selbst raus
        self._sperre = threading.Lock()

    def anlegen(self, anfrage: dict) -> str:
        with self._sperre:
            vergeben = {a["ticket"] for a in self._anfragen}
            while True:
                ticket = "EY-" + "".join(secrets.choice(_TICKET_ZEICHEN) for _ in range(6))
                if ticket not in vergeben:
                    break
            self._anfragen.append({"ticket": ticket, "zeit": _jetzt(), **anfrage})
        return ticket

    def liste(self) -> list[dict]:
        """Neueste zuerst. Anschrift, Handynummer und E-Mail werden nicht ausgeliefert: Die Service-Seite braucht sie nicht."""
        with self._sperre:
            return [{k: v for k, v in a.items() if k not in NICHT_AUSLIEFERN} for a in reversed(self._anfragen)]

    def leeren(self) -> int:
        """Vor jedem Interview: alles weg, Rückgabe = Anzahl gelöschter Einträge."""
        with self._sperre:
            anzahl = len(self._anfragen)
            self._anfragen.clear()
            return anzahl
