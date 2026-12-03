"""Vorgemerkte Angebote aus dem Endkunden-Konfigurator (/eyond-home/, „Angebot vormerken“), sichtbar auf /service/.

Gleiches Muster wie app/leads.py: bewusst im Arbeitsspeicher, höchstens MAX_ANGEBOTE, die ältesten fliegen raus, nach
einem Neustart ist die Liste leer. Es wird keine E-Mail verschickt und kein PDF erzeugt; gespeichert sind E-Mail,
Konfiguration, Ergebnisblock und der Link zur Konfiguration. Grenzen gespiegelt in apps/web/lib/angebote.ts (GRENZEN).
"""
import json
import re
import secrets
import string
import threading
from collections import deque
from datetime import datetime, timezone
from typing import Any

from pydantic import BaseModel, Field, field_validator

from app.leads import EMAIL_MAX, EMAIL_MUSTER, KONFIGURATION_MAX, LINK_MAX, VORNAME_MAX, LeadErgebnis

MAX_ANGEBOTE = 200
_ID_ZEICHEN = string.ascii_uppercase + string.digits


class AngebotIn(BaseModel):
    email: str = Field(max_length=EMAIL_MAX)
    vorname: str | None = Field(None, max_length=VORNAME_MAX)
    einwilligung: bool
    link: str = Field(max_length=LINK_MAX)
    konfiguration: dict[str, Any]
    ergebnis: LeadErgebnis

    @field_validator("email", "vorname", "link", mode="before")
    @classmethod
    def _getrimmt(cls, v, info):
        v = v.strip() if isinstance(v, str) else v
        return None if v == "" and info.field_name == "vorname" else v

    @field_validator("email")
    @classmethod
    def _email(cls, v: str):
        if not re.match(EMAIL_MUSTER, v):
            raise ValueError("Bitte gib eine gültige E-Mail-Adresse an.")
        return v

    @field_validator("einwilligung")
    @classmethod
    def _einwilligung(cls, v: bool):
        if v is not True:
            raise ValueError("Ohne Einwilligung schicken wir dir kein Angebot.")
        return v

    @field_validator("link")
    @classmethod
    def _link(cls, v: str):
        if not re.match(r"^https?://", v):
            raise ValueError("Der Link zur Konfiguration fehlt.")
        return v

    @field_validator("konfiguration")
    @classmethod
    def _konfiguration(cls, v: dict[str, Any]):
        if len(json.dumps(v, ensure_ascii=False)) > KONFIGURATION_MAX:
            raise ValueError(f"Die Konfiguration ist zu groß (höchstens {KONFIGURATION_MAX} Zeichen).")
        return v


class Angebote:
    def __init__(self, max_angebote: int = MAX_ANGEBOTE):
        self._angebote: deque[dict] = deque(maxlen=max_angebote)  # älteste fallen von selbst raus
        self._sperre = threading.Lock()

    def anlegen(self, angebot: dict) -> str:
        with self._sperre:
            vergeben = {a["id"] for a in self._angebote}
            while True:
                angebot_id = "A-" + "".join(secrets.choice(_ID_ZEICHEN) for _ in range(6))
                if angebot_id not in vergeben:
                    break
            zeit = datetime.now(timezone.utc).isoformat(timespec="seconds")
            self._angebote.append({"id": angebot_id, "zeit": zeit, **angebot})
        return angebot_id

    def liste(self) -> list[dict]:
        """Neueste zuerst."""
        with self._sperre:
            return list(reversed(self._angebote))

    def leeren(self) -> int:
        """Vor jedem Interview: alles weg, Rückgabe = Anzahl gelöschter Einträge."""
        with self._sperre:
            anzahl = len(self._angebote)
            self._angebote.clear()
            return anzahl
