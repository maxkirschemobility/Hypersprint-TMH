"""Leads aus dem Endkunden-Konfigurator (/eyond-home/, „Installateur finden“) für das Installateur-Portal (/partner/, Leads).

Bewusst im Arbeitsspeicher wie app/supportkontakt.py (Fargate läuft mit einer Instanz, das reicht für den Nutzertest):
höchstens MAX_LEADS, die ältesten fliegen raus, nach einem Neustart ist die Liste leer. Es wird keine E-Mail verschickt.
Die Konfigurator-Angaben (`konfiguration`) gehen generisch als ganzes Zustandsobjekt mit, begrenzt nur in der Größe.
Grenzen gespiegelt in apps/web/lib/leads.ts (GRENZEN).
"""
import json
import re
import secrets
import string
import threading
from collections import deque
from datetime import datetime, timezone
from typing import Any, Literal

from pydantic import BaseModel, Field, field_validator

MAX_LEADS = 200
VORNAME_MAX = 60
NACHNAME_MAX = 60
EMAIL_MAX = 120
TELEFON_MAX = 30
NACHRICHT_MAX = 1000
LINK_MAX = 2000
KONFIGURATION_MAX = 8000  # Zeichen als JSON
TEXT_MAX = 400
LABEL_MAX = 40
ZEILEN_MAX = 12
PRUEFUNGEN_MAX = 15
EMAIL_MUSTER = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"
TELEFON_MUSTER = r"^\+?[0-9 ()/-]{6,25}$"
PLZ_MUSTER = r"^\d{5}$"
_ID_ZEICHEN = string.ascii_uppercase + string.digits


def _strip(v):
    return v.strip() if isinstance(v, str) else v


class LeadZeile(BaseModel):
    """Eine Zeile „Dein Setup“, z. B. PV-Anlage: 9 kWp."""
    label: str = Field(min_length=1, max_length=LABEL_MAX)
    wert: str = Field(max_length=TEXT_MAX)


class LeadPruefung(BaseModel):
    label: str = Field(min_length=1, max_length=LABEL_MAX)
    text: str = Field(max_length=TEXT_MAX)
    stand: Literal["ok", "pruefen", "neu", "fehlt"]


class LeadErgebnis(BaseModel):
    """Kompakter Block aus dem Ergebnis des Konfigurators (Kennzahlen, Setup, Prüfliste)."""
    passt: bool
    empfehlung: str = Field(min_length=1, max_length=TEXT_MAX)
    ersparnis_jahr: int = Field(ge=-100_000, le=100_000)
    autarkie_heute: int = Field(ge=0, le=100)
    autarkie_nachher: int = Field(ge=0, le=100)
    amortisation_jahre: float | None = Field(None, ge=0, le=100)
    hardware: int = Field(ge=0, le=100_000)
    anlage: list[LeadZeile] = Field(default_factory=list, max_length=ZEILEN_MAX)
    pruefungen: list[LeadPruefung] = Field(default_factory=list, max_length=PRUEFUNGEN_MAX)


class LeadIn(BaseModel):
    vorname: str = Field(min_length=1, max_length=VORNAME_MAX)
    nachname: str = Field(min_length=1, max_length=NACHNAME_MAX)
    email: str = Field(max_length=EMAIL_MAX)
    telefon: str | None = None
    nachricht: str | None = Field(None, max_length=NACHRICHT_MAX)
    plz: str = Field(pattern=PLZ_MUSTER)
    einwilligung: bool
    link: str = Field(max_length=LINK_MAX)
    konfiguration: dict[str, Any]
    ergebnis: LeadErgebnis

    @field_validator("vorname", "nachname", "email", "telefon", "nachricht", "plz", "link", mode="before")
    @classmethod
    def _getrimmt(cls, v, info):
        v = _strip(v)
        return None if v == "" and info.field_name in ("telefon", "nachricht") else v

    @field_validator("email")
    @classmethod
    def _email(cls, v: str):
        if not re.match(EMAIL_MUSTER, v):
            raise ValueError("Bitte gib eine gültige E-Mail-Adresse an.")
        return v

    @field_validator("telefon")
    @classmethod
    def _telefon(cls, v: str | None):
        if v is not None and (not re.match(TELEFON_MUSTER, v) or sum(z.isdigit() for z in v) < 6):
            raise ValueError("Bitte gib eine gültige Telefonnummer an.")
        return v

    @field_validator("einwilligung")
    @classmethod
    def _einwilligung(cls, v: bool):
        if v is not True:
            raise ValueError("Ohne Einwilligung geben wir deine Angaben nicht weiter.")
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


def _jetzt() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


class Leads:
    def __init__(self, max_leads: int = MAX_LEADS):
        self._leads: deque[dict] = deque(maxlen=max_leads)  # älteste fallen von selbst raus
        self._sperre = threading.Lock()

    def anlegen(self, lead: dict) -> str:
        with self._sperre:
            vergeben = {l["id"] for l in self._leads}
            while True:
                lead_id = "L-" + "".join(secrets.choice(_ID_ZEICHEN) for _ in range(6))
                if lead_id not in vergeben:
                    break
            self._leads.append({"id": lead_id, "zeit": _jetzt(), **lead})
        return lead_id

    def liste(self) -> list[dict]:
        """Neueste zuerst, mit allen Angaben: Kontaktdaten zeigt das Portal erst nach „Lead annehmen“."""
        with self._sperre:
            return list(reversed(self._leads))

    def leeren(self) -> int:
        """Vor jedem Interview: alles weg, Rückgabe = Anzahl gelöschter Einträge."""
        with self._sperre:
            anzahl = len(self._leads)
            self._leads.clear()
            return anzahl
