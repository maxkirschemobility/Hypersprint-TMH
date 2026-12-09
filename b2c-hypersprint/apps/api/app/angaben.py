"""Erkennung von Ticket-Angaben in Freitext (Board „Infos zur Ticketbearbeitung“).

Gemeinsam genutzt vom Support-Agenten (fehlende Angaben) und vom Lücken-Speicher (Anonymisierung).
"""
import re

EMAIL = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
# Deutsche Rufnummern beginnen mit + oder 0; so bleiben PLZ und Seriennummern außen vor.
TELEFON = re.compile(r"(?<![\w+])(?:\+|0)\d[\d /()-]{5,}\d")
_SN_STICHWORT = re.compile(
    r"\b(?:sn|s/n|seriennummer|serien-?nr\.?)(?![\w])[\s.:#-]*[A-Za-z0-9-]*\d[A-Za-z0-9-]*", re.IGNORECASE)
_SN_MUSTER = re.compile(r"\b(?=[A-Za-z0-9]*[A-Za-z])(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{6,}\b")
PLZ = re.compile(r"\b\d{5}\b")
_STRASSE = re.compile(r"\b[\wäöüß-]*(?:straße|strasse|str\.|weg|allee|platz|gasse|ring)\s+\d+", re.IGNORECASE)
_FEHLERCODE = (
    re.compile(r"\b[EF]-?\d{2,}\b"),
    re.compile(r"\b(?:fehler(?:code|nummer)?|error|code)\b[\s.:#-]*[A-Z]{0,3}-?\d+", re.IGNORECASE),
    re.compile(r"\bfehlermeldung\s*[:„\"“]", re.IGNORECASE),
)

PLATZHALTER = "[…]"


def _ohne_kontakt(text: str) -> str:
    return TELEFON.sub(" ", EMAIL.sub(" ", text))


def hat_kontakt(text: str) -> bool:
    return bool(EMAIL.search(text) or TELEFON.search(text))


def hat_seriennummer(text: str) -> bool:
    rest = _ohne_kontakt(text)
    return bool(_SN_STICHWORT.search(rest) or _SN_MUSTER.search(rest))


def hat_standort(text: str) -> bool:
    rest = _ohne_kontakt(text)
    return bool(PLZ.search(rest) or _STRASSE.search(rest))


def hat_fehlercode(text: str) -> bool:
    return any(muster.search(text) for muster in _FEHLERCODE)


def anonymisiere(text: str) -> str:
    """E-Mail, Telefon, Seriennummer und PLZ durch „[…]“ ersetzen."""
    for muster in (EMAIL, TELEFON, _SN_STICHWORT, _SN_MUSTER, PLZ):
        text = muster.sub(PLATZHALTER, text)
    return text
